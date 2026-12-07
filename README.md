# RikTech FB Seller AI — MVP

## Fitur
- Dashboard, inventaris HP, grup Facebook (maks. 20), antrean, persetujuan, dan riwayat.
- Caption AI melalui Gemini API server-side.
- Jika API belum dikonfigurasi, aplikasi memakai generator caption lokal.
- Penyimpanan MVP memakai LocalStorage browser.

## Menjalankan lokal
1. Instal Node.js.
2. `npm install`
3. `npx vercel dev`
4. Buka URL lokal yang diberikan Vercel CLI.

## Mengaktifkan AI
Tambahkan environment variable `GEMINI_API_KEY` pada project Vercel (Settings → Environment Variables), lalu redeploy.
Jangan pernah memasukkan API key ke `app.js` atau HTML.

## Deploy
Import folder/repository ke Vercel. Build command kosong, output default. Tambahkan `GEMINI_API_KEY` lalu deploy.

## Batasan Facebook
Aplikasi ini tidak mengotomatisasi publikasi ke grup Facebook. API resmi Meta tidak menyediakan akses publik umum untuk memposting ke grup mana pun. Alur yang disediakan: setujui draft → salin caption → buka grup → tempel dan terbitkan sendiri. Jangan memasukkan password Facebook ke aplikasi atau memakai bot browser yang melanggar ketentuan Meta.

## Catatan penyimpanan
LocalStorage hanya tersimpan di browser/perangkat yang sama. Untuk sinkronisasi multi-perangkat dan penyimpanan foto skala besar, tahap berikutnya perlu Firebase Auth + Realtime Database + Storage.
