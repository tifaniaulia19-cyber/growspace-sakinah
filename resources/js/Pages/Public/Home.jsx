import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import SiteLayout from '../../Layouts/SiteLayout';

const HERO_PHOTO = '/images/homes.jpg';
const CLUB_PHOTO = '/images/home.jpg';
const BUNGA_PHOTO = '/images/bunga.jpg';
const TEAMS_PHOTO = '/images/teamz.jpg';


const CARD =
    'transition duration-300 ease-out shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] ' +
    'hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(212,166,70,0.45)]';

const MARQUEE = ['Jurnal Harian', 'Self Assessment', 'Pustaka Sakinah', 'Kajian Muslimah', 'Tumbuh Bersama'];

const ABOUT_POINTS = [
    'Catatan jurnal bersifat pribadi, admin tidak membaca isinya.',
    'Asesmen untuk refleksi diri, bukan diagnosis.',
    'Materi dan kegiatan kajian dikelola oleh admin Sakinah.',
];

// Ganti nama file foto sesuai milikmu di public/images/
const FEATURES = [
    {
        icon: '', title: 'Jurnal harian', foto: '/images/journaling.jpg', tone: 'bg-cream text-espresso', btn: 'btn-dark',
        text: 'Tulis perasaan dan syukur harian lengkap dengan suasana hati. Hanya kamu yang bisa membacanya.',
    },
    {
        icon: '', title: 'Self assessment', foto: '/images/self.jpg', tone: 'bg-tan text-espresso', btn: 'btn-dark',
        text: 'Jawab pernyataan singkat, lihat skor dan kategori, lalu pantau perkembanganmu dari waktu ke waktu.',
    },
    {
        icon: '', title: 'Pustaka Sakinah', foto: '/images/pustakaa.jpg', tone: 'bg-gold text-espresso', btn: 'btn-dark',
        text: 'Perpustakaan ringkas berisi bacaan pilihan yang bisa dicari berdasarkan kategori.',
    },
    {
        icon: '', title: 'Kajian Muslimah', foto: '/images/quran.jpg', tone: 'bg-umber text-cream', btn: 'btn-gold',
        text: 'Ikuti kajian bersama, daftar dengan satu klik, dan batalkan kapan saja sebelum acara.',
    },
];

const QUOTES = [
    ['Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.', 'QS. Ar-Ra’d: 28'],
    ['Di antara tanda-tanda kebesaran-Nya, Dia menjadikan pasangan untukmu agar kamu merasa tenteram kepadanya.', 'QS. Ar-Rum: 21'],
];

