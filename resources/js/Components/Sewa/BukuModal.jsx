import { useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import Cover from './Cover';
import { rupiah } from '../../lib/sewa';

export default function BukuModal({ book, onClose }) {
    const { auth } = usePage().props;

    useEffect(() => {
        if (!book) return;
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const sebelumnya = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = sebelumnya;
        };
    }, [book]);

    if (!book) return null;
    const habis = book.stock < 1;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={book.title}
        >
            <div
                className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-gold/60 bg-espresso text-cream shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:grid-cols-[260px_1fr]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup"
                    className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-ink/80 text-cream transition hover:bg-gold hover:text-espresso"
                >
                    ✕
                </button>
                <Cover book={book} className="aspect-[3/4] w-full sm:h-full sm:aspect-auto" />
                <div className="p-6 sm:p-8">
                    {book.category && <p className="text-xs uppercase tracking-[0.2em] text-gold">{book.category}</p>}
                    <h3 className="mt-1 font-display text-3xl">{book.title}</h3>
                    <p className="text-cream/60">{book.author}</p>
                    <div className="rule-gold my-4" />
                    {book.description && <p className="leading-7 text-cream/85">{book.description}</p>}
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
                        <span className="text-gold">{rupiah(book.price_per_week)} / minggu</span>
                        <span className={habis ? 'text-red-300' : 'text-cream/70'}>{habis ? 'Stok habis' : `Stok ${book.stock}`}</span>
                    </div>
                    <div className="mt-6">
                        {auth?.user ? (
                            <Link href={`/peserta/sewa/buku/${book.id}`} className="btn-gold">{habis ? 'Lihat detail' : 'Sewa buku ini'}</Link>
                        ) : (
                            <Link href="/masuk" className="btn-gold">Masuk untuk menyewa</Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
