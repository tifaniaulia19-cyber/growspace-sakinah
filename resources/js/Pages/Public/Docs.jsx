import { Link } from '@inertiajs/react';
import SiteLayout from '../../Layouts/SiteLayout';

const TOC = [
    ['ikhtisar', 'Ikhtisar'], ['peran', 'Peran & hak akses'], ['fitur', 'Fitur'], ['alur', 'Alur penggunaan'],
    ['data', 'Struktur data'], ['akun', 'Akun contoh'], ['teknis', 'Catatan teknis'], ['privasi', 'Privasi & batasan'],
];

const ROLES = [
    ['Tamu', 'Melihat beranda dan dokumentasi, mendaftar, masuk.', 'Membuka fitur peserta atau panel admin.'],
    ['Peserta', 'Jurnal, self assessment, pustaka, daftar kajian, semuanya pada data miliknya sendiri.', 'Membuka panel admin atau jurnal peserta lain.'],
    ['Admin', 'Kelola kajian, pustaka, dan asesmen; melihat daftar peserta serta hasil asesmen.', 'Membaca isi jurnal peserta.'],
];

const FEATURES = [
    ['Jurnal', 'Peserta menulis entri dengan judul, tanggal, isi, dan suasana hati (tenang, bersyukur, semangat, lelah, cemas, sedih). Entri bisa diubah dan dihapus oleh pemiliknya. Tanggal tidak boleh di masa depan.'],
    ['Self assessment', 'Setiap pernyataan dijawab dengan skala 1 sampai 4 (tidak pernah, jarang, sering, selalu). Skor dijumlahkan lalu diubah ke persen. Kategori: 75% ke atas “Terjaga”, 50% sampai 74% “Sedang bertumbuh”, di bawah 50% “Perlu dirawat”. Hasil disimpan sehingga peserta bisa melihat riwayatnya. Asesmen ini alat refleksi, bukan alat diagnosis.'],
    ['Pustaka Sakinah', 'Materi bacaan dengan kategori, ringkasan, isi, dan tautan opsional. Peserta dapat mencari berdasarkan kata kunci dan memfilter kategori. Materi berstatus draf tidak tampil untuk peserta.'],
    ['Kajian Muslimah', 'Jadwal kajian berisi pemateri, waktu, lokasi atau tautan, dan penanda online. Peserta mendaftar atau membatalkan dengan satu tombol, hanya untuk kajian yang belum berlangsung. Admin melihat jumlah pendaftar tiap kajian.'],
    ['Panel admin', 'Ringkasan angka, daftar peserta beserta aktivitasnya, serta pengelolaan kajian, pustaka, dan asesmen (termasuk menambah dan menghapus pertanyaan). Kajian, materi, dan asesmen bisa disembunyikan tanpa dihapus.'],
];

const STEPS = [
    'Admin menambahkan asesmen beserta pertanyaannya, materi pustaka, dan jadwal kajian.',
    'Peserta mendaftar atau masuk, lalu mengisi self assessment untuk mengetahui kondisi awal.',
    'Peserta menulis jurnal secara berkala dan membaca materi pustaka yang sesuai.',
    'Peserta mendaftar kajian yang diminati.',
    'Peserta mengulang asesmen setelah beberapa waktu dan membandingkan hasilnya.',
    'Admin memantau jumlah peserta, hasil asesmen, dan pendaftar kajian, lalu memperbarui konten.',
];

const TABLES = [
    ['users', 'nama, email, password, role', '—'],
    ['journals', 'judul, isi, mood, tanggal', 'milik satu user'],
    ['assessments', 'judul, deskripsi, status aktif', 'punya banyak pertanyaan dan hasil'],
    ['assessment_questions', 'teks pertanyaan, urutan', 'milik satu asesmen'],
    ['assessment_results', 'skor, skor maksimum, jawaban (JSON)', 'milik satu user dan satu asesmen'],
    ['library_items', 'judul, penulis, kategori, ringkasan, isi, tautan, status terbit', '—'],
    ['study_sessions', 'judul, pemateri, waktu, lokasi, online, status terbit', 'banyak peserta lewat study_attendances'],
    ['study_attendances', 'pendaftaran kajian', 'pasangan unik user dan kajian'],
];

const Code = ({ children }) => <code className="rounded bg-espresso px-1.5 py-0.5 text-gold">{children}</code>;

