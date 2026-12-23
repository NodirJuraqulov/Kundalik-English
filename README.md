# Kundalik Ingliz

Kundalik inglizchani qayta jonlantiruvchi shaxsiy PWA. Har kuni 3–30 daqiqa: so‘zlar, tayyor gap andozalari, ovoz chiqarib gapirish va kino sahnalari. Interfeys to‘liq o‘zbek tilida (lotin yozuvi).

- **Kontent:** 1000 so‘z, 75 gap andozasi, 100 dars (4 bosqich), 40 ta original kino sahnasi, 35 ta tez nutq shakli (*gonna*, *wanna*, *lemme*…), 60 ta kun iborasi, 64 ta qiziqarli fakt.
- **Mashg‘ulot rejimlari:** ⚡ Tezkor (3–5 daq), ☕ Tanaffus (10–15 daq), 🛋️ Uyda (25–30 daq). Har bir sessiyani yarmida qoldirib, keyin davom ettirish mumkin.
- **Manzil:** https://kundalik-ingliz.vercel.app
- **Ishlash tartibi:** internetsiz ishlaydi, ma’lumotlar faqat telefoningizda saqlanadi. Bulutga sinxronlash ixtiyoriy.

---

## 1. Kompyuterda ishga tushirish

Talab: **Node.js 20+** (22 tavsiya etiladi).

```bash
cd kundalik-ingliz
npm install
npm run dev          # http://localhost:5173
```

Production yig‘masini sinash (service worker va offline faqat shu rejimda to‘liq ishlaydi):

```bash
npm run build
npm run preview      # http://localhost:4173
```

## 2. Telefonda sinash (bir xil Wi‑Fi tarmog‘ida)

```bash
npm run dev:host        # yoki: npm run build && npm run preview:host
```

Terminalda `Network: http://192.168.x.x:5173` manzili chiqadi. Telefon brauzerida shu manzilni oching.

> **Eslatma.** Brauzerlar mikrofon, nutqni tanish, service worker va “O‘rnatish” funksiyalarini faqat **HTTPS** yoki `localhost` da beradi. Wi‑Fi orqali (`http://192.168…`) ochilganda ilova ishlaydi, lekin bu funksiyalar o‘chiq bo‘lishi mumkin. Ilova buni sezib, muqobil yo‘lni taklif qiladi: “Aytdim” tugmasi bilan o‘zingiz baholaysiz. To‘liq sinash uchun Cloudflare Pages’ga joylang (5-bo‘lim) yoki `npx localtunnel --port 4173` kabi HTTPS tunneldan foydalaning.

## 3. iPhone / Android’ga o‘rnatish

- **iPhone (Safari):** saytni oching → **Ulashish** tugmasi → **“Bosh ekranga qo‘shish”** (Add to Home Screen).
- **Android (Chrome):** menyu (⋮) → **“Ilovani o‘rnatish”**. Ba’zan Chrome buni o‘zi taklif qiladi.

O‘rnatilgandan keyin ilova internetsiz ham ochiladi. Yangi versiya chiqsa, pastda **“Yangilash”** tugmasi paydo bo‘ladi.

## 4. Zaxira nusxa (backup)

**Men → Sozlamalar → Ma’lumotlar:**

- **Eksport (JSON):** butun progress (so‘zlar, gaplaringiz, streak, nishonlar) bitta fayl sifatida yuklab olinadi.
- **Import:** faylni tanlang. Ma’lumotlar **birlashtiriladi**: har bir yozuvning eng yangi holati olinadi, hech narsa ko‘r-ko‘rona o‘chirilmaydi.

Telefonni almashtirishdan oldin eksport qilib qo‘ying.

## 5. Ixtiyoriy: Supabase bilan sinxronlash

Bir nechta qurilmada (telefon + kompyuter) ishlatmoqchi bo‘lsangiz:

