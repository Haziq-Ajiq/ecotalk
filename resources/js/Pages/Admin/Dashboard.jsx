import { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import EcoTalkLogo from '@/Components/EcoTalkLogo';

export default function AdminDashboard({ auth, stats, lessons, questions }) {
    const [selectedTense, setSelectedTense] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [correctIndex, setCorrectIndex] = useState(0);
    const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false);
    const [editingLesson, setEditingLesson] = useState(null);
    const [timeMarkersInput, setTimeMarkersInput] = useState('');

    const materialForm = useForm({
        grammar_rules: '',
        time_markers: [],
    });

    const openMaterialModal = (lesson) => {
        const existing = lesson.study_material || lesson.studyMaterial;
        const markers = Array.isArray(existing?.time_markers) ? existing.time_markers : [];

        setEditingLesson(lesson);
        setTimeMarkersInput(markers.join(', '));
        materialForm.clearErrors();
        materialForm.setData({
            grammar_rules: existing?.grammar_rules || '',
            time_markers: markers,
        });
        setIsMaterialModalOpen(true);
    };

    const handleMaterialSubmit = (e) => {
        e.preventDefault();
        const markersArray = timeMarkersInput
            .split(',')
            .map((m) => m.trim())
            .filter(Boolean);

        materialForm.transform((prev) => ({
            ...prev,
            time_markers: markersArray,
        }));

        materialForm.put(route('admin.study-materials.upsert', editingLesson.id), {
            onSuccess: () => {
                setIsMaterialModalOpen(false);
                materialForm.reset();
            },
        });
    };

    const optionLabels = ['Option A', 'Option B', 'Option C', 'Option D'];

    const formattedDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
    });

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        lesson_id: lessons[0]?.id || '',
        sentence: '',
        options: ['', '', '', ''],
        correct_answer: '',
        explanation: '',
    });

    const parseOptions = (opts) => {
        if (Array.isArray(opts)) return opts;
        try {
            return JSON.parse(opts || '[]');
        } catch {
            return [];
        }
    };

    const filteredQuestions = questions.filter((q) => {
        const matchesTense = selectedTense === 'all' || q.lesson?.slug === selectedTense;
        const matchesSearch = (q.sentence || '').toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTense && matchesSearch;
    });

    const openCreateModal = () => {
        setEditingQuestion(null);
        setCorrectIndex(0);
        clearErrors();
        setData({
            lesson_id: lessons[0]?.id || '',
            sentence: '',
            options: ['', '', '', ''],
            correct_answer: '',
            explanation: '',
        });
        setIsModalOpen(true);
    };

    const openEditModal = (question) => {
        const opts = parseOptions(question.options);
        const paddedOpts = [opts[0] || '', opts[1] || '', opts[2] || '', opts[3] || ''];
        const foundIdx = paddedOpts.findIndex((o) => o === question.correct_answer);
        const activeIdx = foundIdx >= 0 ? foundIdx : 0;

        setEditingQuestion(question);
        setCorrectIndex(activeIdx);
        clearErrors();
        setData({
            lesson_id: question.lesson_id,
            sentence: question.sentence || '',
            options: paddedOpts,
            correct_answer: paddedOpts[activeIdx],
            explanation: question.explanation || '',
        });
        setIsModalOpen(true);
    };

    const handleOptionChange = (index, value) => {
        const updatedOptions = [...data.options];
        updatedOptions[index] = value;

        setData((prev) => ({
            ...prev,
            options: updatedOptions,
            correct_answer: index === correctIndex ? value : prev.correct_answer,
        }));
    };

    const handleSelectCorrect = (index) => {
        setCorrectIndex(index);
        setData('correct_answer', data.options[index] || '');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingQuestion) {
            put(route('admin.questions.update', editingQuestion.id), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        } else {
            post(route('admin.questions.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (questionId) => {
        if (confirm('Are you sure you want to delete this question?')) {
            router.delete(route('admin.questions.destroy', questionId));
        }
    };

    const getTenseBadge = (slug) => {
        if (slug === 'past') return 'bg-[#FEF3C7] text-[#B45309]';
        if (slug === 'present') return 'bg-[#DCFCE7] text-[#2E8B57]';
        return 'bg-[#E0F2FE] text-[#0369A1]';
    };

    return (
        <div className="min-h-screen flex bg-[#F8F9FA] font-sans text-gray-900">
            <Head title="Question Bank - EcoTalk Admin" />

            {/* Left Sage Sidebar */}
            <aside className="w-60 bg-[#DCE7D7] flex flex-col justify-between shrink-0 sticky top-0 h-screen overflow-y-auto">
                <div>
                    {/* Brand Logo */}
                    <div className="flex justify-center py-6">
                        <Link href="/">
                            <EcoTalkLogo className="w-28 h-24" />
                        </Link>
                    </div>

                    {/* Sidebar Navigation */}
                    <nav className="mt-2 space-y-1">
                        <Link
                            href={route('admin.dashboard')}
                            className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition"
                        >
                            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                            Dashboard
                        </Link>

                        <Link
                            href={route('admin.dashboard')}
                            className="flex items-center gap-3 px-6 py-3.5 bg-[#5A7B64] text-white font-semibold text-sm"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Question Bank
                        </Link>

                        <Link
                            href={route('dashboard')}
                            className="flex items-center gap-3 px-6 py-3.5 text-gray-700 hover:bg-[#CDDCCA] font-medium text-sm transition"
                        >
                            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                            Student View
                        </Link>
                    </nav>
                </div>
                {/* Bottom Logout */}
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
                {/* Top White Header */}
                <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                        Question Bank
                    </h1>

                    <div className="flex items-center gap-5">
                        <button
                            onClick={openCreateModal}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3BA55D] hover:bg-[#318E4F] text-white text-xs font-semibold rounded-lg shadow-xs transition"
                        >
                            <span className="text-base leading-none">+</span> Add Question
                        </button>

                        <span className="text-xs font-medium text-gray-700">
                            {formattedDate}
                        </span>

                        <div className="h-6 w-px bg-gray-300" />

                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-800">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                                </svg>
                            </div>
                            <span className="text-xs font-semibold text-gray-800">
                                Welcome back, {auth.user.name}!
                            </span>
                        </div>

                        <button
                            type="button"
                            aria-label="Notifications"
                            className="text-gray-700 hover:text-gray-900 transition"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                    </div>
                </header>

                {/* Workspace Body */}
                <main className="p-8 max-w-6xl w-full mx-auto space-y-6">
                    {/* Top 3 Summary Metric Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1: Total Questions */}
                        <div className="bg-white rounded-xl border border-gray-300 px-6 py-5 flex items-center gap-5 shadow-2xs">
                            <div className="text-gray-900 shrink-0">
                                <svg className="w-11 h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">Total Questions</p>
                                <p className="text-2xl font-extrabold text-[#3BA55D] leading-tight mt-0.5">
                                    {stats.totalQuestions.toLocaleString()}
                                </p>
                                <p className="text-[11px] text-gray-500 mt-0.5">
                                    +{stats.questionsAddedToday} added today
                                </p>
                            </div>
                        </div>

                        {/* Card 2: Active Modules */}
                        <div className="bg-white rounded-xl border border-gray-300 px-6 py-5 flex items-center gap-5 shadow-2xs">
                            <div className="text-gray-900 shrink-0">
                                <svg className="w-11 h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">Active Modules</p>
                                <p className="text-2xl font-extrabold text-[#3BA55D] leading-tight mt-0.5">
                                    {stats.totalLessons}
                                </p>
                                <p className="text-[11px] text-gray-500 mt-0.5">
                                    Past, Present, Future
                                </p>
                            </div>
                        </div>

                        {/* Card 3: Registered Users */}
                        <div className="bg-white rounded-xl border border-gray-300 px-6 py-5 flex items-center gap-5 shadow-2xs">
                            <div className="text-gray-900 shrink-0">
                                <svg className="w-11 h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">Registered Users</p>
                                <p className="text-2xl font-extrabold text-[#3BA55D] leading-tight mt-0.5">
                                    {stats.totalStudents.toLocaleString()}
                                </p>
                                <p className="text-[11px] text-gray-500 mt-0.5">
                                    +{stats.newUsersThisWeek} new users this week
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Learning Materials Section */}
                    <div className="bg-white rounded-xl border border-gray-300 overflow-hidden shadow-2xs">
                        <div className="bg-[#EAECEF] border-b border-gray-300 px-6 py-3.5 flex items-center justify-between">
                            <h2 className="text-sm font-extrabold text-gray-900">
                                Learning Materials (Lesson Notes)
                            </h2>
                            <span className="text-[11px] font-medium text-gray-600">
                                Shown on each lesson page above the quiz
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                            {lessons.map((lesson) => {
                                const material = lesson.study_material || lesson.studyMaterial;
                                const markers = Array.isArray(material?.time_markers) ? material.time_markers : [];
                                return (
                                    <div key={lesson.id} className="p-5 flex flex-col justify-between gap-4">
                                        <div>
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <span className={`inline-block px-3 py-1 rounded-md text-xs font-bold ${getTenseBadge(lesson.slug)}`}>
                                                    {lesson.title}
                                                </span>
                                                <span className={`text-[11px] font-semibold ${material ? 'text-[#3BA55D]' : 'text-amber-600'}`}>
                                                    {material ? 'Configured' : 'Empty'}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-700 line-clamp-3 leading-relaxed">
                                                {material?.grammar_rules || 'No grammar rules added yet.'}
                                            </p>
                                            {markers.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 mt-3">
                                                    {markers.map((marker, i) => (
                                                        <span
                                                            key={i}
                                                            className="bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border border-green-200"
                                                        >
                                                            {marker}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => openMaterialModal(lesson)}
                                            className="w-full py-2 text-xs font-semibold text-[#3F5B48] bg-[#DCE7D7]/60 hover:bg-[#DCE7D7] rounded-lg transition"
                                        >
                                            {material ? 'Edit Notes' : '+ Add Notes'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Search & Tense Filter Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                        {/* Search Input */}
                        <div className="relative w-full sm:w-80">
                            <svg
                                className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                            </svg>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search question"
                                className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#3BA55D]"
                            />
                        </div>

                        {/* Pill Filter Buttons */}
                        <div className="flex flex-wrap items-center gap-2.5">
                            {[
                                { key: 'all', label: 'All Tenses' },
                                { key: 'past', label: 'Past' },
                                { key: 'present', label: 'Present' },
                                { key: 'future', label: 'Future' },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setSelectedTense(tab.key)}
                                    className={`px-6 py-2 rounded-full text-xs font-semibold transition ${
                                        selectedTense === tab.key
                                            ? 'bg-[#3BA55D] text-white shadow-2xs'
                                            : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Question Bank Table */}
                    <div className="bg-white rounded-xl border border-gray-400/70 overflow-hidden shadow-2xs">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#EAECEF] border-b border-gray-400/70 text-xs font-extrabold text-gray-900">
                                    <th className="py-4 px-6">Tense</th>
                                    <th className="py-4 px-6">Sentence &amp; Explanation</th>
                                    <th className="py-4 px-6">Options (4)</th>
                                    <th className="py-4 px-6 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-300 text-xs">
                                {filteredQuestions.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-10 text-center text-gray-400">
                                            No questions found matching your filter.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredQuestions.map((q) => {
                                        const opts = parseOptions(q.options);
                                        return(
                                            <tr key={q.id} className="hover:bg-gray-50/70 transition">
                                                {/* Tense Pill */}
                                                <td className="py-5 px-6 align-middle whitespace-nowrap">
                                                    <span className={`inline-block px-4 py-1.5 rounded-md text-xs font-bold ${getTenseBadge(q.lesson?.slug)}`}>
                                                        {q.lesson?.title || 'Unassigned'}
                                                    </span>
                                                </td>

                                                {/* Sentence & Explanation */}
                                                <td className="py-5 px-6 align-middle max-w-md">
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {q.sentence}
                                                    </p>
                                                    {q.explanation && (
                                                        <p className="mt-1 text-[11px] text-gray-500">
                                                            {q.explanation}
                                                        </p>
                                                    )}
                                                </td>

                                                {/* 2x2 Options Grid with Checkmark */}
                                                <td className="py-5 px-6 align-middle whitespace-nowrap">
                                                    <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-xs">
                                                        {opts.map((opt, idx) => {
                                                            const isCorrect = opt === q.correct_answer;
                                                            return(
                                                               <div
                                                                    key={idx}
                                                                    className={`flex items-center gap-1 ${
                                                                        isCorrect
                                                                            ? 'font-bold text-gray-900'
                                                                            : 'text-gray-700'
                                                                    }`}
                                                                >
                                                                   <span>[{opt}]</span>
                                                                    {isCorrect && (
                                                                        <span className="text-[#3BA55D] font-extrabold">✓</span>
                                                                    )} 
                                                                </div> 
                                                            );
                                                        })}
                                                    </div>
                                                </td>

                                                {/* Stacked Edit & Delete Actions */}
                                                <td className="py-5 px-6 align-middle whitespace-nowrap">
                                                    <div className="flex items-center justify-center gap-5">
                                                        <button
                                                            onClick={() => openEditModal(q)}
                                                            className="flex flex-col items-center gap-1 text-yellow-500 hover:text-yellow-600 transition"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                            </svg>
                                                            <span className="text-[11px] font-semibold">Edit</span>
                                                        </button>

                                                        <button
                                                            onClick={() => handleDelete(q.id)}
                                                            className="flex flex-col items-center gap-1 text-red-600 hover:text-red-700 transition"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                            <span className="text-[11px] font-semibold">Delete</span>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
            {/* Add / Edit Question Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7 max-h-[92vh] overflow-y-auto">
                        <h2 className="text-lg font-extrabold text-gray-900 mb-5">
                            Add / Edit Question
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Tense Module */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                    Tense Module
                                </label>
                                <select
                                    value={data.lesson_id}
                                    onChange={(e) => setData('lesson_id', e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-xs text-gray-800 focus:border-[#3BA55D] focus:ring-1 focus:ring-[#3BA55D]"
                                    required
                                >
                                    {lessons.map((lesson) => (
                                        <option key={lesson.id} value={lesson.id}>
                                            {lesson.title}
                                        </option>
                                    ))}
                                </select>
                                {errors.lesson_id && <p className="text-xs text-red-600 mt-1">{errors.lesson_id}</p>}
                            </div>

                            {/* Sentence */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                    Sentence
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={data.sentence}
                                        onChange={(e) => setData('sentence', e.target.value)}
                                        placeholder="Yesterday, they _____ to the park."
                                        className="w-full rounded-lg border border-gray-300 bg-white pl-3.5 pr-9 py-2.5 text-xs text-gray-800 focus:border-[#3BA55D] focus:ring-1 focus:ring-[#3BA55D]"
                                        required
                                    />
                                    <svg className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </div>
                                {errors.sentence && <p className="text-xs text-red-600 mt-1">{errors.sentence}</p>}
                            </div>

                            {/* Explanation */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                    Explanation
                                </label>
                                <div className="relative">
                                    <textarea
                                        rows="3"
                                        value={data.explanation}
                                        onChange={(e) => setData('explanation', e.target.value)}
                                        placeholder="Explain why this answer is correct for brief grammar tip."
                                        className="w-full rounded-lg border border-gray-300 bg-white pl-3.5 pr-9 py-2.5 text-xs text-gray-800 focus:border-[#3BA55D] focus:ring-1 focus:ring-[#3BA55D]"
                                        required
                                    />
                                    <svg className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </div>
                                {errors.explanation && <p className="text-xs text-red-600 mt-1">{errors.explanation}</p>}
                            </div>

                            {/* Option A - D Rows */}
                            <div className="space-y-2.5 pt-1">
                                {data.options.map((option, index) => (
                                    <div key={index} className="flex items-center justify-between gap-3">
                                        <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0 w-24">
                                            <input
                                                type="radio"
                                                name="correct_option"
                                                checked={correctIndex === index}
                                                onChange={() => handleSelectCorrect(index)}
                                                className="w-4 h-4 text-[#3BA55D] border-gray-400 focus:ring-[#3BA55D]"
                                            />
                                            <span className="text-xs font-medium text-gray-800">
                                                {optionLabels[index]}
                                            </span>
                                        </label>

                                        <div className="relative flex-1">
                                            <input
                                                type="text"
                                                value={option}
                                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                                placeholder={`Enter ${optionLabels[index].toLowerCase()}`}
                                                className="w-full rounded-lg border border-gray-300 bg-white pl-3.5 pr-9 py-2 text-xs text-gray-800 focus:border-[#3BA55D] focus:ring-1 focus:ring-[#3BA55D]"
                                                required
                                            />
                                            <svg className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                            </svg>
                                        </div>
                                    </div>
                                ))}
                                {errors.options && <p className="text-xs text-red-600">{errors.options}</p>}
                                {errors.correct_answer && <p className="text-xs text-red-600">{errors.correct_answer}</p>}
                            </div>
                            {/* Modal Footer */}
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2 text-xs font-semibold text-white bg-[#3BA55D] hover:bg-[#318E4F] rounded-lg shadow-2xs transition disabled:opacity-50"
                                >
                                    Save Question
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Study Material Modal */}
            {isMaterialModalOpen && editingLesson && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7">
                        <h2 className="text-lg font-extrabold text-gray-900 mb-1">
                            {editingLesson.title} — Study Material
                        </h2>
                        <p className="text-xs text-gray-500 mb-5">
                            Separate time markers with commas (e.g., Yesterday, Last week, In 2020).
                        </p>
                        <form onSubmit={handleMaterialSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                    Grammar Rules
                                </label>
                                <textarea
                                    rows="4"
                                    value={materialForm.data.grammar_rules}
                                    onChange={(e) => materialForm.setData('grammar_rules', e.target.value)}
                                    placeholder="Explain when and how to use this tense..."
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-xs text-gray-800 focus:border-[#3BA55D] focus:ring-1 focus:ring-[#3BA55D]"
                                    required
                                />
                                {materialForm.errors.grammar_rules && (
                                    <p className="text-xs text-red-600 mt-1">{materialForm.errors.grammar_rules}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                    Time Markers (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    value={timeMarkersInput}
                                    onChange={(e) => setTimeMarkersInput(e.target.value)}
                                    placeholder="Yesterday, Last week, In 2020"
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-xs text-gray-800 focus:border-[#3BA55D] focus:ring-1 focus:ring-[#3BA55D]"
                                    required
                                />
                                {materialForm.errors.time_markers && (
                                    <p className="text-xs text-red-600 mt-1">{materialForm.errors.time_markers}</p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsMaterialModalOpen(false)}
                                    className="px-5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={materialForm.processing}
                                    className="px-5 py-2 text-xs font-semibold text-white bg-[#3BA55D] hover:bg-[#318E4F] rounded-lg shadow-2xs transition disabled:opacity-50"
                                >
                                    Save Notes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
        </div>
    );
}