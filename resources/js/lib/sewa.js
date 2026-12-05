export const rupiah = (n) => 'Rp' + Number(n || 0).toLocaleString('id-ID');

export const tanggal = (v) => {
    if (!v) return '-';
    const s = String(v);
    const d = new Date(s.length === 10 ? `${s}T00:00:00` : s);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

export const STATUS = {
    pending_payment: ['Menunggu pembayaran', 'bg-gold/20 text-gold'],
    awaiting_verification: ['Menunggu verifikasi', 'bg-sky-400/20 text-sky-200'],
    active: ['Sedang disewa', 'bg-emerald-400/20 text-emerald-200'],
    returned: ['Dikembalikan', 'bg-cream/15 text-cream/80'],
    cancelled: ['Dibatalkan', 'bg-red-400/20 text-red-200'],
};

export const INPUT =
    'w-full rounded-sm border border-gold/30 bg-ink/60 px-3 py-2 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none';

export const PANEL = 'rounded-sm border border-gold/25 bg-espresso/70 p-5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.7)]';

export const isOverdue = (r) => r.status === 'active' && r.due_date && new Date(`${r.due_date}T23:59:59`) < new Date();
