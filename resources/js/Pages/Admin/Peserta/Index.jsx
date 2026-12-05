import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { Pagination } from '../../../Components/ui';
import { dateShort } from '../../../lib/format';

export default function Index({ items }) {
    return (
        <PanelLayout title="Peserta">
            <div className="card-cream overflow-x-auto">
                <table className="table-clean">
                    <thead><tr><th>Nama</th><th>Email</th><th>Jurnal</th><th>Asesmen</th><th>Kajian</th><th>Bergabung</th></tr></thead>
                    <tbody>
                        {items.data.length ? items.data.map((u) => (
                            <tr key={u.id}>
                                <td><Link className="underline decoration-gold" href={`/admin/peserta/${u.id}`}>{u.name}</Link></td>
                                <td>{u.email}</td>
                                <td>{u.journals_count}</td>
                                <td>{u.assessment_results_count}</td>
                                <td>{u.attended_sessions_count}</td>
                                <td>{dateShort(u.created_at)}</td>
                            </tr>
                        )) : <tr><td colSpan="6" className="text-umber">Belum ada peserta.</td></tr>}
                    </tbody>
                </table>
                <div className="mt-4"><Pagination links={items.links} /></div>
            </div>
        </PanelLayout>
    );
}
