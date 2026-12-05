import { useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { Cancel, Check, FieldWrap } from '../../../Components/ui';

export default function Form({ item }) {
    const { data, setData, post, put, processing, errors } = useForm({
        title: item?.title ?? '',
        speaker: item?.speaker ?? '',
        starts_at: item?.starts_at ? item.starts_at.slice(0, 16) : '',
        location: item?.location ?? '',
        description: item?.description ?? '',
        is_online: item?.is_online ?? false,
        is_published: item?.is_published ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        item ? put(`/admin/kajian/${item.id}`) : post('/admin/kajian');
    };

    return (
        <PanelLayout title={item ? 'Ubah Kajian' : 'Tambah Kajian'}>
            <form onSubmit={submit} className="card-cream max-w-2xl space-y-4">
                <FieldWrap label="Judul" id="title" error={errors.title}>
                    <input className="field" id="title" value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                </FieldWrap>
                <div className="grid gap-4 sm:grid-cols-2">
                    <FieldWrap label="Pemateri" id="speaker" error={errors.speaker}>
                        <input className="field" id="speaker" value={data.speaker} onChange={(e) => setData('speaker', e.target.value)} required />
                    </FieldWrap>
                    <FieldWrap label="Waktu mulai" id="starts_at" error={errors.starts_at}>
                        <input className="field" id="starts_at" type="datetime-local" value={data.starts_at} onChange={(e) => setData('starts_at', e.target.value)} required />
                    </FieldWrap>
                </div>
                <FieldWrap label="Lokasi atau tautan" id="location" error={errors.location}>
                    <input className="field" id="location" value={data.location} onChange={(e) => setData('location', e.target.value)} />
                </FieldWrap>
                <FieldWrap label="Deskripsi" id="description" error={errors.description}>
                    <textarea className="field" id="description" rows="4" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                </FieldWrap>
                <div className="flex flex-wrap gap-6">
                    <Check checked={data.is_online} onChange={(e) => setData('is_online', e.target.checked)}>Kajian online</Check>
                    <Check checked={data.is_published} onChange={(e) => setData('is_published', e.target.checked)}>Tampilkan ke peserta</Check>
                </div>
                <div className="flex gap-3 pt-2">
                    <button className="btn-dark" disabled={processing}>Simpan</button>
                    <Cancel href="/admin/kajian" />
                </div>
            </form>
        </PanelLayout>
    );
}
