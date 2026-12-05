import { Link } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { dateTime } from '../../../lib/format';

export default function Hasil({ result, options }) {
    const questions = result.assessment?.questions ?? [];

    return (
        <PanelLayout title="Hasil Asesmen">
            <div className="card-cream max-w-2xl">
                <p className="text-sm text-umber">{result.assessment?.title ?? 'Asesmen'} · {dateTime(result.created_at)}</p>
                <p className="mt-3 font-display text-6xl">{result.percent}%</p>
                <p className="font-display text-2xl italic text-gold-dark">{result.category}</p>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-cream-dark" role="progressbar" aria-valuenow={result.percent} aria-valuemin="0" aria-valuemax="100">
                    <div className="h-full bg-gold-dark" style={{ width: `${result.percent}%` }} />
                </div>
                <p className="mt-1 text-sm text-umber">Skor {result.score} dari {result.max_score}</p>

                <p className="mt-6 leading-7">{result.advice}</p>

                <h2 className="mb-3 mt-8 font-display text-xl">Jawabanmu</h2>
                <ul className="divide-y divide-tan/30 text-sm">
                    {questions.map((q) => {
                        const val = result.answers?.[q.id];
                        return (
                            <li key={q.id} className="flex justify-between gap-4 py-2">
                                <span>{q.question}</span>
                                <span className="shrink-0 font-medium">{val ? options[val] : '—'}</span>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/peserta/jurnal/create" className="btn-dark">Catat refleksi di jurnal</Link>
                    <Link href="/peserta/asesmen" className="btn border border-tan/50 hover:bg-cream-dark">Kembali</Link>
                </div>
            </div>
        </PanelLayout>
    );
}
