import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { dateTime } from '../../../lib/format';

export default function Index({ items, history }) {
    return (
        <PanelLayout title="Self Assessment">
            <p className="mb-6 max-w-2xl text-sm leading-6 text-cream/70">
                Asesmen ini membantu kamu berefleksi. Hasilnya bukan diagnosis dan tidak menggantikan konsultasi dengan tenaga profesional.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
                {items.length ? items.map((a) => (
                    <div key={a.id} className="card-cream">
                        <h2 className="font-display text-xl">{a.title}</h2>
                        <p className="mt-2 text-sm leading-6 text-umber">{a.description}</p>
                        <p className="mt-3 text-sm">{a.questions_count} pertanyaan</p>
                        {a.questions_count > 0
                            ? <Link href={`/peserta/asesmen/${a.id}`} className="btn-dark mt-4">Mulai mengisi</Link>
                            : <p className="mt-4 text-sm text-umber">Pertanyaan belum tersedia.</p>}
                    </div>
                )) : <div className="card-dark text-cream/80 md:col-span-2">Belum ada asesmen aktif.</div>}
            </div>

            <div className="card-cream mt-8 overflow-x-auto">
                <h2 className="mb-4 font-display text-xl">Riwayat hasilmu</h2>
                <table className="table-clean">
                    <thead><tr><th>Tanggal</th><th>Asesmen</th><th>Persen</th><th>Kategori</th><th></th></tr></thead>
                    <tbody>
                        {history.length ? history.map((r) => (
                            <tr key={r.id}>
                                <td>{dateTime(r.created_at)}</td>
                                <td>{r.assessment?.title ?? '—'}</td>
                                <td>{r.percent}%</td>
                                <td>{r.category}</td>
                                <td><Link href={`/peserta/asesmen/hasil/${r.id}`} className="underline decoration-gold">Detail</Link></td>
                            </tr>
                        )) : <tr><td colSpan="5" className="text-umber">Belum ada riwayat.</td></tr>}
                    </tbody>
                </table>
            </div>
        </PanelLayout>
    );
}
