import { Link, usePage } from '@inertiajs/react';
import EcoTalkLogo from '@/Components/EcoTalkLogo';

export default function Navbar({ canLogin = true, canRegister = true }) {
    const { props, url } = usePage();
    const user = props.auth?.user;

    const isHome = url === '/';
    const isLessons = url.startsWith('/lesson');

    return(
        <header className="w-full bg-[#FDFBF7] border-b border-gray-200/60">
            <nav className="flex justify-between items-center py-3 px-6 max-w-7xl mx-auto">
                {/* Brand Logo */}
                <Link href="/">
                    <EcoTalkLogo className="w-16 h-12" />
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center space-x-6 text-base">
                    <Link
                        href="/"
                        className={`font-bold transition-colors ${
                            isHome ? 'text-green-700' : 'text-gray-600 hover:text-green-700'
                        }`}
                    >
                        Home
                    </Link>

                    <Link
                        href="/lessons"
                        className={`font-bold transition-colors ${
                            isLessons ? 'text-green-700' : 'text-gray-600 hover:text-green-700'
                        }`}
                    >
                        Lessons
                    </Link>

                    {/* Conditional Authentication Links */}
                    <div className="ml-6 border-l-2 border-gray-200 pl-6 flex items-center space-x-4">
                        {user ? (
                            <Link
                                href={route('dashboard')}
                                className="font-bold text-green-700 hover:underline"
                            >
                                Dashboard ({user.name})
                            </Link>
                        ) : (
                            <>
                                {canLogin && (
                                    <Link
                                        href={route('login')}
                                        className="font-bold text-gray-600 hover:text-green-700 transition-colors"
                                    >
                                        Log in
                                    </Link>
                                )}
                                {canRegister && (
                                    <Link
                                        href={route('register')}
                                        className="px-4 py-2 bg-green-700 text-white rounded-full font-bold hover:bg-green-800 transition-colors"
                                    >
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}