// CATATAN: deskripsi di bawah ini contoh. Ganti dengan info Sakinah yang sebenarnya.
const KEGIATAN = [
    {
        foto: '/images/arabic.jpg', judul: 'Arabic Class', waktu: 'Jadwal rutin',
        ringkas: 'Belajar bahasa Arab dasar untuk memahami Al-Qur’an.',
        deskripsi: 'Arabic Class adalah kelas belajar bahasa Arab untuk pemula yang membantu peserta membaca, memahami kosakata, dan mulai mengerti makna ayat. Dibawakan dengan santai dan bertahap, tanpa perlu pengalaman sebelumnya.',
        poin: ['Cocok untuk pemula', 'Belajar bertahap', 'Kosakata yang dekat dengan Al-Qur’an'],
    },
    {
        foto: '/images/sisterss.jpg', judul: 'Sisters and Stories', waktu: 'Berkala',
        ringkas: 'Ruang berbagi cerita dan saling menguatkan.',
        deskripsi: 'Sisters and Stories adalah ruang berbagi pengalaman antar peserta dalam suasana hangat dan saling menjaga. Setiap orang boleh bercerita sesuai kenyamanannya, dan semua cerita dijaga kerahasiaannya.',
        poin: ['Suasana hangat dan aman', 'Cerita dijaga kerahasiaannya', 'Saling menguatkan'],
    },
    {
        foto: '/images/sea.jpg', judul: 'Books and Barakah', waktu: 'Berkala',
        ringkas: 'Membaca dan membahas buku bersama.',
        deskripsi: 'Books and Barakah mengajak peserta membaca buku pilihan lalu mendiskusikan pelajaran yang bisa diambil. Cara sederhana untuk menambah ilmu sambil menumbuhkan kebiasaan membaca.',
        poin: ['Buku pilihan bersama', 'Diskusi santai', 'Menumbuhkan kebiasaan membaca'],
    },
    {
        foto: '/images/englishclub.jpg', judul: 'English Clubs', waktu: 'Jadwal rutin',
        ringkas: 'Berlatih bahasa Inggris dalam suasana santai.',
        deskripsi: 'English Clubs adalah wadah berlatih percakapan bahasa Inggris bersama sesama peserta, mulai dari obrolan ringan hingga diskusi topik tertentu. Tidak perlu takut salah, semua belajar bersama.',
        poin: ['Latihan percakapan', 'Semua level boleh ikut', 'Suasana tanpa tekanan'],
    },
    {
        foto: '/images/tea.jpg', judul: 'Tea and Talks', waktu: 'Berkala',
        ringkas: 'Ngobrol santai sambil menikmati teh.',
        deskripsi: 'Tea and Talks adalah pertemuan santai untuk mengobrol tentang tema keseharian muslimah, ditemani teh hangat. Cocok untuk mempererat silaturahmi dan bertukar pikiran.',
        poin: ['Suasana santai', 'Tema keseharian', 'Mempererat silaturahmi'],
    },
    {
        foto: '/images/content.jpg', judul: 'The Digital of Muslimah', waktu: 'Berkala',
        ringkas: 'Bijak dan bermanfaat di dunia digital.',
        deskripsi: 'The Digital of Muslimah membahas cara menggunakan teknologi dan media sosial dengan bijak, mulai dari menjaga diri di ruang digital hingga memanfaatkannya untuk hal-hal yang bermanfaat.',
        poin: ['Bijak bermedia sosial', 'Menjaga diri di ruang digital', 'Memanfaatkan teknologi untuk kebaikan'],
    },
];

// Username Instagram tanpa @. Ganti dengan akun Sakinah yang sebenarnya.
const INSTAGRAM_USER = 'sakinah.jambi';

// Simpan poster (JPG/PNG) di public/images/. Ubah judul dan keterangan sesuai poster aslinya.
const POSTERS = [
    { foto: '/images/poster-1.jpg', judul: 'Poster Kegiatan 1', ket: 'Ganti dengan nama dan tanggal kegiatan.' },
    { foto: '/images/poster-2.jpg', judul: 'Poster Kegiatan 2', ket: 'Ganti dengan nama dan tanggal kegiatan.' },
    { foto: '/images/poster-3.jpg', judul: 'Poster Kegiatan 3', ket: 'Ganti dengan nama dan tanggal kegiatan.' },
    { foto: '/images/poster-4.jpg', judul: 'Poster Kegiatan 4', ket: 'Ganti dengan nama dan tanggal kegiatan.' },
    { foto: '/images/poster-5.jpg', judul: 'Poster Kegiatan 5', ket: 'Ganti dengan nama dan tanggal kegiatan.' },
    { foto: '/images/poster-6.jpg', judul: 'Poster Kegiatan 6', ket: 'Ganti dengan nama dan tanggal kegiatan.' },
];

const Tick = () => (
    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[2px] bg-gold text-[10px] font-bold text-espresso">✓</span>
);

// Foto dengan cadangan jika file belum ada
function Img({ src, alt, className }) {
    const [gagal, setGagal] = useState(false);
    if (gagal) {
        return <div className={`grid place-items-center bg-gradient-to-br from-umber to-ink text-4xl opacity-70 ${className}`}>📷</div>;
    }
    return <img src={src} alt={alt} loading="lazy" onError={() => setGagal(true)} className={className} />;
}

