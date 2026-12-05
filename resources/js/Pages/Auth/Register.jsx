import { Head, Link, useForm } from '@inertiajs/react';

const FIELD =
    'mt-1.5 w-full rounded-lg border border-tan/60 bg-white px-4 py-3 text-espresso outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20';

function Field({ id, label, error, children }) {
    return (
        <div>
            <label htmlFor={id} className="text-sm font-medium text-espresso">{label}</label>
            {children}
            {error && <p className="mt-1.5 text-sm text-red-700">{error}</p>}
        </div>
    );
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/daftar', { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-ink via-espresso to-ink">
            <Head title="Daftar" />
            <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-10 px-5 py-12 lg:flex-row lg:gap-20">
                {/* Branding */}
                <div className="text-center lg:flex-1 lg:text-left">
                    <Link href="/" className="inline-block">
                        <h1 className="font-aesthetic text-6xl leading-none text-cream sm:text-7xl lg:text-8xl">
                            Grow<span className="text-gold">Space</span>
                        </h1>
                    </Link>
                    <div className="mx-auto my-6 h-px w-24 bg-gold/60 lg:mx-0" />
                    <p className="mx-auto max-w-sm leading-7 text-cream/70 lg:mx-0">
                        Bergabunglah dan mulai perjalanan bertumbuhmu bersama komunitas Sakinah Jambi.
                    </p>
                </div>

                {/* Card daftar */}
                <div className="w-full max-w-md rounded-2xl bg-cream p-8 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] sm:p-10">
                    <p className="text-sm text-umber">Mulai perjalananmu</p>
                    <h2 className="mt-1 font-display text-3xl text-espresso">Daftar</h2>

                    <form onSubmit={submit} className="mt-8 space-y-5">
                        <Field id="name" label="Nama lengkap" error={errors.name}>
                            <input
                                id="name"
                                type="text"
                                autoComplete="name"
                                autoFocus
                                className={FIELD}
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                        </Field>

                        <Field id="email" label="Email" error={errors.email}>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                className={FIELD}
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                        </Field>

                        <Field id="password" label="Password" error={errors.password}>
                            <input
                                id="password"
                                type="password"
                                autoComplete="new-password"
                                className={FIELD}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                            />
                        </Field>

                        <Field id="password_confirmation" label="Ulangi password" error={errors.password_confirmation}>
                            <input
                                id="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                                className={FIELD}
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                            />
                        </Field>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-espresso py-3 font-medium text-cream shadow-lg shadow-espresso/30 transition hover:-translate-y-0.5 hover:bg-umber disabled:opacity-60"
                        >
                            {processing ? 'Memproses...' : 'Buat akun'}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-umber">
                        Sudah punya akun?{' '}
                        <Link href="/masuk" className="font-medium text-espresso underline underline-offset-4 hover:text-gold">Masuk</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}