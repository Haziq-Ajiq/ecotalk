import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import EcoTalkLogo from '@/Components/EcoTalkLogo';

export default function Dashboard({ auth, stats, lessons, resumeSlug }) {
    const [searchQuery, setSearchQuery] = useState('');

    // Format today's date (e.g., "Monday, Nov 23")
    const formattedDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
    });

    // Estimate practice time (~2 mins per attempt)
    const totalMinutes = stats.totalAttempts * 2;
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const formattedTime = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    const todayMinutes = stats.solvedToday * 2;

    // Live search filter for the Tenses Progress Overview
    const filteredLessons = lessons.filter((lesson) =>
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const nextLesson = lessons.find((l) => l.percentage < 100) || lessons[0];

    const renderTenseIcon = (slug) => {
        if (slug === 'past') {
            return (
                <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        }
        if (slug === 'present') {
            return (
                <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            );
        }
        return (
            <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
            </svg>
        );
    };

    return (
        <div className="min-h-screen flex bg-[#FAFAFA] font-sans text-gray-900">
            <Head title="Dashboard - EcoTalk" />
            <aside className="w-64 bg-[#DCE7D7] flex flex-col justify-between shrink-0 sticky top-0 h-screen overflow-y-auto">
                <div>
                    {/* Brand Logo */}
                    <div className="flex justify-center py-6">
                        <Link href="/">
                            <EcoTalkLogo className="w-28 h-24" />
                        </Link>
                    </div>
                    {/* Sidebar Navigation */}
                    <nav className="mt-2 space-y-1">
                        <Link href={route('dashboard')} className="flex items-center gap-3 px-6 py-3.5 bg-[#5A7B64] text-white font-semibold text-sm">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                            Dashboard
                        </Link>

                        <Link href="/lesson/past" className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition">
                            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Past Tense
                        </Link>

                        <Link href="/lesson/present" className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition">
                            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Present Tense
                        </Link>

                        <Link href="/lesson/future" className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition">
                            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <circle cx="12" cy="12" r="9" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                            </svg>
                            Future Tense
                        </Link>

                        <Link href={route('profile.edit')} className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition">
                            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            My Profile
                        </Link>

                        <Link href={route('profile.edit')} className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition">
                            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Settings
                        </Link>
                        
                        {auth?.user?.is_admin && (
                        <Link
                            href={route('admin.dashboard')}
                            className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition"
                        >
                            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Admin Console
                        </Link>
                        )}
                    </nav>
                </div>
                {/* Log Out Button */}
                <div className="p-6">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="w-full py-2 px-4 rounded-lg border border-[#5A7B64] text-[#3F5B48] hover:bg-[#5A7B64] hover:text-white text-xs font-bold transition"
                    >
                        Log Out
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
             <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
                {/* Search Lessons */}
                    <div className="relative w-80">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search lessons"
                            className="w-full pl-9 pr-4 py-2 text-sm bg-[#F8F9FA] border border-gray-300 rounded-lg focus:outline-none focus:border-[#3BA55D]"
                        />
                    </div>

                    {/* Date & User Greeting */}
                    <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600 font-medium">{formattedDate}</span>
                        <span className="h-6 w-px bg-gray-300"></span>
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <span className="font-semibold text-gray-800">
                                Welcome back, {auth.user.name}!
                            </span>
                        </div>
                        <button className="text-gray-700 hover:text-gray-900 ml-1" title="Notifications">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                    </div>
             </header>

             {/* Main Dashboard Body */}
             <main className="p-8 max-w-6xl w-full mx-auto space-y-6">
                <div className="bg-white rounded-2xl border border-gray-200 px-8 py-6 flex items-center justify-between overflow-hidden shadow-sm">
                    <div>
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-1">
                            Grow Your Grammar Today!
                        </h1>
                        <p className="text-sm text-gray-600 mb-4">
                            You&apos;re doing great! Keep nurturing your tenses
                        </p>
                        {nextLesson && (
                            <Link
                                href={`/lesson/${resumeSlug}`}
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3BA55D] hover:underline"
                            >
                                Continue Lesson →
                            </Link>
                        )}
                    </div>
                    {/* Built-in Eco Illustration */}
                        <img
                            src="/images/Dashboard_visual 1.jpeg"
                            alt="Dashboard Illustration"
                            className="hidden md:block h-28 w-auto object-contain rounded-xl"
                        />
                </div>
                {/* 3 Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Questions Solved */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-center gap-5 shadow-sm">
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-gray-900 shrink-0">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-800 mb-1">Questions Solved</p>
                            <p className="text-2xl font-extrabold text-[#3BA55D]">
                                {stats.correctAttempts} <span className="text-gray-400 font-bold">/ {stats.totalQuestions}</span>
                            </p>
                            <p className="text-[11px] text-gray-400 mt-1">+{stats.solvedToday} solved today</p>
                        </div>
                    </div>

                    {/* Accuracy Rate */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-center gap-5 shadow-sm">
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-gray-900 shrink-0">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <circle cx="12" cy="12" r="9" />
                                <circle cx="12" cy="12" r="5" />
                                <circle cx="12" cy="12" r="1" fill="currentColor" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-800 mb-1">Accuracy Rate</p>
                            <p className="text-2xl font-extrabold text-[#3BA55D]">{stats.accuracy}%</p>
                            <span className="inline-block mt-1 px-2 py-0.5 bg-[#D5E8C8] text-[#2B6E3F] text-[10px] font-bold rounded">
                                {stats.accuracy >= 70 ? 'Healthy Growth!' : 'Keep Growing!'}
                            </span>
                        </div>
                    </div>

                    {/* Time Spent Practicing */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-center gap-5 shadow-sm">
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-gray-900 shrink-0">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-800 mb-1">Time Spent Practicing</p>
                            <p className="text-2xl font-extrabold text-[#3BA55D]">{formattedTime}</p>
                            <p className="text-[11px] text-gray-400 mt-1">+{todayMinutes} mins today</p>
                        </div>
                    </div>
                </div>

                {/* Tenses Progress Overview + Quick Practice */}
                <div>
                    <h2 className="text-base font-extrabold text-gray-900 mb-4">
                        Tenses Progress Overview
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left 2 Columns: Tense Progress Cards */}
                        <div className="lg:col-span-2 space-y-4">
                            {filteredLessons.map((lesson) => (
                                <div key={lesson.id} className="bg-white rounded-2xl border border-gray-200 px-6 py-5 flex items-center justify-between gap-4 shadow-sm">
                                        <div className="flex items-center gap-4 flex-1">
                                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                                                {renderTenseIcon(lesson.slug)}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-sm font-extrabold text-gray-900">
                                                    {lesson.title}
                                                </h3>
                                                <p className="text-xs font-semibold text-[#3BA55D] mt-0.5 mb-2">
                                                    {lesson.percentage}% Mastered,{' '}
                                                    <span className="text-gray-400 font-normal">
                                                        {lesson.mastered_count}/{lesson.total_questions} questions
                                                    </span>
                                                </p>
                                                {/* Progress Bar */}
                                                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div className="h-full bg-[#3BA55D] rounded-full transition-all duration-300" style={{ width: `${lesson.percentage}%` }}/>
                                                </div>
                                            </div>
                                        </div>
                                        <Link href={`/lesson/${lesson.slug}`} className="px-5 py-2.5 bg-[#3BA55D] hover:bg-[#318E4F] text-white text-xs font-bold rounded-lg shrink-0 transition">
                                            Resume Lesson
                                        </Link>
                                    </div>
                            ))}
                        </div>
                        {/* Right Column: Quick Practice Card */}
                        <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
                            <div>
                                <h3 className="text-base font-extrabold text-gray-900">Quick Practice</h3>
                                <p className="text-xs text-gray-500 mt-0.5 mb-4">5-minute workout</p>

                                {/* Built-in Clean Energy Illustration */}
                                <img
                                    src="/images/Dashboard_visual 2.jpeg"
                                    alt="Quick Practice Illustration"
                                    className="w-full h-28 object-cover rounded-xl mb-5"
                                />
                            </div>
                            <div>
                                <div className="flex items-center justify-center gap-2 text-xs font-bold text-gray-800 mb-4">
                                    <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <span>5 mins | 5 questions</span>
                                </div>

                                <Link href={nextLesson ? `/lesson/${nextLesson.slug}` : '/lesson/past'} className="block w-full text-center py-2.5 px-4 bg-[#3BA55D] hover:bg-[#318E4F] text-white text-xs font-bold rounded-lg transition">
                                    Start Practice
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
             </main>
            </div>  
        </div>
    );
}