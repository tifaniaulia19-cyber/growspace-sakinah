const L = 'id-ID';
const toDate = (v) => (v ? new Date(v) : null);
const clock = (v) => toDate(v).toLocaleTimeString(L, { hour: '2-digit', minute: '2-digit', hour12: false });

export const dateShort = (v) =>
    v ? toDate(v).toLocaleDateString(L, { day: '2-digit', month: 'short', year: 'numeric' }) : '';
export const dateLong = (v) =>
    v ? toDate(v).toLocaleDateString(L, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
export const dateDay = (v) =>
    v ? toDate(v).toLocaleDateString(L, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
export const dateTime = (v) => (v ? `${dateShort(v)}, ${clock(v)}` : '');
export const dayTime = (v) => (v ? `${dateDay(v)} · ${clock(v)}` : '');
export const todayISO = () => new Date().toLocaleDateString('en-CA');
export const limit = (s, n) => (s && s.length > n ? s.slice(0, n).trimEnd() + '…' : s || '');
