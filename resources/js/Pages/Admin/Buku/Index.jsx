import { Link, router } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import Cover from '../../../Components/Sewa/Cover';
import { PANEL, rupiah } from '../../../lib/sewa';

export default function Index({ books }) {
    const hapus = (b) => {
        if (window.confirm(`Hapus "${b.title}"?`)) router.delete(`/admin/buku/${b.id}`);
    };

    return (
        <PanelLayout title="Buku Sewa">
            <div className="mb-6 flex flex-wrap gap-3">
                <Link href="/admin/buku/tambah" className="btn-gold !px-5 !py-2 !text-sm">+ Tambah buku</Link>
                <Link href="/admin/penyewaan" className="btn-ghost !px-5 !py-2 !text-sm">Lihat penyewaan</Link>
            </div>
            {books.length === 0 ? (
                <p className="text-cream/70">Belum ada buku. Tambahkan buku pertama.</p>
            ) : (
                <div className="space-y-3">
                    {books.map((b) => (
                        <div key={b.id} className={`${PANEL} flex flex-wrap items-center gap-4`}>
                            <Cover book={b} className="size-16 shrink-0 rounded-sm text-2xl" />
                            <div className="min-w-0 flex-1">
                                <h3 className="font-display text-lg">{b.title}</h3>
                                <p className="text-sm text-cream/60">{b.author}{b.category ? ` · ${b.category}` : ''}</p>
                                <p className="mt-1 text-sm text-cream/70">
                                    {rupiah(b.price_per_week)}/minggu · Stok {b.stock} · Sewa berjalan {b.open_count}
                                    {!b.is_active && <span className="ml-2 rounded-full bg-red-400/20 px-2 py-0.5 text-xs text-red-200">Nonaktif</span>}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Link href={`/admin/buku/${b.id}/ubah`} className="btn-ghost !px-4 !py-1.5 !text-xs">Ubah</Link>
                                <button onClick={() => hapus(b)} className="btn-ghost !px-4 !py-1.5 !text-xs">Hapus</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </PanelLayout>
    );
}
