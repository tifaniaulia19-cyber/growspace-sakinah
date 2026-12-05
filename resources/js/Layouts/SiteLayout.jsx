import { Head, Link, usePage } from '@inertiajs/react';

export default function SiteLayout({ title, children }) {
    const { auth } = usePage().props;

    return (
        <div className="min-h-screen">
            <Head title={title} />
            <header className="sticky top-0 z-30 border-b border-gold/20 bg-espresso/95 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
                    <Link href="/" className="font-display text-lg tracking-wide">
                        <span className="italic text-gold">Grow</span>Space
                    </Link>
                    <nav className="flex items-center gap-5 text-xs uppercase tracking-[0.18em] text-cream/80">
                        <Link href="/" className="hidden hover:text-gold sm:inline">Beranda</Link>
                        <a href="/#fitur" className="hidden hover:text-gold sm:inline">Fitur</a>
                        <Link href="/dokumentasi" className="hover:text-gold">Dokumentasi</Link>
                        {auth.user ? (
                            <Link href="/dashboard" className="btn-gold !px-4 !py-2 !text-xs">Dashboard</Link>
                        ) : (
                            <>
                                <Link href="/masuk" className="hover:text-gold">Masuk</Link>
                                <Link href="/daftar" className="btn-gold !px-4 !py-2 !text-xs">Daftar</Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            <footer className="border-t border-gold/20 bg-ink">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        <span className="font-display text-cream"><span className="italic text-gold">Grow</span>Space</span> — ruang tumbuh muslimah.
                    </p>
                    <p>
                        © {new Date().getFullYear()} GrowSpace.{' '}
                        <Link href="/dokumentasi" className="underline decoration-gold/50 hover:text-gold">Dokumentasi</Link>
                    </p>
                </div>
            </footer>
        </div>
    );
}
