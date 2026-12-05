import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';

export default function Show({ item }) {
    return (
        <PanelLayout title={item.title}>
            <Link href="/peserta/pustaka" className="mb-4 inline-block text-sm text-cream/70 hover:text-gold">← Kembali ke pustaka</Link>

            <article className="card-cream prose-sakinah max-w-3xl">
                <p className="text-sm text-gold-dark">{item.category}{item.author ? ` · ${item.author}` : ''}</p>
                <h2 className="mb-4 mt-1 font-display text-3xl">{item.title}</h2>
                <p className="italic text-umber">{item.summary}</p>
                <div className="rule-gold my-5" />
                <div className="whitespace-pre-line leading-7">{item.content || 'Isi materi belum ditambahkan.'}</div>
                {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-dark mt-6">Buka sumber asli</a>
                )}
            </article>
        </PanelLayout>
    );
}
