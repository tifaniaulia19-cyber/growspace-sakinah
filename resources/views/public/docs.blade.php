@extends('layouts.site')
@section('title', 'Dokumentasi')

@section('content')
<div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[220px_1fr]">
    <aside class="lg:sticky lg:top-24 lg:self-start">
        <p class="mb-3 font-display text-lg">Daftar isi</p>
        <nav class="space-y-2 text-sm text-cream/75">
            @foreach (['ikhtisar' => 'Ikhtisar', 'peran' => 'Peran & hak akses', 'fitur' => 'Fitur', 'alur' => 'Alur penggunaan', 'data' => 'Struktur data', 'akun' => 'Akun contoh', 'teknis' => 'Catatan teknis', 'privasi' => 'Privasi & batasan'] as $id => $label)
                <a href="#{{ $id }}" class="block hover:text-gold">{{ $label }}</a>
            @endforeach
        </nav>
    </aside>

    <article class="prose-sakinah max-w-3xl space-y-14 text-cream/85">
        <header>
            <p class="font-display text-xl italic">Dokumentasi</p>
            <h1 class="heading-caps text-4xl">GrowSpace</h1>
            <p class="mt-4 leading-7">Panduan ringkas tentang apa yang bisa dilakukan setiap peran di GrowSpace, bagaimana data disimpan, dan cara menjalankan sistem di komputer lokal.</p>
        </header>

        <section id="ikhtisar" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Ikhtisar</h2>
            <p>GrowSpace adalah sistem informasi berbasis web untuk mendukung pengembangan diri muslimah. Peserta menulis jurnal, mengisi self assessment, membaca Pustaka Sakinah, dan mendaftar kajian. Admin mengelola konten dan memantau partisipasi.</p>
        </section>

        <section id="peran" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Peran & hak akses</h2>
            <div class="overflow-x-auto rounded-sm bg-cream p-5 text-espresso">
                <table class="table-clean">
                    <thead><tr><th>Peran</th><th>Bisa</th><th>Tidak bisa</th></tr></thead>
                    <tbody>
                        <tr><td class="font-medium">Tamu</td><td>Melihat beranda dan dokumentasi, mendaftar, masuk.</td><td>Membuka fitur peserta atau panel admin.</td></tr>
                        <tr><td class="font-medium">Peserta</td><td>Jurnal, self assessment, pustaka, daftar kajian, semuanya pada data miliknya sendiri.</td><td>Membuka panel admin atau jurnal peserta lain.</td></tr>
                        <tr><td class="font-medium">Admin</td><td>Kelola kajian, pustaka, dan asesmen; melihat daftar peserta serta hasil asesmen.</td><td>Membaca isi jurnal peserta.</td></tr>
                    </tbody>
                </table>
            </div>
            <p class="mt-4">Pendaftaran publik selalu menghasilkan akun peserta. Akun admin dibuat lewat seeder atau langsung di database.</p>
        </section>

        <section id="fitur" class="scroll-mt-24 space-y-8">
            <h2 class="heading-caps text-2xl">Fitur</h2>

            <div>
                <h3 class="font-display text-xl text-gold">Jurnal</h3>
                <p class="mt-2">Peserta menulis entri dengan judul, tanggal, isi, dan suasana hati (tenang, bersyukur, semangat, lelah, cemas, sedih). Entri bisa diubah dan dihapus oleh pemiliknya. Tanggal tidak boleh di masa depan.</p>
            </div>
            <div>
                <h3 class="font-display text-xl text-gold">Self assessment</h3>
                <p class="mt-2">Setiap pernyataan dijawab dengan skala 1 sampai 4 (tidak pernah, jarang, sering, selalu). Skor dijumlahkan lalu diubah ke persen. Kategori: 75% ke atas “Terjaga”, 50% sampai 74% “Sedang bertumbuh”, di bawah 50% “Perlu dirawat”. Hasil disimpan sehingga peserta bisa melihat riwayatnya. Asesmen ini alat refleksi, bukan alat diagnosis.</p>
            </div>
            <div>
                <h3 class="font-display text-xl text-gold">Pustaka Sakinah</h3>
                <p class="mt-2">Materi bacaan dengan kategori, ringkasan, isi, dan tautan opsional. Peserta dapat mencari berdasarkan kata kunci dan memfilter kategori. Materi berstatus draf tidak tampil untuk peserta.</p>
            </div>
            <div>
                <h3 class="font-display text-xl text-gold">Kajian Muslimah</h3>
                <p class="mt-2">Jadwal kajian berisi pemateri, waktu, lokasi atau tautan, dan penanda online. Peserta mendaftar atau membatalkan dengan satu tombol, hanya untuk kajian yang belum berlangsung. Admin melihat jumlah pendaftar tiap kajian.</p>
            </div>
            <div>
                <h3 class="font-display text-xl text-gold">Panel admin</h3>
                <p class="mt-2">Ringkasan angka, daftar peserta beserta aktivitasnya, serta pengelolaan kajian, pustaka, dan asesmen (termasuk menambah dan menghapus pertanyaan). Kajian, materi, dan asesmen bisa disembunyikan tanpa dihapus.</p>
            </div>
        </section>

        <section id="alur" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Alur penggunaan</h2>
            <ol class="list-decimal space-y-2 pl-5">
                <li>Admin menambahkan asesmen beserta pertanyaannya, materi pustaka, dan jadwal kajian.</li>
                <li>Peserta mendaftar atau masuk, lalu mengisi self assessment untuk mengetahui kondisi awal.</li>
                <li>Peserta menulis jurnal secara berkala dan membaca materi pustaka yang sesuai.</li>
                <li>Peserta mendaftar kajian yang diminati.</li>
                <li>Peserta mengulang asesmen setelah beberapa waktu dan membandingkan hasilnya.</li>
                <li>Admin memantau jumlah peserta, hasil asesmen, dan pendaftar kajian, lalu memperbarui konten.</li>
            </ol>
        </section>

        <section id="data" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Struktur data</h2>
            <div class="overflow-x-auto rounded-sm bg-cream p-5 text-espresso">
                <table class="table-clean">
                    <thead><tr><th>Tabel</th><th>Isi utama</th><th>Relasi</th></tr></thead>
                    <tbody>
                        <tr><td class="font-medium">users</td><td>nama, email, password, role</td><td>—</td></tr>
                        <tr><td class="font-medium">journals</td><td>judul, isi, mood, tanggal</td><td>milik satu user</td></tr>
                        <tr><td class="font-medium">assessments</td><td>judul, deskripsi, status aktif</td><td>punya banyak pertanyaan dan hasil</td></tr>
                        <tr><td class="font-medium">assessment_questions</td><td>teks pertanyaan, urutan</td><td>milik satu asesmen</td></tr>
                        <tr><td class="font-medium">assessment_results</td><td>skor, skor maksimum, jawaban (JSON)</td><td>milik satu user dan satu asesmen</td></tr>
                        <tr><td class="font-medium">library_items</td><td>judul, penulis, kategori, ringkasan, isi, tautan, status terbit</td><td>—</td></tr>
                        <tr><td class="font-medium">study_sessions</td><td>judul, pemateri, waktu, lokasi, online, status terbit</td><td>banyak peserta lewat study_attendances</td></tr>
                        <tr><td class="font-medium">study_attendances</td><td>pendaftaran kajian</td><td>pasangan unik user dan kajian</td></tr>
                    </tbody>
                </table>
            </div>
        </section>

        <section id="akun" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Akun contoh</h2>
            <p>Dibuat oleh <code class="rounded bg-espresso px-1.5 py-0.5 text-gold">php artisan db:seed --class=SakinahSeeder</code> untuk pengembangan lokal.</p>
            <div class="mt-4 overflow-x-auto rounded-sm bg-cream p-5 text-espresso">
                <table class="table-clean">
                    <thead><tr><th>Peran</th><th>Email</th><th>Password</th></tr></thead>
                    <tbody>
                        <tr><td>Admin</td><td>admin@sakinahjambi.test</td><td>password</td></tr>
                        <tr><td>Peserta</td><td>peserta@sakinahjambi.test</td><td>password</td></tr>
                    </tbody>
                </table>
            </div>
            <p class="mt-4">Ganti password ini sebelum sistem dipakai di luar komputer sendiri.</p>
        </section>

        <section id="teknis" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Catatan teknis</h2>
            <p>Dibangun dengan Laravel, Blade, Tailwind CSS, dan MySQL. Setelah menyalin file, jalankan:</p>
            <pre class="mt-3 overflow-x-auto rounded-sm bg-espresso p-4 text-sm text-gold">php artisan config:clear
php artisan migrate
php artisan db:seed --class=SakinahSeeder
npm run dev
php artisan serve</pre>
            <p class="mt-4">Untuk memakai foto latar di beranda, simpan gambar sebagai <code class="rounded bg-espresso px-1.5 py-0.5 text-gold">public/images/hero.jpg</code>. Bila file tidak ada, beranda memakai latar bermotif.</p>
        </section>

        <section id="privasi" class="scroll-mt-24">
            <h2 class="heading-caps mb-3 text-2xl">Privasi & batasan</h2>
            <p>Isi jurnal hanya bisa dibuka oleh pemiliknya. Admin hanya melihat jumlah entri. Self assessment dan seluruh isi GrowSpace tidak menggantikan konsultasi dengan psikolog, konselor, atau tenaga kesehatan. Bila kamu merasa sangat tertekan, hubungi orang yang kamu percaya atau tenaga profesional.</p>
        </section>
    </article>
</div>
@endsection
