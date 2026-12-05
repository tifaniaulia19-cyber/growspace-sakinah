import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { DeleteButton, Pagination } from '../../../Components/ui';

export default function Index({ items }) {
    return (
        <PanelLayout title="Pustaka Sakinah">
            <div className="mb-5 flex justify-end"><Link href="/admin/pustaka/create" className="btn-gold">Tambah materi</Link></div>
            <div className="card-cream overflow-x-auto">
                <table className="table-clean">
                    <thead><tr><th>Materi</th><th>Kategori</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        {items.data.length ? items.data.map((p) => (
                            <tr key={p.id}>
                                <td><p className="font-medium">{p.title}</p><p className="text-umber">{p.author || 'Tanpa penulis'}</p></td>
                                <td>{p.category}</td>
                                <td>{p.is_published ? 'Terbit' : 'Draf'}</td>
                                <td className="whitespace-nowrap text-right">
                                    <Link href={`/admin/pustaka/${p.id}/edit`} className="underline decoration-gold">Ubah</Link>
                                    <span className="ml-3"><DeleteButton url={`/admin/pustaka/${p.id}`} confirm="Hapus materi ini?" /></span>
                                </td>
                            </tr>
                        )) : <tr><td colSpan="4" className="text-umber">Belum ada materi.</td></tr>}
                    </tbody>
                </table>
                <div className="mt-4"><Pagination links={items.links} /></div>
            </div>
        </PanelLayout>
    );
}
