import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { CloudUpload, Download, LogIn, LogOut, RefreshCw, Trash2, Upload } from 'lucide-react'
import { buildBackup, backupFileName, BackupError, parseBackup } from '../../data/backup'
import { wipeAll } from '../../data/db'
import { isSyncConfigured } from '../../data/sync/config'
import { disableReminder, enableReminder, reminderSupport } from '../../services/reminder'
import { englishVoices, waitForVoices, type VoiceInfo } from '../../services/speech'
import { useSpeak } from '../../hooks/useSpeak'
import { useProgress } from '../../stores/progress'
import { useSession } from '../../stores/session'
import { DEFAULT_SETTINGS, settingsSnapshot, useSettings, type DailyGoal, type Theme } from '../../stores/settings'
import { useSync } from '../../stores/sync'
import { toast } from '../../stores/ui'
import { resetSeenAchievements } from '../../app/achievements'
import { Button } from '../../ui/Button'
import { cn } from '../../ui/cn'
import { Card } from '../../ui/Card'
import { Page, PageHeader } from '../../ui/Page'
import { Sheet } from '../../ui/Sheet'
import { Segmented, Switch } from '../../ui/Switch'

function Section({ title, children, description }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="text-lg font-extrabold">{title}</h2>
      {description && <p className="mt-1 text-sm text-ink-2">{description}</p>}
      <div className="mt-3 divide-y divide-line">{children}</div>
    </Card>
  )
}

function Row({ label, children, hint }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-bold">{label}</p>
        {hint && <p className="text-sm text-ink-3">{hint}</p>}
      </div>
      <div className="sm:w-72">{children}</div>
    </div>
  )
}

