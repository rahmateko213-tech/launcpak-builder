# 📖 Buku Panduan Penggunaan LauncPak Builder

Selamat datang di **LauncPak Builder**, *Platform* terpadu untuk merancang, membangun, dan mempublikasikan Halaman Depan (Landing Page) & Etalase Produk yang elegan tanpa perlu pemahaman *coding*. 

Dokumen ini disusun khusus sebagai buku panduan praktis (User Manual) agar pengguna baru dapat langsung memanfaatkan aplikasi ini secara maksimal dari awal hingga peluncuran.

---

## 1️⃣ Sistem Login dan Akses (Autentikasi)

Saat pertama kali membuka tautan website (Vercel) LauncPak, Anda akan disambut oleh layar login keamanan.
Sekarang aplikasi ini berstatus **Tertutup (Invite Only)**.

* **Langkah Masuk:** Masukkan salah satu email yang sudah terdaftar oleh Administrator ke dalam kolom pencarian (Misal: `admin@launcpak.com` atau `user@launcpak.com`).
* **Error**: Jika Anda memasukkan email yang belum didaftarkan, sistem akan otomatis menolak dengan peringatan *Akses Ditolak*.
* Jika Anda ingin mendaftarkan email kolega Anda, silakan hubungi Administrator.

---

## 2️⃣ Menu Utama (Dashboard Navigasi)

Setelah berhasil login, Anda akan masuk ke halaman *Dashboard* dengan menu navigasi navigasi (Sidebar) di sebelah kiri:

1. 🏠 **Dashboard (Beranda Utama):** 
   Pusat ringkasan statistik (seperti jumlah pengunjung dan konversi halaman) serta proyek-proyek terbaru yang baru saja Anda sunting atau publikasikan.
   
2. 🎨 **Templates (Template Marketplace):** 
   Gudang koleksi desain halaman siap pakai. Jika Anda bingung harus mulai dari mana, pilih *Template* yang sesuai dengan jenis bisnis Anda (E-commerce, Portofolio, dll) lalu klik "Gunakan Template".

3. 🛠 **Builder (Pembuat Halaman Utama):** 
   Ini adalah fitur paling inti dari LauncPak. Sebuah kanvas kosong tempat Anda bisa menggunakan *"Drag & Drop"* (Tarik dan Lepas) untuk menyusun halaman sendiri. Di sini Anda dapat menambahkan Header, Teks, Tombol Beli, Gambar, dan Testimoni secara visual.

4. 🤖 **AI Tools (AI Prompt Gen):** 
   Kekurangan ide tulisan *Copywriting* untuk jualan? Gunakan fitur asisten otomatis (*AI Prompt Generator*) ini. Cukup masukkan deskripsi singkat alat Anda, dan AI akan meracik teks penawaran yang menarik untuk layar utama atau *Landing Page* Anda.

5. 📊 **Pixel Manager:** 
   Menu tingkat lanjut (Advanced) bagi Anda yang menggunakan iklan *(Facebook Ads, TikTok Ads, atau Google Ads)*. Anda bisa menaruh baris kode (Pixel ID) di sini agar bisa melacak siapa saja yang mengeklik tombol produk di halaman LauncPak Anda.

---

## 3️⃣ Panduan Langkah-demi-Langkah Membuat Landing Page

Bagi pengguna baru, ikuti panduan dasar berikut untuk meluncurkan *Landing Page* PERTAMA Anda:

### Tahap 1: Pilih Tata Letak (Layout)
* Klik menu **Templates** pada bilah penunjuk sebelah kiri.
* Cari dan telusuri tata letak yang sesuai dengan gaya produk Anda.
* Klik **"Gunakan"** atau **"Pilih"**. Anda akan langsung dilempar menuju ke kanvas editor (Menu *Builder*).

### Tahap 2: Meramu Isi Halaman (Editor Builder)
Di layar *Builder*, akan ada beberapa menu utama:
* **Bagian Kiri (*Sidebar Add-ons*):** Berisi blok bangunan seperti Teks, Gambar Berslider, Tabel Harga, dan Formulir Pengumpul Email. Seret elemen yang diinginkan ke tengah layar.
* **Bagian Tengah (*Canvas*):** Tempat halaman web Anda dibangun. Klik tulisan mana saja secara langsung di tengah layar untuk mengganti isinya.
* **Bagian Kanan (*Properties / Gaya*):** Saat Anda mengeklik elemen teks atau tombol di tengah layar, panel sebelah kanan akan menyala. Anda bisa mengubah warnanya, ukurannya, mengatur bentuk tepinya, dan menempelkan alamat tautan *(Link URL pemesanan)* pada tombol tersebut.

### Tahap 3: Mendaftarkan Pelacak Ads (Opsional)
* Jika Anda akan mengiklankan halaman ini, simpan desain (*Save*) terlebih dahulu.
* Pindah ke menu **Pixel Manager**, masukkan *Facebook Pixel ID* Anda, lalu simpan.

### Tahap 4: Publikasi (*Publish*)
* Kembali ke dalam menu **Builder**, cari tombol besar bertuliskan **"Publish"** atau "Terbitkan" (biasanya di pojok kanan atas).
* Tunggu beberapa saat selama sistem meracik *(compile)* halaman Anda.
* Sistem akan memunculkan *Tautan/URL Publik* khusus proyek Anda (Contoh: `launcpak.com/p/kode-halaman-anda`). Tautan inilah yang wajib Anda salin (Copy) dan Anda bagikan ke media sosial Instagram, Bio TikTok, atau disebarkan di Grup WhatsApp Anda!

---

## 4️⃣ Cara Mengubah Email Pengguna Secara Mandiri 
*(Khusus untuk Tim Pengembang / Administrator)*

Jika ke depannya Anda ingin memberi jalan bagi tetangga atau rekan kerja Anda agar email mereka bisa melewati batas keamanan Login:

1. Buka aplikasi **VS Code**.
2. Buka folder/direktori: `src/context/AuthContext.jsx`.
3. Pada baris kode paling atas, cari teks bernama `ALLOWED_EMAILS = [ ... ]`.
4. Cukup ketik saja email baru di antara tanda kutip, misalnya: `'teambaru@gmail.com'`. (Gunakan koma di belakang tulisan sebelumnya).
5. Jangan lupa simpan (Ctrl+S).
6. Buka terminal Anda dan ketik 3 mantra magis Git (*`git add .`* lalu *`git commit -m "Update Email"`*, dan *`git push origin main`*).
7. Tunggu 2 menit, lalu teman kerabat Anda sudah bisa login dengan sukses.

---

📖 *Dokumen Pedoman ini dibuat dan disediakan otomatis oleh Sistem AntiGravity (LauncPak Assistant) atas permintaan Administrator. Gunakan sebaik-baiknya.*
