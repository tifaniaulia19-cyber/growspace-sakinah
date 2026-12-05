import { useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { Cancel, Check, DeleteButton, FieldWrap } from '../../../Components/ui';

export default function Form({ item, average }) {
    const main = useForm({
        title: item?.title ?? '',
        description: item?.description ?? '',
        is_active: item?.is_active ?? true,
    });
    const q = useForm({ question: '' });

    const submit = (e) => {
        e.preventDefault();
        item ? main.put(`/admin/asesmen/${item.id}`) : main.post('/admin/asesmen');
    };

    const addQuestion = (e) => {
        e.preventDefault();
        q.post(`/admin/asesmen/${item.id}/pertanyaan`, { preserveScroll: true, onSuccess: () => q.reset() });
    };

    return (
        <PanelLayout title={item ? 'Kelola Asesmen' : 'Buat Asesmen'}>
            <div className="grid gap-6 lg:grid-cols-2">
                <form onSubmit={submit} className="card-cream space-y-4">
                    <FieldWrap label="Judul" id="title" error={main.errors.title}>
                        <input className="field" id="title" value={main.data.title} onChange={(e) => main.setData('title', e.target.value)} required />
                    </FieldWrap>
                    <FieldWrap label="Deskripsi" id="description" error={main.errors.description}>
                        <textarea className="field" id="description" rows="4" value={main.data.description} onChange={(e) => main.setData('description', e.target.value)} />
                    </FieldWrap>
                    <Check checked={main.data.is_active} onChange={(e) => main.setData('is_active', e.target.checked)}>Aktif (bisa diisi peserta)</Check>
                    <div className="flex gap-3 pt-2">
                        <button className="btn-dark" disabled={main.processing}>Simpan</button>
                        <Cancel href="/admin/asesmen" />
                    </div>
                </form>

                {item && (
                    <div className="space-y-6">
                        <div className="card-dark grid grid-cols-2 gap-4">
                            <div><p className="font-display text-3xl text-gold">{item.results_count}</p><p className="text-sm text-cream/70">Hasil masuk</p></div>
                            <div><p className="font-display text-3xl text-gold">{item.results_count ? `${average}%` : '—'}</p><p className="text-sm text-cream/70">Rata-rata skor</p></div>
                        </div>

                        <div className="card-cream">
                            <h2 className="mb-1 font-display text-xl">Pertanyaan</h2>
                            <p className="mb-4 text-sm text-umber">Tulis sebagai pernyataan positif, karena skor tinggi dianggap kondisi yang baik. Jawaban berskala 1 sampai 4.</p>

                            <ul className="mb-5 divide-y divide-tan/30">
                                {item.questions.length ? item.questions.map((qq, i) => (
                                    <li key={qq.id} className="flex items-start justify-between gap-4 py-3 text-sm">
                                        <span>{i + 1}. {qq.question}</span>
                                        <DeleteButton url={`/admin/pertanyaan/${qq.id}`} confirm="Hapus pertanyaan ini?" />
                                    </li>
                                )) : <li className="py-3 text-sm text-umber">Belum ada pertanyaan.</li>}
                            </ul>

                            <form onSubmit={addQuestion} className="space-y-3">
                                <FieldWrap label="Pertanyaan baru" id="question" error={q.errors.question}>
                                    <textarea className="field" id="question" rows="2" value={q.data.question} onChange={(e) => q.setData('question', e.target.value)} required />
                                </FieldWrap>
                                <button className="btn-dark" disabled={q.processing}>Tambah pertanyaan</button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </PanelLayout>
    );
}
