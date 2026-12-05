import { Link, useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';

export default function Show({ assessment, options }) {
    const { data, setData, post, processing, errors } = useForm({ answers: {} });

    const choose = (id, value) => setData('answers', { ...data.answers, [id]: value });

    const submit = (e) => {
        e.preventDefault();
        post(`/peserta/asesmen/${assessment.id}`);
    };

    const hasError = Object.keys(errors).length > 0;

    return (
        <PanelLayout title={assessment.title}>
            <form onSubmit={submit} className="max-w-2xl space-y-4">
                {hasError && (
                    <div className="rounded-sm border border-red-400/60 bg-red-900/30 px-4 py-3 text-sm" role="alert">
                        Masih ada pertanyaan yang belum dijawab. Pertanyaan yang terlewat ditandai.
                    </div>
                )}

                <p className="text-sm text-cream/70">Pilih seberapa sering pernyataan berikut menggambarkan dirimu belakangan ini.</p>

                {assessment.questions.map((q, i) => (
                    <fieldset key={q.id} className={`card-cream ${errors[`answers.${q.id}`] ? 'ring-2 ring-red-600' : ''}`}>
                        <legend className="sr-only">Pertanyaan {i + 1}</legend>
                        <p className="mb-3">{i + 1}. {q.question}</p>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {Object.entries(options).map(([value, label]) => (
                                <label key={value} className="flex cursor-pointer items-center gap-2 rounded-sm border border-tan/50 px-3 py-2 text-sm has-[:checked]:border-gold-dark has-[:checked]:bg-gold/25">
                                    <input
                                        type="radio"
                                        className="accent-gold-dark"
                                        name={`answers-${q.id}`}
                                        value={value}
                                        checked={data.answers[q.id] === Number(value)}
                                        onChange={() => choose(q.id, Number(value))}
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                ))}

                <div className="flex gap-3">
                    <button className="btn-gold" disabled={processing}>Lihat hasil</button>
                    <Link href="/peserta/asesmen" className="btn-ghost">Batal</Link>
                </div>
            </form>
        </PanelLayout>
    );
}
