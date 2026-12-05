import { Link, router } from '@inertiajs/react';

export function FieldWrap({ label, id, error, children }) {
    return (
        <div>
            <label className="label" htmlFor={id}>{label}</label>
            {children}
            {error && <p className="field-error">{error}</p>}
        </div>
    );
}

export function Pagination({ links }) {
    if (!links || links.length <= 3) return null;
    return (
        <nav className="flex flex-wrap gap-1 text-sm" aria-label="Halaman">
            {links.map((l, i) =>
                l.url ? (
                    <Link
                        key={i}
                        href={l.url}
                        preserveScroll
                        className={`rounded-sm px-3 py-1.5 ${l.active ? 'bg-espresso text-cream' : 'hover:bg-cream-dark'}`}
                        dangerouslySetInnerHTML={{ __html: l.label }}
                    />
                ) : (
                    <span key={i} className="px-3 py-1.5 opacity-40" dangerouslySetInnerHTML={{ __html: l.label }} />
                ),
            )}
        </nav>
    );
}

export function DeleteButton({ url, confirm: message = 'Hapus data ini?', children = 'Hapus', className = 'text-red-800 underline' }) {
    return (
        <button
            type="button"
            className={className}
            onClick={() => {
                if (window.confirm(message)) router.delete(url, { preserveScroll: true });
            }}
        >
            {children}
        </button>
    );
}

export function Check({ children, ...props }) {
    return (
        <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="check" {...props} />
            {children}
        </label>
    );
}

export const Cancel = ({ href }) => (
    <Link href={href} className="btn border border-tan/50 text-espresso hover:bg-cream-dark">Batal</Link>
);
