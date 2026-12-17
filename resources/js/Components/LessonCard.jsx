import { Link } from '@inertiajs/react';
export default function LessonCard({icon, title, sentencePart1, boldWord, sentencePart2, bgColor, href}) {

    return (
    <div className={`${bgColor} rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow`}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">{icon}</span>
            <h3 className="text-xl font-extrabold text-gray-900">{title}</h3>
        </div>
        {/* Body */}
        <div className="flex-grow">
            <p className="text-gray-800 font-semibold mb-2">Sample sentence:</p>
                <p className="text-gray-800 text-lg">
                    {sentencePart1} <span className="font-bold italic">{boldWord}</span> {sentencePart2}
                </p>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end">
                <Link href={href} className="text-green-700 font-bold hover:text-green-800 flex items-center gap-2">
                    Try Lesson <span>→</span>
                </Link>
            </div>
    </div>
);
}