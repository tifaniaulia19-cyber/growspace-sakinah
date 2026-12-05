import { useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { Cancel, Check, FieldWrap } from '../../../Components/ui';

export default function Form({ item, categories }) {
    const { data, setData, post, put, processing, errors } = useForm({
        title: item?.title ?? '',
        author: item?.author ?? '',
        category: item?.category ?? categories[0],
        summary: item?.summary ?? '',
        content: item?.content ?? '',
        url: item?.url ?? '',
        is_published: item?.is_published ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        item ? put(`/admin/pustaka/${item.id}`) : post('/admin/pustaka');
    };

    return (
        <PanelLayout title={item ? 'Ubah Materi' : 'Tambah Materi'}>
            <form onSubmit={submit} className="card-cream max-w-2xl space-y-4">
                <FieldWrap label="Judul" id="title" error={errors.title}>
                    <input className="field" id="title" value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                </FieldWrap>
                <div className="grid gap-4 sm:grid-cols-2">
                    <FieldWrap label="Penulis" id="author" error={errors.author}>
                        <input className="field" id="author" value={data.author} onChange={(e) => setData('author', e.target.value)} />
                    </FieldWrap>
                    <FieldWrap label="Kategori" id="category" error={errors.category}>
                        <select className="field" id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} required>
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </FieldWrap>
                </div>
                <FieldWrap label="Ringkasan" id="summary" error={errors.summary}>
                    <textarea className="field" id="summary" rows="3" value={data.summary} onChange={(e) => setData('summary', e.target.value)} required />
                </FieldWrap>
                <FieldWrap label="Isi materi" id="content" error={errors.content}>
                    <textarea className="field" id="content" rows="8" value={data.content} onChange={(e) => setData('content', e.target.value)} />
                </FieldWrap>
                <FieldWrap label="Tautan sumber (opsional)" id="url" error={errors.url}>
                    <input className="field" id="url" type="url" placeholder="https://" value={data.url} onChange={(e) => setData('url', e.target.value)} />
                </FieldWrap>
                <Check checked={data.is_published} onChange={(e) => setData('is_published', e.target.checked)}>Tampilkan ke peserta</Check>
                <div className="flex gap-3 pt-2">
                    <button className="btn-dark" disabled={processing}>Simpan</button>
                    <Cancel href="/admin/pustaka" />
                </div>
            </form>
        </PanelLayout>
    );
}
