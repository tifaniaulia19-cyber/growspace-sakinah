import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { DeleteButton, Pagination } from '../../../Components/ui';
import { dateTime } from '../../../lib/format';

export default function Index({ items }) {
    return (
        <PanelLayout title="Kajian Muslimah">
            <div className="mb-5 flex justify-end"><Link href="/admin/kajian/create" className="btn-gold">Tambah kajian</Link></div>
            <div className="card-cream overflow-x-auto">
                <table className="table-clean">
                    <thead><tr><th>Kajian</th><th>Waktu</th><th>Pendaftar</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        {items.data.length ? items.data.map((k) => (
                            <tr key={k.id}>
                                <td><p className="font-medium">{k.title}</p><p className="text-umber">{k.speaker} · {k.is_online ? 'Online' : 'Tatap muka'}</p></td>
                                <td>{dateTime(k.starts_at)}</td>
                                <td>{k.attendees_count}</td>
                                <td>{k.is_published ? 'Terbit' : 'Draf'}</td>
                                <td className="whitespace-nowrap text-right">
                                    <Link href={`/admin/kajian/${k.id}/edit`} className="underline decoration-gold">Ubah</Link>
                                    <span className="ml-3"><DeleteButton url={`/admin/kajian/${k.id}`} confirm="Hapus kajian ini?" /></span>
                                </td>
                            </tr>
                        )) : <tr><td colSpan="5" className="text-umber">Belum ada kajian.</td></tr>}
                    </tbody>
                </table>
                <div className="mt-4"><Pagination links={items.links} /></div>
            </div>
        </PanelLayout>
    );
}
