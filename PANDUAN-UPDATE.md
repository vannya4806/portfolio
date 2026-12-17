# Panduan update portfolio

## 1. Cara memasang update ini
1. Ekstrak `portfolio-update-final.zip`.
2. Salin isinya ke folder proyek portfolio-mu dan **timpa** file lama:
   - `styles/globals.css`
   - seluruh folder `content/` (profile, projects, certificates, dll.)
3. Cek dulu di lokal (opsional):
   ```bash
   npm run dev
   ```
   Buka http://localhost:3000 dan http://localhost:3000/keystatic
4. Kirim ke GitHub, Vercel akan deploy otomatis:
   ```bash
   git add -A
   git commit -m "Professional copy, equal cards, certificates"
   git push
   ```
5. Tunggu 1–2 menit, lalu refresh situsnya (Cmd+Shift+R kalau masih tampil versi lama).

## 2. Cara mengedit konten sendiri
- Jalankan `npm run dev`, buka `/keystatic`, edit, klik **Save**.
- Keystatic menyimpan ke folder `content/`. Setelah itu tetap jalankan langkah 4 (git add, commit, push) supaya perubahan muncul di situs online.
- Menyembunyikan proyek: matikan **Published**. Mengurutkan: ubah **Order** (angka kecil tampil duluan).
- Badge penghargaan di kartu: isi atau kosongkan kolom **Award**.

## 3. Aturan menulis (supaya tetap profesional)
**Kartu proyek (Summary)**
- Satu kalimat, maksimal ±20 kata.
- Mulai dengan kata kerja lampau yang kuat: Built, Developed, Designed, Led, Owned, Trained.
- Rumus: *kata kerja + apa yang dibuat + untuk apa / hasilnya*.
  Contoh: "Developed a computer vision model that detects exam cheating in video footage."
- Jangan sebut ukuran tim atau peran teman di kartu; itu tempatnya di halaman case study.

**Intro case study**
- Satu kalimat yang menjelaskan *apa produknya dan masalah apa yang diselesaikan*, bukan apa yang kamu kerjakan.

**What I did**
- Paragraf: 1–2 kalimat tentang peranmu dan pembagian kerja tim.
- Steps: tepat 3 langkah. Judul 2–4 kata diawali kata kerja ("Trained the classifier"); isi 1 kalimat yang spesifik.

**Key decisions (tepat 3)**
- Question: pertanyaan pendek dan formal ("Which model?", "How to ensure accuracy?"). Hindari gaya santai.
- Found / Options: fakta atau pilihan yang ada saat itu.
- Chose: keputusanmu, tanpa titik di akhir.
- Why: satu kalimat alasan, berfokus pada dampak.

**Gaya umum**
- Bahasa Inggris, kalimat aktif, tanpa singkatan santai (don't, it's → boleh, tapi jangan slang).
- Angka hanya kalau benar dan bisa dibuktikan.
- Konsisten: "front end" (kata benda), "front-end developer" (kata sifat); "UI/UX"; "iOS"; "Universitas Brawijaya".
- Cek typo sebelum push (salin teks ke Grammarly atau minta Claude cek).
