import { Link, usePage } from '@inertiajs/react';
import PanelLayout from '../../Layouts/PanelLayout';
import { dateLong, dateShort, dateTime } from '../../lib/format';

export default function Dashboard({ journalCount, lastJournal, lastResult, upcoming }) {
    const { auth } = usePage().props;

    return (
        <PanelLayout title="Ruang Peserta">
            <p className="mb-6 font-display text-2xl italic text-cream/90">Assalamu’alaikum, {auth.user.name}.</p>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="card-cream">
                    <p className="text-sm text-umber">Jurnal</p>
                    <p className="font-display text-4xl">{journalCount}</p>
                    {lastJournal ? (
                        <p className="mt-3 text-sm">
                            Terakhir: <span className="font-medium">{lastJournal.title}</span><br />
                            <span className="text-umber">{dateLong(lastJournal.entry_date)}</span>
                        </p>
                    ) : <p className="mt-3 text-sm text-umber">Belum ada entri.</p>}
                    <Link href="/peserta/jurnal/create" className="btn-dark mt-4">Tulis jurnal</Link>
                </div>

                <div className="card-cream">
                    <p className="text-sm text-umber">Self assessment terakhir</p>
                    {lastResult ? (
                        <>
                            <p className="font-display text-4xl">{lastResult.percent}%</p>
                            <p className="mt-3 text-sm">
                                {lastResult.assessment?.title ?? '—'}<br />
                                <span className="text-umber">{lastResult.category} · {dateShort(lastResult.created_at)}</span>
                            </p>
                            <Link href={`/peserta/asesmen/hasil/${lastResult.id}`} className="btn-dark mt-4">Lihat hasil</Link>
                        </>
                    ) : (
                        <>
                            <p className="mt-2 text-sm text-umber">Kamu belum mengisi asesmen.</p>
                            <Link href="/peserta/asesmen" className="btn-dark mt-4">Mulai asesmen</Link>
                        </>
                    )}
                </div>

                <div className="card-cream">
                    <p className="mb-3 text-sm text-umber">Kajian terdekat</p>
                    {upcoming.length ? upcoming.map((k) => (
                        <div key={k.id} className="mb-3 border-b border-tan/30 pb-3 last:border-0 last:pb-0">
                            <p className="font-medium">{k.title}</p>
                            <p className="text-sm text-umber">{dateTime(k.starts_at)}</p>
                        </div>
                    )) : <p className="text-sm text-umber">Belum ada jadwal.</p>}
                    <Link href="/peserta/kajian" className="btn-dark mt-2">Lihat jadwal</Link>
                </div>
            </div>
        </PanelLayout>
    );
}
