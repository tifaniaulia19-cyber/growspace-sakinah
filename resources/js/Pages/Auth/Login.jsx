import { Head, Link, useForm } from '@inertiajs/react';

const FIELD =
    'mt-1.5 w-full rounded-lg border border-tan/60 bg-white px-4 py-3 text-espresso outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/masuk', { onFinish: () => reset('password') });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-ink via-espresso to-ink">
            <Head title="Masuk" />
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
                        Ruang bertumbuh bagi muslimah untuk mengenal diri, merefleksikan perjalanan, dan terus menjadi lebih baik.
                    </p>
                </div>

                {/* Card login */}
                <div className="w-full max-w-md rounded-2xl bg-cream p-8 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] sm:p-10">
                    <p className="text-sm text-umber">Selamat datang kembali</p>
                    <h2 className="mt-1 font-display text-3xl text-espresso">Masuk</h2>

                    <form onSubmit={submit} className="mt-8 space-y-5">
                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-espresso">Email</label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                autoFocus
                                className={FIELD}
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            {errors.email && <p className="mt-1.5 text-sm text-red-700">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" className="text-sm font-medium text-espresso">Password</label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                className={FIELD}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            {errors.password && <p className="mt-1.5 text-sm text-red-700">{errors.password}</p>}
                        </div>

                        <label className="flex items-center gap-2 text-sm text-umber">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="size-4 accent-espresso"
                            />
                            Ingat saya
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-espresso py-3 font-medium text-cream shadow-lg shadow-espresso/30 transition hover:-translate-y-0.5 hover:bg-umber disabled:opacity-60"
                        >
                            {processing ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-umber">
                        Belum punya akun?{' '}
                        <Link href="/daftar" className="font-medium text-espresso underline underline-offset-4 hover:text-gold">Daftar</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}