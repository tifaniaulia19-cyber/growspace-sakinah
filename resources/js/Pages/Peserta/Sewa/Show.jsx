import { Link, useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import Cover from '../../../Components/Sewa/Cover';
import { INPUT, PANEL, rupiah } from '../../../lib/sewa';

export default function Show({ book }) {
    const { data, setData, post, processing, errors } = useForm({ weeks: 1 });
    const total = book.price_per_week * Number(data.weeks);
    const habis = book.stock < 1;

    const submit = (e) => {
        e.preventDefault();
        post(`/peserta/sewa/buku/${book.id}`);
    };

    return (
        <PanelLayout title={book.title}>
            <Link href="/peserta/sewa" className="mb-6 inline-block text-sm text-gold hover:underline">← Kembali ke daftar buku</Link>
            <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
                <Cover book={book} className="aspect-[4/5] w-full rounded-sm border border-gold/30" />
                <div>
                    {book.category && <p className="text-xs uppercase tracking-[0.2em] text-gold">{book.category}</p>}
                    <h2 className="mt-1 font-display text-3xl">{book.title}</h2>
                    <p className="text-cream/60">{book.author}</p>
                    {book.description && <p className="mt-5 max-w-prose leading-7 text-cream/85">{book.description}</p>}

                    <form onSubmit={submit} className={`${PANEL} mt-8 max-w-md`}>
                        <p className="text-sm text-cream/70">Harga sewa</p>
                        <p className="font-display text-2xl text-gold">{rupiah(book.price_per_week)} <span className="text-sm text-cream/60">/ minggu</span></p>
                        <p className="mt-1 text-sm text-cream/60">{habis ? 'Stok habis' : `Stok tersedia: ${book.stock}`}</p>

                        <label className="mt-5 block text-sm text-cream/80" htmlFor="weeks">Lama sewa</label>
                        <select id="weeks" className={`${INPUT} mt-1`} value={data.weeks} onChange={(e) => setData('weeks', e.target.value)} disabled={habis}>
                            {[1, 2, 3, 4].map((w) => <option key={w} value={w}>{w} minggu</option>)}
                        </select>
                        {errors.weeks && <p className="mt-2 text-sm text-red-300">{errors.weeks}</p>}

                        <div className="mt-5 flex items-center justify-between border-t border-gold/20 pt-4">
                            <span className="text-sm text-cream/70">Total</span>
                            <span className="font-display text-2xl">{rupiah(total)}</span>
                        </div>
                        <button className="btn-gold mt-5 w-full disabled:opacity-50" disabled={processing || habis}>
                            {habis ? 'Stok habis' : 'Sewa & lanjut bayar'}
                        </button>
                    </form>
                </div>
            </div>
        </PanelLayout>
    );
}
