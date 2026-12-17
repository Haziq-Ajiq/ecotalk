import {Head, Link} from '@inertiajs/react';
import Hero from '@/Components/Hero';
import LessonCard from '@/Components/LessonCard';
import Navbar from '@/Components/Navbar';

export default function Welcome({ auth, canLogin, canRegister }) {
    return (
        <>
        <Head title="Ecotalk - Home"/>
        <div className="min-h-screen bg-[#FDFBF7] text-gray-900 font-sans">
            {/* The Navigation Bar */}
            <Navbar canLogin={canLogin} canRegister={canRegister} />
            {/*Hero Section Placeholder*/}
            <main className="max-w-7xl mx-auto p-6 mt-12 flex flex-col items-center">
                <h1 className="text-5xl font-black text-center text-gray-900 tracking-tight">
                    Learn Tenses Through Sustainable Habits
                </h1>
                <p className="text-center text-xl mt-4 text-gray-600 font-medium">
                    Understand the past, act in the present, shape the future.
                </p>
                <Link
                    href="/lessons"
                    className="mt-8 inline-block bg-green-700 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-green-800 transition-colors"
                >
                Start Learning
                </Link>
                <Hero />
                {/* Micro Lessons Preview Section */}
                <div className="w-full mt-24 mb-16">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
                        Daily Micro=Lesson Preview
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Past Tense Card */}
                        <LessonCard 
                            Icon="⏳"
                            title="Past Tense"
                            sentencePart1="People"
                            boldWord="used"
                            sentencePart2="oil lamps long ago in the past."
                            bgColor="bg-[#FAF5ED]"
                            href="/lesson/past"
                        />
                        {/* Present Tense Card */}
                        <LessonCard 
                            Icon="🌱"
                            title="Present Tense"
                            sentencePart1="People"
                            boldWord="use"
                            sentencePart2="LED bulbs now to save energy."
                            bgColor="bg-[#F0FDF4]"
                            href="/lesson/present"
                        />
                        {/* Future Tense Card */}
                        <LessonCard 
                            Icon="✨"
                            title="Future Tense"
                            sentencePart1="People"
                            boldWord="will install"
                            sentencePart2="solar panels in the future."
                            bgColor="bg-[#F0F9FF]"
                            href="/lesson/future"
                        />
                    </div>
                </div>
            </main>
        </div>
        </>
    );
}