function KegiatanCard({ item, onOpen }) {
    return (
        <button
            type="button"
            onClick={() => onOpen(item)}
            className={`group flex flex-col overflow-hidden rounded-2xl border-2 border-espresso bg-white text-left text-espresso ${CARD}`}
        >
            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
                <Img src={item.foto} alt={item.judul} className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110" />
                <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-medium text-espresso">{item.waktu}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl">{item.judul}</h3>
                <p className="mt-2 text-sm leading-6 text-umber">{item.ringkas}</p>
                <p className="mt-auto pt-4 text-xs font-medium uppercase tracking-[0.2em] transition group-hover:translate-x-1">Lihat detail →</p>
            </div>
        </button>
    );
}

function KegiatanModal({ item, onClose }) {
    useEffect(() => {
        if (!item) return;
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const sebelumnya = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = sebelumnya;
        };
    }, [item]);

    if (!item) return null;

    

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={item.judul}
        >
            <div
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-gold/60 bg-espresso text-cream shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup"
                    className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-ink/80 text-cream transition hover:bg-gold hover:text-espresso"
                >
                    ✕
                </button>
                <div className="aspect-[16/9] bg-ink">
                    <Img src={item.foto} alt={item.judul} className="h-full w-full object-cover" />
                </div>
                <div className="p-6 sm:p-8">
                    <p className="text-sm text-gold">{item.waktu}</p>
                    <h3 className="mt-1 font-display text-3xl">{item.judul}</h3>
                    <div className="rule-gold my-4" />
                    <p className="leading-7 text-cream/85">{item.deskripsi}</p>
                    <ul className="mt-5 space-y-2 text-sm">
                        {item.poin.map((p) => (
                            <li key={p} className="flex items-start gap-3"><Tick />{p}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
const InstagramIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
);

function PosterModal({ item, onClose }) {
    useEffect(() => {
        if (!item) return;
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const sebelumnya = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = sebelumnya;
        };
    }, [item]);

    if (!item) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={item.judul}
        >
            <div className="relative flex max-h-[92vh] max-w-3xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup"
                    className="absolute -top-3 right-0 z-10 grid size-9 place-items-center rounded-full bg-ink/90 text-cream transition hover:bg-gold hover:text-espresso sm:-right-3"
                >
                    ✕
                </button>
                <img
                    src={item.foto}
                    alt={item.judul}
                    className="max-h-[80vh] w-auto max-w-full rounded-xl border-2 border-gold/60 object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
                />
                <p className="mt-3 text-center font-display text-xl text-cream">{item.judul}</p>
                {item.ket && <p className="text-center text-sm text-cream/70">{item.ket}</p>}
            </div>
        </div>
    );
}