function DataTable({ head, rows }) {
    return (
        <div className="overflow-x-auto rounded-sm bg-cream p-5 text-espresso">
            <table className="table-clean">
                <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 0 ? 'font-medium' : ''}>{c}</td>)}</tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function Docs() {
    return (
        <SiteLayout title="Dokumentasi">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[220px_1fr]">
                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <p className="mb-3 font-display text-lg">Daftar isi</p>
                    <nav className="space-y-2 text-sm text-cream/75">
                        {TOC.map(([id, label]) => <a key={id} href={`#${id}`} className="block hover:text-gold">{label}</a>)}
                    </nav>
                </aside>

                <article className="prose-sakinah max-w-3xl space-y-14 text-cream/85">
                    <header>
                        <p className="font-display text-xl italic">Dokumentasi</p>
                        <h1 className="heading-caps text-4xl">GrowSpace</h1>
                        <p className="mt-4 leading-7">Panduan ringkas tentang apa yang bisa dilakukan setiap peran di GrowSpace, bagaimana data disimpan, dan cara menjalankan sistem di komputer lokal.</p>
                    </header>

                    <section id="ikhtisar" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Ikhtisar</h2>
                        <p>GrowSpace adalah sistem informasi berbasis web untuk mendukung pengembangan diri muslimah. Peserta menulis jurnal, mengisi self assessment, membaca Pustaka Sakinah, dan mendaftar kajian. Admin mengelola konten dan memantau partisipasi.</p>
                    </section>

                    <section id="peran" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Peran & hak akses</h2>
                        <DataTable head={['Peran', 'Bisa', 'Tidak bisa']} rows={ROLES} />
                        <p className="mt-4">Pendaftaran publik selalu menghasilkan akun peserta. Akun admin dibuat lewat seeder atau langsung di database.</p>
                    </section>

                    <section id="fitur" className="scroll-mt-24 space-y-8">
                        <h2 className="heading-caps text-2xl">Fitur</h2>
                        {FEATURES.map(([t, d]) => (
                            <div key={t}>
                                <h3 className="font-display text-xl text-gold">{t}</h3>
                                <p className="mt-2">{d}</p>
                            </div>
                        ))}
                    </section>

                    <section id="alur" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Alur penggunaan</h2>
                        <ol className="list-decimal space-y-2 pl-5">
                            {STEPS.map((s) => <li key={s}>{s}</li>)}
                        </ol>
                    </section>

                    <section id="data" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Struktur data</h2>
                        <DataTable head={['Tabel', 'Isi utama', 'Relasi']} rows={TABLES} />
                    </section>

                    <section id="akun" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Akun contoh</h2>
                        <p>Dibuat oleh <Code>php artisan db:seed --class=SakinahSeeder</Code> untuk pengembangan lokal.</p>
                        <div className="mt-4">
                            <DataTable head={['Peran', 'Email', 'Password']} rows={[['Admin', 'admin@sakinahjambi.test', 'password'], ['Peserta', 'peserta@sakinahjambi.test', 'password']]} />
                        </div>
                        <p className="mt-4">Ganti password ini sebelum sistem dipakai di luar komputer sendiri.</p>
                    </section>

                    <section id="teknis" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Catatan teknis</h2>
                        <p>Dibangun dengan Laravel, Inertia, React, Tailwind CSS, dan MySQL. Setelah menyalin file, jalankan:</p>
                        <pre className="mt-3 overflow-x-auto rounded-sm bg-espresso p-4 text-sm text-gold">{`php artisan config:clear
php artisan migrate
php artisan db:seed --class=SakinahSeeder
npm run dev
php artisan serve`}</pre>
                        <p className="mt-4">Untuk memakai foto latar di beranda, simpan gambar sebagai <Code>public/images/hero.jpg</Code>. Bila file tidak ada, beranda memakai latar bermotif.</p>
                    </section>

                    <section id="privasi" className="scroll-mt-24">
                        <h2 className="heading-caps mb-3 text-2xl">Privasi & batasan</h2>
                        <p>Isi jurnal hanya bisa dibuka oleh pemiliknya. Admin hanya melihat jumlah entri. Self assessment dan seluruh isi GrowSpace tidak menggantikan konsultasi dengan psikolog, konselor, atau tenaga kesehatan. Bila kamu merasa sangat tertekan, hubungi orang yang kamu percaya atau tenaga profesional.</p>
                    </section>
                </article>
            </div>
        </SiteLayout>
    );
}
