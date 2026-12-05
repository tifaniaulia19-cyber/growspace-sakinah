import { Head, Link, router, usePage } from '@inertiajs/react';

const ADMIN_NAV = [
    ['Ringkasan', '/admin/dashboard'],
    ['Peserta', '/admin/peserta'],
    ['Kajian Muslimah', '/admin/kajian'],
    ['Pustaka Sakinah', '/admin/pustaka'],
    ['Self Assessment', '/admin/asesmen'],
];
const PESERTA_NAV = [
    ['Ringkasan', '/peserta/dashboard'],
    ['Jurnal', '/peserta/jurnal'],
    ['Self Assessment', '/peserta/asesmen'],
    ['Pustaka Sakinah', '/peserta/pustaka'],
    ['Kajian Muslimah', '/peserta/kajian'],
];

export default function PanelLayout({ title, children }) {
    const page = usePage();
    const { auth, flash } = page.props;
    const url = page.url;
    const isAdmin = auth.user?.role === 'admin';
    const nav = isAdmin ? ADMIN_NAV : PESERTA_NAV;

    return (
        <div className="min-h-screen md:flex">
            <Head title={title} />
            <aside className="border-b border-gold/20 bg-espresso md:min-h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
                <div className="flex items-center justify-between px-5 py-4 md:block">
                    <Link href="/" className="font-display text-xl tracking-wide">
                        <span className="italic text-gold">Grow</span>Space
                    </Link>
                    <p className="text-xs text-cream/60 md:mt-1">{isAdmin ? 'Panel Admin' : 'Ruang Peserta'}</p>
                </div>
                <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:pb-0">
                    {nav.map(([label, href]) => {
                        const active = url.startsWith(href);
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`whitespace-nowrap rounded-sm px-3 py-2 text-sm md:block ${active ? 'bg-gold font-medium text-espresso' : 'text-cream/80 hover:bg-gold/10'}`}
                            >
                                {label}
                            </Link>
                        );
                    })}
                    <Link href="/dokumentasi" className="whitespace-nowrap rounded-sm px-3 py-2 text-sm text-cream/80 hover:bg-gold/10 md:block">Dokumentasi</Link>
                </nav>
            </aside>

            <div
                className="min-w-0 flex-1 bg-cover bg-center bg-fixed"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(13,10,8,.85), rgba(13,10,8,.92)), url('/images/dash.jpg.jpg')",
                }}
            >
                <header className="flex items-center justify-between border-b border-gold/20 px-5 py-4 md:px-8">
                    <h1 className="font-display text-2xl">{title}</h1>
                    <div className="flex items-center gap-4 text-sm">
                        <span className="hidden text-cream/70 sm:inline">{auth.user?.name}</span>
                        <button className="btn-ghost !px-4 !py-1.5 !text-xs" onClick={() => router.post('/keluar')}>Keluar</button>
                    </div>
                </header>
                <main className="px-5 py-8 md:px-8">
                    {flash?.status && (
                        <div className="mb-6 rounded-sm border border-gold/50 bg-gold/15 px-4 py-3 text-sm text-cream" role="status">
                            {flash.status}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}