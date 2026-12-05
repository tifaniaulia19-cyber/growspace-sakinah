import { Link, router, useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import StatusBadge from '../../../Components/Sewa/StatusBadge';
import { INPUT, PANEL, isOverdue, rupiah, tanggal } from '../../../lib/sewa';

export default function Pesanan({ rental, payment }) {
    const { data, setData, post, processing, errors } = useForm({ method: 'transfer', proof: null });

    const bayar = (e) => {
        e.preventDefault();
        post(`/peserta/sewa/pesanan/${rental.id}/bayar`, { forceFormData: true });
    };
    const batal = () => {
        if (window.confirm('Batalkan pesanan ini?')) router.post(`/peserta/sewa/pesanan/${rental.id}/batal`);
    };

    return (
        <PanelLayout title="Detail Sewa">
            <Link href="/peserta/sewa/riwayat" className="mb-6 inline-block text-sm text-gold hover:underline">← Riwayat sewa</Link>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className={PANEL}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-display text-2xl">{rental.book?.title}</h2>
                        <StatusBadge status={rental.status} />
                    </div>
                    <p className="text-sm text-cream/60">{rental.book?.author}</p>
                    <dl className="mt-5 space-y-2 text-sm">
                        <div className="flex justify-between"><dt className="text-cream/60">Lama sewa</dt><dd>{rental.weeks} minggu</dd></div>
                        <div className="flex justify-between"><dt className="text-cream/60">Total bayar</dt><dd className="font-medium text-gold">{rupiah(rental.total_price)}</dd></div>
                        {rental.start_date && <div className="flex justify-between"><dt className="text-cream/60">Mulai</dt><dd>{tanggal(rental.start_date)}</dd></div>}
                        {rental.due_date && (
                            <div className="flex justify-between">
                                <dt className="text-cream/60">Batas kembali</dt>
                                <dd className={isOverdue(rental) ? 'text-red-300' : ''}>{tanggal(rental.due_date)}{isOverdue(rental) ? ' (terlambat)' : ''}</dd>
                            </div>
                        )}
                        {rental.returned_at && <div className="flex justify-between"><dt className="text-cream/60">Dikembalikan</dt><dd>{tanggal(rental.returned_at)}</dd></div>}
                    </dl>
                    {rental.admin_note && (
                        <p className="mt-5 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-sm">Catatan admin: {rental.admin_note}</p>
                    )}
                    {rental.status === 'active' && (
                        <p className="mt-5 text-sm text-cream/70">Ambil dan kembalikan buku langsung ke admin Sakinah. Admin yang menandai buku sudah kembali.</p>
                    )}
                </section>

                {rental.status === 'pending_payment' && (
                    <section className={PANEL}>
                        <h3 className="font-display text-xl">Pembayaran</h3>
                        <p className="mt-1 text-sm text-cream/60">Selesaikan dalam {payment.hold_hours} jam, jika tidak pesanan batal otomatis.</p>

                        <div className="mt-4 rounded-sm border border-gold/30 bg-ink/50 p-4 text-sm">
                            <p className="text-cream/60">Transfer ke</p>
                            <p className="mt-1 font-medium">{payment.bank_name}</p>
                            <p className="font-display text-2xl tracking-wider text-gold">{payment.bank_account}</p>
                            <p className="text-cream/70">a.n. {payment.bank_holder}</p>
                        </div>
                        {payment.qris && (
                            <div className="mt-4">
                                <p className="text-sm text-cream/60">Atau scan QRIS</p>
                                <img src={payment.qris} alt="QRIS" className="mt-2 w-48 rounded-sm bg-white p-2" />
                            </div>
                        )}
                        <p className="mt-4 text-sm">Nominal: <span className="font-medium text-gold">{rupiah(rental.total_price)}</span></p>

                        <form onSubmit={bayar} className="mt-5 space-y-4">
                            <div>
                                <label className="text-sm text-cream/80" htmlFor="method">Metode yang dipakai</label>
                                <select id="method" className={`${INPUT} mt-1`} value={data.method} onChange={(e) => setData('method', e.target.value)}>
                                    <option value="transfer">Transfer bank</option>
                                    {payment.qris && <option value="qris">QRIS</option>}
                                </select>
                                {errors.method && <p className="mt-1 text-sm text-red-300">{errors.method}</p>}
                            </div>
                            <div>
                                <label className="text-sm text-cream/80" htmlFor="proof">Unggah bukti pembayaran (JPG, PNG, PDF, maks 4 MB)</label>
                                <input id="proof" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" className={`${INPUT} mt-1`} onChange={(e) => setData('proof', e.target.files[0])} />
                                {errors.proof && <p className="mt-1 text-sm text-red-300">{errors.proof}</p>}
                            </div>
                            <div className="flex gap-3">
                                <button className="btn-gold disabled:opacity-50" disabled={processing}>Kirim bukti</button>
                                <button type="button" onClick={batal} className="btn-ghost">Batalkan</button>
                            </div>
                        </form>
                    </section>
                )}

                {rental.status === 'awaiting_verification' && (
                    <section className={PANEL}>
                        <h3 className="font-display text-xl">Menunggu verifikasi</h3>
                        <p className="mt-2 text-sm leading-6 text-cream/80">Bukti pembayaranmu sudah terkirim. Admin akan memeriksanya, lalu masa sewa dimulai.</p>
                        {rental.has_proof && (
                            <a href={`/sewa/bukti/${rental.id}`} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-gold hover:underline">Lihat bukti yang kamu kirim</a>
                        )}
                    </section>
                )}
            </div>
        </PanelLayout>
    );
}
