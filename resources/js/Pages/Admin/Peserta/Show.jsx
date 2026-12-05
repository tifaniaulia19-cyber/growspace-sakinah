import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { dateTime } from '../../../lib/format';

export default function Show({ user, results }) {
    return (
        <PanelLayout title={user.name}>
            <Link href="/admin/peserta" className="mb-4 inline-block text-sm text-cream/70 hover:text-gold">← Kembali ke daftar peserta</Link>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="card-dark"><p className="text-sm text-cream/70">Email</p><p className="mt-1 break-all">{user.email}</p></div>
                <div className="card-dark">
                    <p className="text-sm text-cream/70">Entri jurnal</p>
                    <p className="mt-1 font-display text-3xl text-gold">{user.journals_count}</p>
                    <p className="mt-1 text-xs text-cream/50">Isi jurnal pribadi, tidak ditampilkan.</p>
                </div>
                <div className="card-dark"><p className="text-sm text-cream/70">Kajian diikuti</p><p className="mt-1 font-display text-3xl text-gold">{user.attended_sessions_count}</p></div>
            </div>

            <div className="card-cream mt-6 overflow-x-auto">
                <h2 className="mb-4 font-display text-xl">Riwayat self assessment</h2>
                <table className="table-clean">
                    <thead><tr><th>Asesmen</th><th>Skor</th><th>Persen</th><th>Kategori</th><th>Tanggal</th></tr></thead>
                    <tbody>
                        {results.length ? results.map((r) => (
                            <tr key={r.id}>
                                <td>{r.assessment?.title ?? '—'}</td>
                                <td>{r.score}/{r.max_score}</td>
                                <td>{r.percent}%</td>
                                <td>{r.category}</td>
                                <td>{dateTime(r.created_at)}</td>
                            </tr>
                        )) : <tr><td colSpan="5" className="text-umber">Belum mengisi asesmen.</td></tr>}
                    </tbody>
                </table>
            </div>
        </PanelLayout>
    );
}
