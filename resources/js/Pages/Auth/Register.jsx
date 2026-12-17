import { Head, Link, useForm} from '@inertiajs/react';
import EcoTalkLogo from '@/Components/EcoTalkLogo';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#F4EFEA] via-[#EDF2EB] to-[#C8DEC6] p-4 font-sans">
            <Head title="Sign Up - EcoTalk" />

            <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-lg border border-gray-100 px-10 py-10">
                {/* Logo & Heading */}
                <div className="flex flex-col items-center mb-7">
                    <EcoTalkLogo className="w-28 h-24 mb-2" />
                    <h1 className="text-[28px] font-extrabold text-gray-900 tracking-tight">
                        Welcome!
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-4">

                    {/* Username */}
                    <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-gray-700 mb-1.5">
                            Username
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Enter your username"
                            className="w-full rounded-lg border border-gray-300 bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#3BA55D] focus:bg-white focus:ring-2 focus:ring-[#3BA55D]/20 transition"
                            required
                            autoFocus
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-1.5">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Enter your email"
                            className="w-full rounded-lg border border-gray-300 bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#3BA55D] focus:bg-white focus:ring-2 focus:ring-[#3BA55D]/20 transition"
                            required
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

                    {/* Remember me */}
                    <div className="pt-1">
                        <label className="inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="rounded border-gray-300 text-[#3BA55D] focus:ring-[#3BA55D]"
                            />
                            <span className="ml-2 text-xs text-gray-500">Remember me for 30 days</span>
                        </label>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 px-4 bg-[#3BA55D] hover:bg-[#318E4F] text-white font-bold text-sm rounded-lg shadow-sm transition disabled:opacity-50"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Footer Link */}
                <p className="mt-5 text-center text-xs text-gray-500">
                    Already have an account?{' '}
                    <Link href={route('login')} className="text-[#2E85B8] font-semibold underline hover:text-[#1F638B]">
                        Sign in!
                    </Link>
                </p>
                
            </div>
        </div>
    );
}