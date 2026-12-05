import { Link, useForm } from '@inertiajs/react';
import PanelLayout from '../../../Layouts/PanelLayout';
import Cover from '../../../Components/Sewa/Cover';
import { INPUT, PANEL } from '../../../lib/sewa';

function Field({ label, error, children }) {
    return (
        <div>
            <label className="text-sm text-cream/80">{label}</label>
            <div className="mt-1">{children}</div>
            {error && <p className="mt-1 text-sm text-red-300">{error}</p>}
        </div>
    );
}

export default function Form({ book }) {
    const editing = !!book;
    const form = useForm({
        title: book?.title ?? '',
        author: book?.author ?? '',
        category: book?.category ?? '',
        description: book?.description ?? '',
        stock: book?.stock ?? 1,
        price_per_week: book?.price_per_week ?? 5000,
        is_active: book?.is_active ?? true,
        cover: null,
        _method: editing ? 'put' : 'post',
    });
    const { data, setData, errors, processing } = form;

    const submit = (e) => {
        e.preventDefault();
        form.transform((d) => {
            const c = { ...d };
            if (!c.cover) delete c.cover;
            return c;
        });
        form.post(editing ? `/admin/buku/${book.id}` : '/admin/buku', { forceFormData: true });
    };

    return (
        <PanelLayout title={editing ? 'Ubah Buku' : 'Tambah Buku'}>
            <Link href="/admin/buku" className="mb-6 inline-block text-sm text-gold hover:underline">← Kembali</Link>
            <form onSubmit={submit} className={`${PANEL} max-w-2xl space-y-5`}>
                <Field label="Judul" error={errors.title}>
                    <input className={INPUT} value={data.title} onChange={(e) => setData('title', e.target.value)} />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Penulis" error={errors.author}>
                        <input className={INPUT} value={data.author} onChange={(e) => setData('author', e.target.value)} />
                    </Field>
                    <Field label="Kategori" error={errors.category}>
                        <input className={INPUT} value={data.category} onChange={(e) => setData('category', e.target.value)} />
                    </Field>
                </div>
                <Field label="Deskripsi" error={errors.description}>
                    <textarea rows={4} className={INPUT} value={data.description} onChange={(e) => setData('description', e.target.value)} />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Stok" error={errors.stock}>
                        <input type="number" min="0" className={INPUT} value={data.stock} onChange={(e) => setData('stock', e.target.value)} />
                    </Field>
                    <Field label="Harga sewa per minggu (Rp, isi 0 untuk gratis)" error={errors.price_per_week}>
                        <input type="number" min="0" className={INPUT} value={data.price_per_week} onChange={(e) => setData('price_per_week', e.target.value)} />
                    </Field>
                </div>
                <Field label="Sampul (JPG, PNG, WEBP, maks 2 MB)" error={errors.cover}>
                    {editing && book.cover_url && <Cover book={book} className="mb-3 size-24 rounded-sm" />}
                    <input type="file" accept=".jpg,.jpeg,.png,.webp" className={INPUT} onChange={(e) => setData('cover', e.target.files[0])} />
                </Field>
                <label className="flex items-center gap-3 text-sm">
                    <input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} />
                    Tampilkan di katalog peserta
                </label>
                <button className="btn-gold disabled:opacity-50" disabled={processing}>{editing ? 'Simpan perubahan' : 'Tambah buku'}</button>
            </form>
        </PanelLayout>
    );
}
