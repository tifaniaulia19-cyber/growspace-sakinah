import { Link, router } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import StatusBadge from '../../../Components/Sewa/StatusBadge';
import { STATUS, isOverdue, rupiah, tanggal } from '../../../lib/sewa';

const METODE = { transfer: 'Transfer bank', qris: 'QRIS' };

export default function Index({ rentals, status, counts }) {
    const aksi = (r, path, body = {}) => router.post(`/admin/penyewaan/${r.id}/${path}`, body, { preserveScroll: true });

    const tolak = (r) => {
        const note = window.prompt('Alasan menolak bukti pembayaran (akan dilihat peserta):');
        if (note && note.trim()) aksi(r, 'tolak', { note: note.trim() });
    };
    const konfirmasi = (r, path, pesan) => {
        if (window.confirm(pesan)) aksi(r, path);
    };

    const tabs = [[null, 'Semua'], ...Object.entries(STATUS).map(([k, v]) => [k, v[0]])];

    return (
        <PanelLayout title="Penyewaan Buku">
            <div className="mb-6 flex flex-wrap gap-2">
                {tabs.map(([key, label]) => {
                    const active = (status || null) === key;
                    return (
                        <Link
                            key={label}
                            href={key ? `/admin/penyewaan?status=${key}` : '/admin/penyewaan'}
                            className={`rounded-full px-4 py-1.5 text-sm ${active ? 'bg-gold text-espresso' : 'border border-gold/30 text-cream/80 hover:bg-gold/10'}`}
                        >
                            {label}{key && counts[key] ? ` (${counts[key]})` : ''}
                        </Link>
                    );
                })}
                <Link href="/admin/buku" className="ml-auto text-sm text-gold hover:underline">Kelola buku →</Link>
            </div>

            {rentals.length === 0 ? (
                <p className="text-cream/70">Belum ada data penyewaan.</p>
            ) : (
                <div className="overflow-x-auto rounded-sm border border-gold/25 bg-espresso/70">
                    <table className="w-full min-w-[820px] text-left text-sm">
                        <thead className="border-b border-gold/20 text-xs uppercase tracking-wider text-cream/60">
                            <tr>
                                <th className="px-4 py-3">Peserta</th>
                                <th className="px-4 py-3">Buku</th>
                                <th className="px-4 py-3">Total</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rentals.map((r) => (
                                <tr key={r.id} className="border-b border-gold/10 align-top">
                                    <td className="px-4 py-3">
                                        <p>{r.user?.name}</p>
                                        <p className="text-xs text-cream/50">{r.user?.email}</p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <p>{r.book?.title}</p>
                                        <p className="text-xs text-cream/50">{r.weeks} minggu</p>
                                        {r.due_date && (
                                            <p className={`text-xs ${isOverdue(r) ? 'text-red-300' : 'text-cream/50'}`}>
                                                Batas {tanggal(r.due_date)}{isOverdue(r) ? ' (terlambat)' : ''}
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="text-gold">{rupiah(r.total_price)}</p>
                                        {r.payment_method && <p className="text-xs text-cream/50">{METODE[r.payment_method]}</p>}
                                    </td>
                                    <td className="px-4 py-3">
                                        <StatusBadge status={r.status} />
                                        {r.admin_note && <p className="mt-1 max-w-[12rem] text-xs text-cream/50">{r.admin_note}</p>}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex flex-wrap gap-2">
                                            {r.has_proof && (
                                                <a href={`/sewa/bukti/${r.id}`} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-1 !text-xs">Lihat bukti</a>
                                            )}
                                            {r.status === 'awaiting_verification' && (
                                                <>
                                                    <button onClick={() => aksi(r, 'verifikasi')} className="btn-gold !px-3 !py-1 !text-xs">Verifikasi</button>
                                                    <button onClick={() => tolak(r)} className="btn-ghost !px-3 !py-1 !text-xs">Tolak</button>
                                                </>
                                            )}
                                            {r.status === 'active' && (
                                                <button onClick={() => konfirmasi(r, 'kembali', 'Tandai buku ini sudah dikembalikan?')} className="btn-gold !px-3 !py-1 !text-xs">Sudah kembali</button>
                                            )}
                                            {(r.status === 'pending_payment' || r.status === 'awaiting_verification') && (
                                                <button onClick={() => konfirmasi(r, 'batalkan', 'Batalkan pesanan ini dan kembalikan stok?')} className="btn-ghost !px-3 !py-1 !text-xs">Batalkan</button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </PanelLayout>
    );
}
