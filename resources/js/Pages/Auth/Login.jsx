import {Head, Link, useForm} from '@inertiajs/react';
import EcoTalkLogo from '@/Components/EcoTalkLogo';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return(
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#F4EFEA] via-[#EDF2EB] to-[#C8DEC6] p-4 font-sans">
           <Head title="Login - EcoTalk" />

           <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-lg border border-gray-100 px-10 py-11">
                {/* Logo & Heading */}
                <div className="flex flex-col items-center mb-8">
                    <EcoTalkLogo className="w-28 h-24 mb-2" />
                    <h1 className="text-[28px] font-extrabold text-gray-900 tracking-tight">
                        Welcome!
                    </h1>
                </div>

                {status && (
                    <div className="mb-4 text-xs font-medium text-green-700 bg-green-50 p-3 rounded-lg">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    {/* Username / Email */}
                    <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-1.5">
                            Username / Email
                        </label>
                        <input
                            id="email"
                            type="text"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Enter your username or email"
                            className="w-full rounded-lg border border-gray-300 bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#3BA55D] focus:bg-white focus:ring-2 focus:ring-[#3BA55D]/20 transition"
                            required
                            autoFocus
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-xs font-semibold text-gray-700 mb-1.5">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Enter your password"
                            className="w-full rounded-lg border border-gray-300 bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#3BA55D] focus:bg-white focus:ring-2 focus:ring-[#3BA55D]/20 transition"
                            required
                        />
                        {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                    </div>

                    {/* Remember me & Forgot Password */}
                    <div className="flex items-center justify-between pt-1">
                        <label className="inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="rounded border-gray-300 text-[#3BA55D] focus:ring-[#3BA55D]"
                            />
                            <span className="ml-2 text-xs text-gray-500">Remember me for 30 days</span>
                        </label>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs font-semibold text-[#2E85B8] underline hover:text-[#1F638B]"
                            >
                                Forgot Password
                            </Link>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 px-4 bg-[#3BA55D] hover:bg-[#318E4F] text-white font-bold text-sm rounded-lg shadow-sm transition disabled:opacity-50"
                    >
                        Login
                    </button>
                </form>

                {/* Footer Link */}
                <p className="mt-5 text-center text-xs text-gray-500">
                    Don&apos;t have an account?{' '}
                    <Link href={route('register')} className="text-[#2E85B8] font-semibold underline hover:text-[#1F638B]">
                        Sign up!
                    </Link>
                </p>
           </div>
        </div>
    );
}