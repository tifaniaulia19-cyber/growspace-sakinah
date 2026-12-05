import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { DeleteButton, Pagination } from '../../../Components/ui';
import { dateDay } from '../../../lib/format';

export default function Index({ items }) {
    return (
        <PanelLayout title="Jurnal">
            <div className="mb-5 flex items-center justify-between">
                <p className="text-sm text-cream/70">Catatan ini hanya bisa dibaca olehmu.</p>
                <Link href="/peserta/jurnal/create" className="btn-gold">Tulis jurnal</Link>
            </div>

            <div className="space-y-4">
                {items.data.length ? items.data.map((j) => (
                    <article key={j.id} className="card-cream">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="font-display text-xl">{j.title}</h2>
                                <p className="text-sm text-umber">{dateDay(j.entry_date)}{j.mood_label ? ` · ${j.mood_label}` : ''}</p>
                            </div>
                            <div className="flex gap-3 text-sm">
                                <Link href={`/peserta/jurnal/${j.id}/edit`} className="underline decoration-gold">Ubah</Link>
                                <DeleteButton url={`/peserta/jurnal/${j.id}`} confirm="Hapus entri ini?" />
                            </div>
                        </div>
                        <p className="mt-3 whitespace-pre-line leading-7">{j.content}</p>
                    </article>
                )) : (
                    <div className="card-dark text-center">
                        <p className="mb-4 text-cream/80">Belum ada jurnal. Mulai dengan satu kalimat tentang harimu.</p>
                        <Link href="/peserta/jurnal/create" className="btn-gold">Tulis jurnal pertama</Link>
                    </div>
                )}
            </div>

            <div className="mt-6 rounded-md bg-cream p-3 text-espresso"><Pagination links={items.links} /></div>
        </PanelLayout>
    );
}