export default function SettingsPage() {
  const s = useSettings()
  const { say } = useSpeak()
  const navigate = useNavigate()
  const [voices, setVoices] = useState<VoiceInfo[]>([])
  const [confirmReset, setConfirmReset] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const support = reminderSupport()

  useEffect(() => {
    void waitForVoices().then(() => setVoices(englishVoices()))
  }, [])

  const exportData = () => {
    const items = Object.values(useProgress.getState().items)
    const blob = new Blob([JSON.stringify(buildBackup(items, settingsSnapshot() as unknown as Record<string, unknown>), null, 1)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = backupFileName()
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    toast('Zaxira nusxa yuklab olindi.', 'success')
  }

  const importData = async (file: File) => {
    try {
      const { items, settings, skipped } = parseBackup(await file.text())
      const changed = await useProgress.getState().mergeIn(items)
      if (settings) {
        const allowed = Object.keys(DEFAULT_SETTINGS)
        const patch = Object.fromEntries(Object.entries(settings).filter(([k]) => allowed.includes(k)))
        s.set({ ...patch, onboarded: true })
      }
      await resetSeenAchievements()
      toast(`Import qilindi: ${changed} ta yozuv yangilandi${skipped ? `, ${skipped} ta noto‘g‘ri yozuv tashlab ketildi` : ''}.`, 'success')
    } catch (e) {
      toast(e instanceof BackupError ? e.message : 'Faylni o‘qib bo‘lmadi.', 'error')
    }
  }

  const toggleReminder = async (on: boolean) => {
    if (!on) {
      await disableReminder()
      s.set({ reminder: false })
      return
    }
    const r = await enableReminder()
    if (r === 'enabled') {
      s.set({ reminder: true })
      toast('Eslatma yoqildi. Kuniga ko‘pi bilan bir marta, faqat mashq qilinmagan kunlari.', 'success')
    } else if (r === 'denied') toast('Bildirishnomaga ruxsat berilmadi.', 'error')
    else toast('Bu brauzer fon eslatmalarini qo‘llamaydi.', 'info')
  }

  const reset = async () => {
    useSession.getState().discard()
    await wipeAll()
    await useProgress.getState().replaceAll([])
    s.reset()
    setConfirmReset(false)
    toast('Progress tozalandi. Yangi boshlanish!', 'success')
    navigate('/')
  }

  return (
    <Page width="narrow">
      <PageHeader back="/me" title="Sozlamalar" />
      <div className="flex flex-col gap-5">
        <Section title="Ko‘rinish">
          <Row label="Mavzu">
            <Segmented<Theme>
              label="Mavzu"
              value={s.theme}
              onChange={(theme) => s.set({ theme })}
              options={[
                { value: 'system', label: 'Avto' },
                { value: 'light', label: 'Yorug‘' },
                { value: 'dark', label: 'Tungi' },
              ]}
            />
          </Row>
          <Switch checked={s.showShortcuts} onChange={(v) => s.set({ showShortcuts: v })} label="Klaviatura yorliqlarini ko‘rsatish" description="Kompyuterda: Space, 1–4, Enter, R, S" />
        </Section>

        <Section title="Mashg‘ulot">
          <Row label="Kunlik maqsad" hint="Faqat yo‘l-yo‘riq uchun — jazo yo‘q.">
            <Segmented<DailyGoal>
              label="Kunlik maqsad"
              value={s.dailyGoal}
              onChange={(dailyGoal) => s.set({ dailyGoal })}
              options={[
                { value: 3, label: '3 daq' },
                { value: 10, label: '10 daq' },
                { value: 25, label: '25 daq' },
              ]}
            />
          </Row>
          <Switch checked={s.sound} onChange={(v) => s.set({ sound: v })} label="Ovoz effektlari" description="To‘g‘ri/xato javob tovushlari" />
          <Switch checked={s.haptics} onChange={(v) => s.set({ haptics: v })} label="Tebranish" description="Telefonda yengil tebranish (qo‘llasa)" />
        </Section>

        <Section title="Talaffuz">
          <Row label="Nutq tezligi">
            <Segmented
              label="Nutq tezligi"
              value={s.speechRate}
              onChange={(speechRate) => s.set({ speechRate })}
              options={[
                { value: 1, label: 'Odatiy (1x)' },
                { value: 0.7, label: 'Sekin (0.7x)' },
              ]}
            />
          </Row>
          <Row label="Ovoz" hint={voices.length ? 'Eng tabiiy ovozlar yuqorida.' : 'Inglizcha ovoz topilmadi — qurilma sozlamalaridan yuklab oling.'}>
            <div className="flex gap-2">
              <select
                aria-label="Ovozni tanlash"
                value={s.voiceUri ?? ''}
                onChange={(e) => s.set({ voiceUri: e.target.value || null })}
                className="min-h-12 w-full min-w-0 rounded-[14px] border-2 border-line bg-surface px-3 font-semibold outline-none focus:border-sky"
              >
                <option value="">Avtomatik (eng yaxshisi)</option>
                {voices.map((v) => (
                  <option key={v.uri} value={v.uri}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <Button variant="soft" onClick={() => say('Hello! Nice to meet you. How are you doing today?')}>
                Sinash
              </Button>
            </div>
          </Row>
        </Section>

        <Section title="Eslatma" description="Standart holatda o‘chiq. Faqat o‘rnatilgan ilovada va brauzer qo‘llasa ishlaydi (Android/Chrome). iPhone va Firefox fon eslatmalarini qo‘llamaydi.">
          <Switch
            checked={s.reminder}
            onChange={(v) => void toggleReminder(v)}
            disabled={support !== 'ok'}
            label="Kunlik yumshoq eslatma"
            description={support === 'ok' ? 'Mashq qilinmagan kunlari, 9:00–21:00 oralig‘ida' : support === 'not-installed' ? 'Avval ilovani bosh ekranga o‘rnating' : 'Bu brauzerda mavjud emas'}
          />
        </Section>

        <Section title="Zaxira nusxa" description="Barcha progress shu qurilmada saqlanadi. Vaqti-vaqti bilan JSON fayl sifatida yuklab oling.">
          <div className="grid gap-2 py-3 sm:grid-cols-2">
            <Button variant="secondary" icon={<Download />} onClick={exportData} data-testid="export">
              Eksport (JSON)
            </Button>
            <Button variant="secondary" icon={<Upload />} onClick={() => fileRef.current?.click()}>
              Import
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              data-testid="import-input"
              aria-label="Zaxira faylini tanlash"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) void importData(f)
                e.target.value = ''
              }}
            />
          </div>
          <p className="py-2 text-sm text-ink-3">Import mavjud progress bilan birlashtiriladi: har bir yozuvning eng yangi versiyasi saqlanadi.</p>
        </Section>

        {isSyncConfigured && <SyncSection />}

        <Section title="Xavfli hudud">
          <div className="py-3">
            <Button variant="danger" icon={<Trash2 />} onClick={() => setConfirmReset(true)}>
              Progressni tozalash
            </Button>
          </div>
        </Section>

        <p className="text-center text-sm text-ink-3">Kundalik Ingliz · v{__APP_VERSION__} · ma’lumotlaringiz faqat sizda</p>
      </div>

      <Sheet
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Hammasini tozalaymizmi?"
        footer={
          <div className="grid gap-2 sm:grid-cols-2">
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Bekor qilish
            </Button>
            <Button variant="danger" onClick={() => void reset()}>
              Ha, tozalash
            </Button>
          </div>
        }
      >
        <p className="text-ink-2">So‘zlar, gaplar, streak va XP shu qurilmadan o‘chiriladi. Avval zaxira nusxa olishni tavsiya qilamiz.</p>
      </Sheet>
    </Page>
  )
}

function SyncSection() {
  const sync = useSync()
  const [email, setEmail] = useState('')
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)

  const sendLink = async (e: FormEvent) => {
    e.preventDefault()
    const addr = email.trim()
    if (!addr.includes('@')) return
    setBusy(true)
    try {
      await sync.signIn(addr)
      setSentTo(addr)
      setCode('')
    } catch {
      toast('Xatni yuborib bo‘lmadi. Emailni tekshiring yoki birozdan keyin urinib ko‘ring.', 'error')
    } finally {
      setBusy(false)
    }
  }

  const verify = async (e: FormEvent) => {
    e.preventDefault()
    if (!sentTo || code.length < 6) return
    setBusy(true)
    try {
      await sync.verifyCode(sentTo, code)
      toast('Kirdingiz! Progress sinxronlanmoqda.', 'success')
      setSentTo(null)
    } catch {
      toast('Kod noto‘g‘ri yoki eskirgan. Yangi xat so‘rang.', 'error')
    } finally {
      setBusy(false)
    }
  }

  const inputClass = 'min-h-12 flex-1 rounded-[14px] border-2 border-line bg-surface-2 px-3 font-semibold outline-none focus:border-sun'

  return (
    <Section title="Sinxronizatsiya" description="Telefon, planshet va kompyuterda bir xil progress. Kirish — email orqali, parolsiz.">
      {sync.status === 'signed-out' ? (
        sentTo ? (
          <form className="flex flex-col gap-3 py-3" onSubmit={(e) => void verify(e)}>
            <p className="text-sm text-ink-2">
              <b>{sentTo}</b> manziliga xat yuborildi. Xatdagi <b>6 xonali kodni</b> shu yerga kiriting (yoki havolani shu qurilmada bosing).
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]*"
                maxLength={10}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                aria-label="Emaildagi kod"
                className={cn(inputClass, 'text-center text-xl tracking-[0.3em]')}
              />
              <Button type="submit" icon={<LogIn />} disabled={busy || code.length < 6}>
                Kirish
              </Button>
            </div>
            <button type="button" className="min-h-11 self-start text-sm font-bold text-brand-ink underline-offset-4 hover:underline" onClick={() => setSentTo(null)}>
              Boshqa email / qayta yuborish
            </button>
          </form>
        ) : (
          <form className="flex flex-col gap-2 py-3 sm:flex-row" onSubmit={(e) => void sendLink(e)}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@misol.uz"
              aria-label="Email"
              autoComplete="email"
              className={inputClass}
            />
            <Button type="submit" icon={<CloudUpload />} disabled={busy}>
              Kod yuborish
            </Button>
          </form>
        )
      ) : (
        <div className="flex flex-col gap-3 py-3">
          <p className="font-semibold">
            {sync.email} {sync.status === 'syncing' && '· sinxronlanmoqda…'}
          </p>
          <p className="text-sm text-ink-3">
            {sync.lastSyncAt ? `Oxirgi sinxronizatsiya: ${new Date(sync.lastSyncAt).toLocaleString('uz-UZ')}` : 'Hali sinxronlanmagan'}
            {sync.status === 'error' && sync.error && <span className="block text-berry-ink">Xato: {sync.error}</span>}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" icon={<RefreshCw />} disabled={sync.status === 'syncing'} onClick={() => void sync.syncNow()}>
              Hozir sinxronlash
            </Button>
            <Button variant="ghost" icon={<LogOut />} onClick={() => void sync.signOut()}>
              Chiqish
            </Button>
          </div>
        </div>
      )}
    </Section>
  )
}
