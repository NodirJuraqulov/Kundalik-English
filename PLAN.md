# Kundalik Ingliz — reja

## Bosqichlar (milestones)
1. **Skelet + dizayn tizimi** — Vite/React/TS strict, Tailwind v4 tokenlari, shriftlar, AppShell (telefon: pastki tab bar, planshet: rail, desktop: sidebar), UI komponentlari (Button, Card, Sheet/Dialog, ProgressBar, Ring, Toast, Confetti).
2. **Ma'lumot modellari / SRS / saqlash** — `items` modeli (key, kind, data, updatedAt), IndexedDB (idb), Zustand store, SM-2 uslubidagi SRS (sof funksiyalar), streak (faollik kunlaridan hosil qilinadi), XP/darajalar, badge'lar, haftalik challenge, sync merge (LWW).
3. **Mashq turlari** — flashcard, multiple choice, listening, type, match, word-order, fill-gap, UZ→EN chips, EN→UZ, mini dialog, speak-aloud (SpeechRecognition → MediaRecorder → o'z bahosi).
4. **Sessiya oqimlari** — Tezkor / Tanaffus / Uyda / Dars / Boss / Bonus; reja quriladi va saqlanadi (resume), xulosa ekrani, "Yana bir raund".
5. **Kontent** — 20 mavzu × 50 so'z = 1000, 75 andoza, 100 dars, 40 sahna, 60+ qiziqarli fakt, 60 kun iborasi; `content:build` (bosqich bo'yicha JSON) + `content:check`.
6. **Rag'bat** — streak + muzlatish, XP, darajalar, badge'lar, boss quiz, haftalik challenge, "Endi siz shularni ayta olasiz", qamrov foizi, haftalik grafik, konfetti, ovoz/haptika.
7. **Kino burchagi** — sahna pleyeri (normal/sekin), tarjima tap bilan, iboralar, tez nutq izohlari, quiz.
8. **PWA / offline / sync** — injectManifest SW, precache, yangilanish taklifi, eslatma (periodic sync, faqat ruxsat bo'lsa), Supabase magic-link sync, eksport/import.
9. **Responsive audit va sayqal** — Playwright audit 6 viewport, skrinshotlarni ko'rib tuzatish, Lighthouse.
10. **Testlar** — Vitest (SRS, streak, XP, resume, merge, validator), Playwright e2e.
11. **Hujjatlar** — README.md (o'zbekcha), DECISIONS.md, CONTENT.md.