1. [supabase.com](https://supabase.com) da bepul loyiha oching.
2. **SQL Editor** → `supabase/schema.sql` faylining mazmunini joylab, **Run** bosing. Bu jadval, RLS (har kim faqat o‘z yozuvlarini ko‘radi) va “eski yozuv yangisini bosib ketmasin” himoyasini yaratadi.
3. **Authentication → URL Configuration:** “Site URL” va “Redirect URLs” ga sayt manzilini qo‘shing (masalan, `http://localhost:5173` va Cloudflare manzili).
4. Loyiha ildizida `.env.local` faylini yarating (`.env.example` ga qarang):
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
5. Ilovani qayta ishga tushiring. **Sozlamalar → Sinxronizatsiya** bo‘limida emailingizni kiriting va xatdagi **6 xonali kodni** ilovaga kiriting yoki havolani shu qurilmada bosing (parolsiz).
   Xatda kod chiqishi uchun Supabase’da **Authentication → Email Templates → Magic Link** shabloniga `{{ .Token }}` qo‘shing. Kod iPhone’ga o‘rnatilgan ilova uchun muhim: u Safari’dan alohida xotiraga ega, havola esa Safari’da ochiladi.

Sinxronlash har bir yozuv bo‘yicha “oxirgi o‘zgartirish yutadi” (LWW) qoidasi bilan ishlaydi. Kunlik faollik esa maydonlar bo‘yicha birlashtiriladi, shuning uchun ikki qurilmada qilingan mashqlar yo‘qolmaydi. Supabase sozlanmagan bo‘lsa, bu bo‘lim umuman ko‘rinmaydi.

## 6. Internetdagi manzil (Vercel)

Ilova joylangan: **https://kundalik-ingliz.vercel.app**

Vercel loyihasi GitHub repoga ulangan: **https://github.com/NodirJuraqulov/Kundalik-English**

- `main` branch’ga har bir push → Vercel o‘zi build qilib, production’ga chiqaradi (1–2 daqiqa).
- Boshqa branch’ga push → alohida sinov (preview) havolasi yaratiladi, asosiy sayt o‘zgarmaydi.
- Qo‘lda chiqarish kerak bo‘lsa: `npx vercel login`, keyin `npm run deploy:vercel`.

- Sozlamalar `vercel.json` da: SPA marshrutlari, `assets/` uchun uzoq kesh, `sw.js` uchun `no-cache`.
- Ochiq turgan ilovalarda pastda “Yangilash” tugmasi paydo bo‘ladi.
- Supabase ishlatilsa, `VITE_SUPABASE_URL` va `VITE_SUPABASE_ANON_KEY` ni Vercel loyihasining **Settings → Environment Variables** bo‘limiga qo‘shing va qayta deploy qiling.

Muqobil: Cloudflare Pages (`npx wrangler login`, keyin `npm run deploy`). SPA uchun `public/_redirects` tayyor.

## 7. Buyruqlar

| Buyruq | Vazifasi |
|---|---|
| `npm run dev` / `dev:host` | Ishlab chiqish serveri (lokal / Wi‑Fi) |
| `npm run build` / `preview` | Production yig‘masi va uni ko‘rish |
| `npm run typecheck` | TypeScript (strict) tekshiruvi |
| `npm run lint` | ESLint (0 ogohlantirish) |
| `npm test` | Vitest: SRS, streak, XP, sessiya, sinxronlash, kontent, backup |
| `npm run test:e2e` | Playwright: Tanaffus, Tezkor, davom ettirish, studiya → daftar, kino, eksport/import, offline |
| `npm run test:audit` | 6 ta ekran o‘lchamida responsiv audit, skrinshotlar `audit/` papkasida |
| `npm run content:check` | Kontent tekshiruvi (sxema, soni, takrorlar, bo‘sh maydonlar, havolalar) |
| `npm run content:build` | Kontentni bosqichlarga bo‘lib `src/content/generated/` ga yozadi (o‘zbekcha apostroflarni ‘ va ’ ga keltiradi) |
| `npm run icons` | `favicon.svg` dan PWA ikonkalarini yaratadi |

## 8. Loyiha tuzilishi

```
src/
  app/        ilova qobig‘i: marshrutlar, yuqori navigatsiya, bootstrap, PWA yangilanishi
  core/       sof domen mantig‘i (React’siz): SRS, streak, XP, nishonlar, sessiya quruvchi, merge
  data/       IndexedDB, eksport/import, Supabase sinxronlash
  content/    tiplar, meta, validatsiya, manba JSON va generatsiya qilingan bosqichlar
  services/   nutq (TTS), nutqni tanish, yozib olish, ovoz/haptika, eslatma
  stores/     Zustand store’lar (progress, sessiya, sozlamalar, kontent, sync)
  ui/         dizayn tizimi komponentlari
  features/   today · learn · patterns · kino · me · session (+ 14 mashq turi)
  sw.ts       service worker (precache, offline, eslatma)
tests/unit/   Vitest      e2e/   Playwright      scripts/   kontent va ikonka skriptlari
```

Batafsil qarorlar: [DECISIONS.md](DECISIONS.md). Kontent haqida: [CONTENT.md](CONTENT.md).
