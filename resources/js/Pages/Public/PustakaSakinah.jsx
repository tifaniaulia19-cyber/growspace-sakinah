import { useState } from 'react';
import { Link } from '@inertiajs/react';
import SiteLayout from '../../Layouts/SiteLayout';
import Cover from '../../Components/Sewa/Cover';
import BukuModal from '../../Components/Sewa/BukuModal';
import { rupiah } from '../../lib/sewa';

export default function PustakaSakinah({ books }) {
    const [aktif, setAktif] = useState(null);
    const [q, setQ] = useState('');
    const kata = q.trim().toLowerCase();
    const daftar = kata
        ? books.filter((b) => `${b.title} ${b.author} ${b.category ?? ''}`.toLowerCase().includes(kata))
        : books;

    return (
        <SiteLayout title="Pustaka Sakinah">
            <section className="bg-espresso">
                <div className="mx-auto max-w-6xl px-5 py-20">
                    <div className="mb-10 text-center">
                        <p className="text-sm uppercase tracking-[0.25em] text-gold">Our Library</p>
                        <h1 className="font-aesthetic mt-3 text-5xl text-cream sm:text-6xl">Pustaka Sakinah</h1>
                        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-cream/70">
                            Klik sampul buku untuk melihat detailnya. Buku bisa disewa setelah kamu masuk.
                        </p>
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari judul, penulis, kategori"
                            className="mx-auto mt-6 block w-full max-w-sm rounded-full border border-gold/30 bg-ink/60 px-5 py-2.5 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
                        />
                    </div>

                    {daftar.length === 0 ? (
                        <p className="text-center text-cream/70">Belum ada buku yang tersedia.</p>
                    ) : (
                        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                            {daftar.map((b) => (
                                <button
                                    key={b.id}
                                    type="button"
                                    onClick={() => setAktif(b)}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-ink text-left shadow-[0_10px_30px_-12px_rgba(0,0,0,0.7)] transition duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_48px_-14px_rgba(212,166,70,0.35)]"
                                >
                                    <div className="aspect-[3/4] w-full overflow-hidden">
                                        <Cover book={b} className="h-full w-full transition duration-700 ease-out group-hover:scale-110" />
                                    </div>
                                    <div className="flex flex-1 flex-col p-4">
                                        <h3 className="font-display text-lg leading-snug">{b.title}</h3>
                                        <p className="text-xs text-cream/60">{b.author}</p>
                                        <p className="mt-auto pt-3 text-sm text-gold">{rupiah(b.price_per_week)} / minggu</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="mt-12 text-center">
                        <Link href="/" className="text-sm text-gold hover:underline">← Kembali ke beranda</Link>
                    </div>
                </div>
            </section>
            <BukuModal book={aktif} onClose={() => setAktif(null)} />
        </SiteLayout>
    );
}
