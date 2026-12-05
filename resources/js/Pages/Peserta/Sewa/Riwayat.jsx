import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import Cover from '../../../Components/Sewa/Cover';
import StatusBadge from '../../../Components/Sewa/StatusBadge';
import { PANEL, isOverdue, rupiah, tanggal } from '../../../lib/sewa';

export default function Riwayat({ rentals }) {
    return (
        <PanelLayout title="Riwayat Sewa">
            <div className="mb-6 flex gap-3">
                <Link href="/peserta/sewa" className="btn-gold !px-5 !py-2 !text-sm">Sewa buku</Link>
            </div>
            {rentals.length === 0 ? (
                <p className="text-cream/70">Kamu belum pernah menyewa buku.</p>
            ) : (
                <div className="space-y-4">
                    {rentals.map((r) => (
                        <Link key={r.id} href={`/peserta/sewa/pesanan/${r.id}`} className={`${PANEL} flex gap-4 transition hover:border-gold/60`}>
                            <Cover book={r.book} className="size-20 shrink-0 rounded-sm" />
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="font-display text-lg">{r.book?.title}</h3>
                                    <StatusBadge status={r.status} />
                                </div>
                                <p className="mt-1 text-sm text-cream/60">{r.weeks} minggu · {rupiah(r.total_price)}</p>
                                {r.status === 'active' && (
                                    <p className={`mt-1 text-sm ${isOverdue(r) ? 'text-red-300' : 'text-cream/70'}`}>
                                        Kembalikan sebelum {tanggal(r.due_date)}{isOverdue(r) ? ' (terlambat)' : ''}
                                    </p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </PanelLayout>
    );
}