export default function Home() {
    const { auth } = usePage().props;
    const [aktif, setAktif] = useState(null);
    const [poster, setPoster] = useState(null);
    const mulai = auth.user ? '/dashboard' : '/daftar';

    const heroStyle = {
        backgroundImage: `linear-gradient(rgba(13,10,8,.78),rgba(13,10,8,.9)),url('${HERO_PHOTO}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };
    const bungaStyle = {
        backgroundImage: `linear-gradient(rgba(13,10,8,.75),rgba(13,10,8,.85)),url('${BUNGA_PHOTO}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    return (
        <SiteLayout title="Ruang Tumbuh Muslimah">
            {/* HERO */}
            <section className="relative isolate overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-espresso" style={heroStyle} />
                <div className="mx-auto flex min-h-[85vh] max-w-5xl flex-col items-center justify-center px-5 py-24 text-center">
                    <p className="rounded-full border border-gold/60 bg-ink/50 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold">
                        Welcome to GrowSpace
                    </p>
                    <h1 className="font-aesthetic mt-6 text-5xl leading-[1.15] text-cream sm:text-6xl lg:text-7xl">
                        A Space to{' '}
                        <span className="inline-block -rotate-1 bg-gold px-3 text-espresso">Grow</span>, Reflect, and Become Better.
                    </h1>
                    <p className="mt-8 max-w-xl text-base leading-7 text-cream/80">
                        Ruang bagi muslimah untuk mengenal diri, merefleksikan perjalanan, dan bertumbuh dalam kebaikan.
                    </p>
                    <div className="mt-9 flex flex-wrap justify-center gap-3">
                        {auth.user ? (
                            <Link href="/dashboard" className="btn-gold">Buka Dashboard</Link>
                        ) : (
                            <>
                                <Link href="/daftar" className="btn-gold">Bergabung</Link>
                                <Link href="/masuk" className="btn-ghost">Masuk</Link>
                            </>
                        )}
                        <Link href="/dokumentasi" className="btn-ghost">Baca dokumentasi</Link>
                    </div>
                </div>
            </section>

          

            {/* WELCOME */}
            <section className="bg-espresso">
                <div className="mx-auto max-w-3xl px-5 py-24 text-center">
                    <p className="text-sm uppercase tracking-[0.25em] text-gold">About us</p>
                    <h2 className="font-aesthetic mt-4 text-4xl leading-tight text-cream sm:text-5xl">
                        Untuk muslimah yang ingin{' '}
                        <span className="bg-gold px-2 text-espresso">mengenal diri</span> dan terus bertumbuh.
                    </h2>
                    <p className="mx-auto mt-6 max-w-prose leading-7 text-cream/85">
                        GrowSpace adalah platform digital yang dikembangkan sebagai ruang bertumbuh bagi muslimah, khususnya anggota komunitas Sakinah Jambi. Hadir untuk menemani perjalanan pengembangan diri, GrowSpace menyediakan ruang bagi setiap anggota untuk melakukan penilaian diri, menuliskan refleksi, menyusun rencana pengembangan diri, hingga memantau setiap proses yang telah dilalui.
                    </p>
                    <ul className="mx-auto mt-8 w-fit space-y-3 text-left text-sm">
                        {ABOUT_POINTS.map((p) => (
                            <li key={p} className="flex items-start gap-3"><Tick />{p}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* FITUR: 4 KARTU BERWARNA */}
            <section id="fitur" className="border-y border-gold/20 bg-ink">
                <div className="mx-auto max-w-7xl px-5 py-20">
                    <div className="mb-12 text-center">
                        <p className="text-sm uppercase tracking-[0.25em] text-gold">Our Features</p>
                        <h2 className="font-aesthetic mt-3 text-4xl text-cream sm:text-5xl">Fitur untuk peserta</h2>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {FEATURES.map((f) => (
                            <div key={f.title} className={`flex flex-col overflow-hidden rounded-2xl border-2 border-espresso ${f.tone} ${CARD}`}>
                                <div className="aspect-[4/3] overflow-hidden">
                                    <Img src={f.foto} alt={f.title} className="h-full w-full object-cover" />
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="font-display text-2xl">
                                        <span className="mr-2" aria-hidden="true">{f.icon}</span>{f.title}
                                    </h3>
                                    <p className="mt-2 flex-1 text-sm leading-6 opacity-90">{f.text}</p>
                                    <Link href={mulai} className={`${f.btn} mt-5 self-start !px-5 !py-2 !text-xs`}>Mulai</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SAKINAH CLUB: TEKS + FOTO BESAR */}
            <section className="bg-espresso">
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
                    <div>
                        <p className="text-sm uppercase tracking-[0.25em] text-gold">Komunitas</p>
                        <h2 className="font-aesthetic mt-3 text-4xl leading-tight text-cream sm:text-5xl">
                            Join the <span className="bg-gold px-2 text-espresso">Sakinah</span> circle
                        </h2>
                        <div className="rule-gold my-6 max-w-[8rem]" />
                        <p className="max-w-prose leading-7 text-cream/85">
                            Di Sakinah, kamu tidak berjalan sendirian. Ada kajian, kelas, dan obrolan hangat bersama muslimah lain yang sama-sama ingin tumbuh menjadi lebih baik.
                        </p>
                        <p className="mt-4 max-w-prose leading-7 text-cream/70">
                            Siap bergabung? Buat akun, mulai menulis jurnal pertamamu, lalu ikuti kegiatan yang kamu suka.
                        </p>
                        <div className="mt-8">
                            <Link href={mulai} className="btn-gold">{auth.user ? 'Buka Dashboard' : 'Bergabung sekarang'}</Link>
                        </div>
                    </div>
                    <div className="relative">
                        <Img
                            src={TEAMS_PHOTO}
                            alt="Kegiatan Sakinah"
                            className="aspect-[4/5] w-full rounded-2xl border-2 border-gold/60 object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
                        />
                        <span className="absolute -right-3 -top-4 rotate-12 text-5xl" aria-hidden="true">✨</span>
                    </div>
                </div>
            </section>

            {/* QUOTES */}
            <section className="bg-espresso" style={bungaStyle}>
                <div className="mx-auto grid max-w-5xl gap-6 px-5 py-20 md:grid-cols-2">
                    {QUOTES.map(([text, source]) => (
                        <blockquote key={source} className={`rounded-2xl border border-gold/30 bg-espresso/70 p-8 text-center backdrop-blur-sm ${CARD}`}>
                            <p className="font-display text-2xl italic leading-snug text-cream/90">“{text}”</p>
                            <div className="rule-gold mx-auto my-5 max-w-[6rem]" />
                            <footer className="text-sm uppercase tracking-[0.2em] text-gold">{source}</footer>
                        </blockquote>
                    ))}
                </div>
            </section>

            {/* KEGIATAN */}
            <section id="kegiatan" className="bg-cream text-espresso">
                <div className="mx-auto max-w-6xl px-5 py-20">
                    <div className="mb-12 text-center">
                        <p className="text-sm uppercase tracking-[0.25em] text-umber">Our Documentation</p>
                        <h2 className="font-aesthetic mt-3 text-4xl sm:text-5xl">Meet our activities</h2>
                        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-umber">
                            Klik salah satu kegiatan untuk melihat penjelasan dan deskripsinya.
                        </p>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {KEGIATAN.map((item) => (
                            <KegiatanCard key={item.judul} item={item} onOpen={setAktif} />
                        ))}
                    </div>
                </div>
                <KegiatanModal item={aktif} onClose={() => setAktif(null)} />
            </section>

            {/* POSTER KEGIATAN */}
<section id="poster" className="bg-espresso">
    <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-gold">Our Events</p>
            <h2 className="font-aesthetic mt-3 text-4xl text-cream sm:text-5xl">Poster kegiatan Sakinah</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-cream/70">
                Klik poster untuk melihatnya lebih besar.
            </p>
        </div>
        <div className="columns-2 gap-5 lg:columns-3">
            {POSTERS.map((p) => (
                <button
                    key={p.foto}
                    type="button"
                    onClick={() => setPoster(p)}
                    className={`group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold/30 bg-ink ${CARD}`}
                >
                    <Img
                        src={p.foto}
                        alt={p.judul}
                        className="block aspect-[4/5] w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                </button>
            ))}
        </div>
    </div>
    <PosterModal item={poster} onClose={() => setPoster(null)} />
</section>

{/* INSTAGRAM */}
<section id="instagram" className="border-y border-gold/20 bg-ink">
    <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <InstagramIcon className="mx-auto size-12 text-gold" />
        <p className="mt-5 text-sm uppercase tracking-[0.25em] text-gold">Follow us</p>
        <h2 className="font-aesthetic mt-3 text-4xl text-cream sm:text-5xl">@{INSTAGRAM_USER}</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-cream/70">
            Ikuti Instagram Sakinah untuk info kajian, kegiatan terbaru, dan dokumentasi kebersamaan.
        </p>
        <a
            href={`https://instagram.com/${INSTAGRAM_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-8 inline-flex items-center gap-2"
        >
            <InstagramIcon className="size-5" /> Ikuti di Instagram
        </a>
    </div>
</section>

            {/* CTA */}
            <section className="bg-espresso">
                <div className="mx-auto max-w-3xl px-5 py-20 text-center">
                    <h2 className="font-aesthetic text-4xl text-cream sm:text-5xl">Siap mulai menulis?</h2>
                    <p className="mt-3 text-cream/70">Daftar gratis dan buat jurnal pertamamu hari ini.</p>
                    <div className="mt-8">
                        <Link href={mulai} className="btn-gold">{auth.user ? 'Buka Dashboard' : 'Buat akun'}</Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}