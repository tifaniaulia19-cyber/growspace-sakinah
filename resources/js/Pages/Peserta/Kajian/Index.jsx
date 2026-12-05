import { router } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import { dateLong, dayTime } from '../../../lib/format';

export default function Index({ upcoming, past, joined }) {
    const toggle = (id) => router.post(`/peserta/kajian/${id}/hadir`, {}, { preserveScroll: true });

    return (
        <PanelLayout title="Kajian Muslimah">
            <h2 className="mb-4 font-display text-2xl">Akan datang</h2>
            <div className="grid gap-4 md:grid-cols-2">
                {upcoming.length ? upcoming.map((k) => {
                    const isJoined = joined.includes(k.id);
                    return (
                        <div key={k.id} className="card-cream">
                            <p className="text-sm text-gold-dark">{dayTime(k.starts_at)}</p>
                            <h3 className="mt-1 font-display text-xl">{k.title}</h3>
                            <p className="text-sm text-umber">{k.speaker} · {k.is_online ? 'Online' : 'Tatap muka'}</p>
                            {k.location && <p className="mt-2 text-sm">{k.location}</p>}
                            {k.description && <p className="mt-2 text-sm leading-6 text-umber">{k.description}</p>}
                            <div className="mt-4">
                                {isJoined
                                    ? <button onClick={() => toggle(k.id)} className="btn border border-tan/60 text-espresso hover:bg-cream-dark">✓ Terdaftar — batalkan</button>
                                    : <button onClick={() => toggle(k.id)} className="btn-dark">Daftar kajian</button>}
                            </div>
                        </div>
                    );
                }) : <div className="card-dark text-cream/80 md:col-span-2">Belum ada kajian terjadwal.</div>}
            </div>

            {past.length > 0 && (
                <>
                    <h2 className="mb-4 mt-10 font-display text-2xl">Sudah berlalu</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        {past.map((k) => (
                            <div key={k.id} className="card-dark">
                                <p className="text-sm text-gold">{dateLong(k.starts_at)}</p>
                                <h3 className="font-display text-lg">{k.title}</h3>
                                <p className="text-sm text-cream/70">{k.speaker}{joined.includes(k.id) ? ' · kamu terdaftar' : ''}</p>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </PanelLayout>
    );
}
