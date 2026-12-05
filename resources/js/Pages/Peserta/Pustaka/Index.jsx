import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { Pagination } from '../../../Components/ui';
import { limit } from '../../../lib/format';

export default function Index({ items, categories, filters }) {
    const [q, setQ] = useState(filters.q ?? '');
    const [kategori, setKategori] = useState(filters.kategori ?? '');

    const search = (e) => {
        e.preventDefault();
        const params = {};
        if (q) params.q = q;
        if (kategori) params.kategori = kategori;
        router.get('/peserta/pustaka', params);
    };

    return (
        <PanelLayout title="Pustaka Sakinah">
            <form onSubmit={search} className="mb-6 flex flex-wrap gap-3">
                <input className="field max-w-xs" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul atau ringkasan" aria-label="Cari" />
                <select className="field max-w-[200px]" value={kategori} onChange={(e) => setKategori(e.target.value)} aria-label="Kategori">
                    <option value="">Semua kategori</option>
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button className="btn-gold">Cari</button>
                {(filters.q || filters.kategori) && <Link href="/peserta/pustaka" className="btn-ghost">Reset</Link>}
            </form>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {items.data.length ? items.data.map((p) => (
                    <Link key={p.id} href={`/peserta/pustaka/${p.id}`} className="card-cream block transition-shadow hover:shadow-lg hover:shadow-gold/20">
                        <p className="text-sm text-gold-dark">{p.category}</p>
                        <h2 className="mt-1 font-display text-xl">{p.title}</h2>
                        <p className="mt-2 text-sm leading-6 text-umber">{limit(p.summary, 120)}</p>
                        <p className="mt-3 text-xs text-umber">{p.author || 'Tanpa penulis'}</p>
                    </Link>
                )) : <div className="card-dark text-cream/80 md:col-span-2 xl:col-span-3">Tidak ada materi yang cocok.</div>}
            </div>

            <div className="mt-6 rounded-md bg-cream p-3 text-espresso"><Pagination links={items.links} /></div>
        </PanelLayout>
    );
}
