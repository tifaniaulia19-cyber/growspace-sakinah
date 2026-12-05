import { Link } from '@inertiajs/react';
import PanelLayout from '../../Layouts/PanelLayout';
import { dateShort } from '../../lib/format';

export default function Dashboard({ stats, recent }) {
    return (
        <PanelLayout title="Ringkasan Admin">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {stats.map((s) => (
                    <div key={s.label} className="card-dark">
                        <p className="font-display text-4xl text-gold">{s.value}</p>
                        <p className="mt-1 text-sm text-cream/70">{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
                <div className="card-cream lg:col-span-2">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="font-display text-xl">Peserta terbaru</h2>
                        <Link href="/admin/peserta" className="text-sm underline decoration-gold">Semua peserta</Link>
                    </div>
                    <table className="table-clean">
                        <thead><tr><th>Nama</th><th>Email</th><th>Bergabung</th></tr></thead>
                        <tbody>
                            {recent.length ? recent.map((u) => (
                                <tr key={u.id}>
                                    <td><Link className="underline decoration-gold" href={`/admin/peserta/${u.id}`}>{u.name}</Link></td>
                                    <td>{u.email}</td>
                                    <td>{dateShort(u.created_at)}</td>
                                </tr>
                            )) : <tr><td colSpan="3" className="text-umber">Belum ada peserta.</td></tr>}
                        </tbody>
                    </table>
                </div>

                <div className="card-cream">
                    <h2 className="mb-4 font-display text-xl">Kelola konten</h2>
                    <div className="flex flex-col gap-2">
                        <Link className="btn-dark" href="/admin/kajian/create">Tambah kajian</Link>
                        <Link className="btn-dark" href="/admin/pustaka/create">Tambah materi pustaka</Link>
                        <Link className="btn-dark" href="/admin/asesmen/create">Buat asesmen</Link>
                    </div>
                </div>
            </div>
        </PanelLayout>
    );
}
