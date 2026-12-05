import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { DeleteButton, Pagination } from '../../../Components/ui';

export default function Index({ items }) {
    return (
        <PanelLayout title="Self Assessment">
            <div className="mb-5 flex justify-end"><Link href="/admin/asesmen/create" className="btn-gold">Buat asesmen</Link></div>
            <div className="card-cream overflow-x-auto">
                <table className="table-clean">
                    <thead><tr><th>Asesmen</th><th>Pertanyaan</th><th>Hasil masuk</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        {items.data.length ? items.data.map((a) => (
                            <tr key={a.id}>
                                <td className="font-medium">{a.title}</td>
                                <td>{a.questions_count}</td>
                                <td>{a.results_count}</td>
                                <td>{a.is_active ? 'Aktif' : 'Nonaktif'}</td>
                                <td className="whitespace-nowrap text-right">
                                    <Link href={`/admin/asesmen/${a.id}/edit`} className="underline decoration-gold">Kelola</Link>
                                    <span className="ml-3"><DeleteButton url={`/admin/asesmen/${a.id}`} confirm="Hapus asesmen beserta semua hasilnya?" /></span>
                                </td>
                            </tr>
                        )) : <tr><td colSpan="5" className="text-umber">Belum ada asesmen.</td></tr>}
                    </tbody>
                </table>
                <div className="mt-4"><Pagination links={items.links} /></div>
            </div>
        </PanelLayout>
    );
}
