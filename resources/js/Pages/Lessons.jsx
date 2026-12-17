import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";

export default function Lessons({ auth }) {
    const tenseModules = [
        {
            heading: 'Past',
            slug: 'past',
            image: '/images/lesson-past.jpeg',
            description: 'See how sustainable habits were done in the past.',
            tintBg: 'bg-[#FDF0E4]',
            buttonHover: 'hover:bg-[#F9E2CD]',
        },
        {
            heading: 'Present',
            slug: 'present',
            image: '/images/lesson-present.jpeg',
            description: 'Learn how people are acting sustainably today.',
            tintBg: 'bg-[#EDF3EB]',
            buttonHover: 'hover:bg-[#DFEAD9]',
        },
        {
            heading: 'Future',
            slug: 'future',
            image: '/images/lesson-future.jpeg',
            description: 'Discover how habits will evolve in the future.',
            tintBg: 'bg-[#E8F4FC]',
            buttonHover: 'hover:bg-[#D6ECFA]',
        }
    ];

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-gray-900 font-sans">
            <Head title="Lessons in Time - EcoTalk" />

            {/* Top Navigation Bar */}
            <header className="bg-white border-b border-gray-100">
                <Navbar/>
            </header>

            {/* Pastel Gradient Banner */}
            <section className="w-full bg-gradient-to-r from-[#FDF1E6] via-[#EEF5EC] to-[#E5F3FA] py-14 px-6 text-center">
                <h1 className="text-4xl md:text-[42px] font-extrabold text-gray-900 tracking-tight">
                    Lessons in Time
                </h1>
                <p className="mt-3 text-lg text-gray-700">
                    Improve your English <span className="font-extrabold text-gray-900">and</span> the world.
                </p>
            </section>

            {/* Three Tense Columns */}
            <main className="max-w-5xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tenseModules.map((module) => (
                       <div key={module.slug} className="flex flex-col">
                           {/* Column Heading */}
                            <h2 className="text-lg font-extrabold text-gray-900 text-center mb-4">
                                {module.heading}
                            </h2>

                            {/* Image + Tinted Description Card */}
                             <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-white flex flex-col flex-1">
                                <div className="h-52 w-full bg-gray-200 overflow-hidden">
                                    <img
                                        src={module.image}
                                        alt={`${module.heading} Tense`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className={`${module.tintBg} px-6 py-7 flex-1 flex items-center justify-center text-center`}>
                                    <p className="text-sm text-gray-800 leading-relaxed font-medium">
                                        {module.description}
                                    </p>
                                </div>

                                {/* Detached Action Button */}
                            <Link
                                href={`/lesson/${module.slug}`}
                                className={`mt-4 w-full py-3 px-4 rounded-xl ${module.tintBg} ${module.buttonHover} text-center text-sm font-semibold text-gray-800 shadow-xs transition`}
                            >
                                Start Lesson →
                            </Link>
                            
                             </div>
                       </div> 
                    ))}
                </div>
            </main>
        </div>
    );
}