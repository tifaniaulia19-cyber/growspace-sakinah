export default function Cover({ book, className = '' }) {
    if (book?.cover_url) {
        return <img src={book.cover_url} alt={book.title} className={`object-cover ${className}`} />;
    }
    return (
        <div className={`grid place-items-center bg-gradient-to-br from-umber to-ink text-5xl ${className}`} aria-hidden="true">
            📚
        </div>
    );
}
