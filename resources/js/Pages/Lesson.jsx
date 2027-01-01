import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Lesson({ lesson, studyMaterial, questions = [], initialIndex = 0, solvedIds = [] }) {
    const questionList = questions.length > 0 ? questions : (lesson?.questions || []);

    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [completedIds, setCompletedIds] = useState(solvedIds);
    const [isChecking, setIsChecking] = useState(false);
    const [feedback, setFeedback] = useState({ isCorrect: false, explanation: '' });

    useEffect(() => {
        setCurrentIndex(initialIndex);
        setSelectedAnswer(null);
        setIsSubmitted(false);
        setCompletedIds(solvedIds);
        setFeedback({ isCorrect: false, explanation: '' });
    }, [lesson?.id, initialIndex]);

    if (!lesson || questionList.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
                <h1 className="text-3xl font-bold text-red-600 mb-4">
                    Oops! Content missing.
                </h1>
                <p className="text-lg text-gray-700 mb-8">
                    We couldn't find the lesson or questions in the database.
                </p>
                <Link href="/lessons" className="px-6 py-3 bg-green-700 text-white font-bold rounded-full hover:bg-green-800 transition">
                    ← Back to Lessons
                </Link>
            </div>
        );
    }

    const currentQuestion = questionList[currentIndex];
    const isLastQuestion = currentIndex >= questionList.length - 1;
    const isCorrectAnswer = isSubmitted && feedback.isCorrect;

    const handleCheckAnswer = () => {
        if (!selectedAnswer || isChecking) return;

        setIsChecking(true);

        axios.post('/progress', {
            question_id: currentQuestion.id,
            selected_answer: selectedAnswer,
        })
        .then((response) => {
            const { is_correct, explanation } = response.data;
            setFeedback({
                isCorrect: is_correct,
                explanation: explanation || '',
            });
            setIsSubmitted(true);

            if (is_correct && !completedIds.includes(currentQuestion.id)) {
                setCompletedIds((prev) => [...prev, currentQuestion.id]);
            }
        })
        .catch((error) => {
            console.error('Failed to check answer:', error);
        })
        .finally(() => {
            setIsChecking(false);
        });
    };

    const handleNextQuestion = () => {
        setCurrentIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setIsSubmitted(false);
        setFeedback({ isCorrect: false, explanation: '' });
    };

    const sentenceParts = (currentQuestion.sentence || '').split('_____');
    const options = Array.isArray(currentQuestion.options) ? currentQuestion.options : [];

    return (
        <>
            <Head title={`EcoTalk - ${lesson.title}`} />
            <div className="min-h-screen bg-[#FDFBF7] text-gray-900 font-sans pb-12">
                <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
                    <div className="text-3xl font-extrabold text-green-800">EcoTalk</div>
                    <Link href="/lessons" className="text-green-700 font-bold hover:underline">
                        ← Back to Lessons
                    </Link>
                </nav>

                <main className="max-w-4xl mx-auto p-6 mt-4">
                    {/* Dynamic Lesson Title & Description */}
                    <div className="mb-8">
                        <h1 className="text-5xl font-black text-gray-900 tracking-tight mb-4">
                            {lesson.title}
                        </h1>
                        <p className="text-xl text-gray-600 font-medium">
                            {lesson.description}
                        </p>
                    </div>

                    {/* Study Materials Section */}
                    {studyMaterial && (
                        <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-green-100 mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-green-800">Lesson Notes</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                {studyMaterial.grammar_rules}
                            </p>

                            <h3 className="font-bold text-gray-900 mb-3 uppercase tracking-wide text-sm">
                                Time Markers to look for:
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {studyMaterial.time_markers.map((marker, index) => (
                                    <span
                                        key={index}
                                        className="bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-sm border border-green-200"
                                    >
                                        {marker}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* The Quiz Activity */}
                    <div className="bg-[#FAF5ED] rounded-2xl p-8 shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Activity:</h2>
                            <div className="flex items-center gap-3">
                                {completedIds.includes(currentQuestion.id) && (
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Solved
                                    </span>
                                )}
                                <span className="text-sm font-bold text-gray-600">
                                    Question {currentIndex + 1} of {questionList.length}
                                </span>
                            </div>
                        </div>

                        <p className="text-xl font-medium text-gray-800 mb-8">
                            {sentenceParts[0]}
                            {sentenceParts.length > 1 && (
                                <>
                                    <span className="inline-block w-24 border-b-2 border-gray-900 mx-2"></span>
                                    {sentenceParts[1]}
                                </>
                            )}
                        </p>

                        <div className="space-y-4">
                            {options.map((option, index) => (
                                <label
                                    key={index}
                                    className={`block w-full p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                                        selectedAnswer === option
                                            ? 'border-green-600 bg-green-50'
                                            : 'border-gray-200 bg-white hover:border-green-300'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="quiz"
                                        value={option}
                                        checked={selectedAnswer === option}
                                        className="hidden"
                                        onChange={(e) => {
                                            setSelectedAnswer(e.target.value);
                                            setIsSubmitted(false);
                                            setFeedback({ isCorrect: false, explanation: '' });
                                        }}
                                    />
                                    <span className="text-lg font-bold text-gray-800">{option}</span>
                                </label>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={handleCheckAnswer}
                            disabled={!selectedAnswer || isChecking}
                            className={`mt-8 px-8 py-3 rounded-full font-bold text-lg transition-colors ${
                                selectedAnswer && !isChecking
                                    ? 'bg-green-700 text-white hover:bg-green-800'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                        >
                            {isChecking ? 'Checking...' : 'Check Answer'}
                        </button>

                        {isSubmitted && (
                            <div
                                className={`mt-6 p-5 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                                    isCorrectAnswer
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                }`}
                            >
                                <p className="font-bold text-lg">
                                    {isCorrectAnswer
                                        ? feedback.explanation
                                        : 'Not quite. Try again!'}
                                </p>

                                {isCorrectAnswer && (
                                    !isLastQuestion ? (
                                        <button
                                            type="button"
                                            onClick={handleNextQuestion}
                                            className="shrink-0 px-6 py-2.5 bg-green-700 text-white font-bold rounded-full hover:bg-green-800 transition"
                                        >
                                            Next Question →
                                        </button>
                                    ) : (
                                        <Link
                                            href="/lessons"
                                            className="shrink-0 px-6 py-2.5 bg-green-700 text-white font-bold rounded-full hover:bg-green-800 transition text-center"
                                        >
                                            Back to Lessons →
                                        </Link>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </>
    );
}