import { useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { Cancel, FieldWrap } from '../../../Components/ui';
import { todayISO } from '../../../lib/format';

export default function Form({ item, moods }) {
    const { data, setData, post, put, processing, errors } = useForm({
        entry_date: item?.entry_date ? item.entry_date.slice(0, 10) : todayISO(),
        mood: item?.mood ?? '',
        title: item?.title ?? '',
        content: item?.content ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        item ? put(`/peserta/jurnal/${item.id}`) : post('/peserta/jurnal');
    };

    return (
        <PanelLayout title={item ? 'Ubah Jurnal' : 'Tulis Jurnal'}>
            <form onSubmit={submit} className="card-cream max-w-2xl space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <FieldWrap label="Tanggal" id="entry_date" error={errors.entry_date}>
                        <input className="field" id="entry_date" type="date" max={todayISO()} value={data.entry_date} onChange={(e) => setData('entry_date', e.target.value)} required />
                    </FieldWrap>
                    <FieldWrap label="Suasana hati" id="mood" error={errors.mood}>
                        <select className="field" id="mood" value={data.mood} onChange={(e) => setData('mood', e.target.value)}>
                            <option value="">Tidak dipilih</option>
                            {Object.entries(moods).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                        </select>
                    </FieldWrap>
                </div>
                <FieldWrap label="Judul" id="title" error={errors.title}>
                    <input className="field" id="title" value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                </FieldWrap>
                <FieldWrap label="Ceritakan harimu" id="content" error={errors.content}>
                    <textarea className="field" id="content" rows="10" required placeholder="Apa yang kamu rasakan, syukuri, atau ingin perbaiki hari ini?" value={data.content} onChange={(e) => setData('content', e.target.value)} />
                </FieldWrap>
                <div className="flex gap-3 pt-2">
                    <button className="btn-dark" disabled={processing}>Simpan</button>
                    <Cancel href="/peserta/jurnal" />
                </div>
            </form>
        </PanelLayout>
    );
}
