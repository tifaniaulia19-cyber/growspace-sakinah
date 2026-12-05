import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import Cover from '../../../Components/Sewa/Cover';
import { INPUT, rupiah } from '../../../lib/sewa';

export default function Index({ books, q }) {
    const [term, setTerm] = useState(q || '');
    const cari = (e) => {
        e.preventDefault();
        router.get('/peserta/sewa', { q: term }, { preserveState: true });
    };

    return (
        <PanelLayout title="Sewa Buku">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <form onSubmit={cari} className="flex w-full gap-2 sm:w-auto">
                    <input className={`${INPUT} sm:w-72`} placeholder="Cari judul, penulis, kategori" value={term} onChange={(e) => setTerm(e.target.value)} />
                    <button className="btn-gold !px-5 !py-2 !text-sm">Cari</button>
                </form>
                <Link href="/peserta/sewa/riwayat" className="btn-ghost !px-5 !py-2 !text-sm">Riwayat sewa</Link>
            </div>

            {books.length === 0 ? (
                <p className="text-cream/70">Belum ada buku yang tersedia.</p>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {books.map((b) => (
                        <Link
                            key={b.id}
                            href={`/peserta/sewa/buku/${b.id}`}
                            className="group overflow-hidden rounded-sm border border-gold/25 bg-espresso/70 transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_24px_48px_-14px_rgba(212,166,70,0.35)]"
                        >
                            <Cover book={b} className="aspect-[4/3] w-full" />
                            <div className="p-5">
                                {b.category && <p className="text-xs uppercase tracking-[0.2em] text-gold">{b.category}</p>}
                                <h3 className="mt-1 font-display text-xl">{b.title}</h3>
                                <p className="text-sm text-cream/60">{b.author}</p>
                                <div className="mt-4 flex items-center justify-between text-sm">
                                    <span className="text-gold">{rupiah(b.price_per_week)} / minggu</span>
                                    <span className={b.stock > 0 ? 'text-cream/70' : 'text-red-300'}>
                                        {b.stock > 0 ? `Stok ${b.stock}` : 'Stok habis'}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </PanelLayout>
    );
}
