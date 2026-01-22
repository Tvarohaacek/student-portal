import React, { useState, useEffect } from 'react';
import { Student, Subject } from '../types/student';

interface StudentFormProps {
    student?: Student | null;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

/**
 * Komponenta formuláře pro vytvoření/úpravu studenta
 */
const StudentForm: React.FC<StudentFormProps> = ({ student, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        class: '',
        email: '',
        subjects: [] as Subject[],
    });

    const [newSubject, setNewSubject] = useState({ subject: '', grade: 1 });

    useEffect(() => {
        if (student) {
            setFormData({
                name: student.name,
                class: student.class,
                email: student.email,
                subjects: student.subjects || [],
            });
        }
    }, [student]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const handleAddSubject = () => {
        if (newSubject.subject.trim()) {
            setFormData({
                ...formData,
                subjects: [...formData.subjects, { ...newSubject }],
            });
            setNewSubject({ subject: '', grade: 1 });
        }
    };

    const handleRemoveSubject = (index: number) => {
        setFormData({
            ...formData,
            subjects: formData.subjects.filter((_, i) => i !== index),
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-down">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 sticky top-0">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        {student ? 'Upravit studenta' : 'Nový student'}
                    </h2>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Základní informace */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Základní informace
                        </h3>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Jméno a příjmení *
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="Jan Novák"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Třída *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.class}
                                    onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="4.A"
                                    pattern="[0-9]{1}\.[A-Z]"
                                    title="Formát: X.Y (např. 4.A)"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="jan.novak@example.com"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Předměty a známky */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            Předměty a známky
                        </h3>

                        {/* Seznam předmětů */}
                        {formData.subjects.length > 0 && (
                            <div className="space-y-2">
                                {formData.subjects.map((sub, index) => (
                                    <div key={index} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                                        <span className="flex-1 font-medium text-gray-700">{sub.subject}</span>
                                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                      Známka: {sub.grade}
                    </span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveSubject(index)}
                                            className="text-red-500 hover:text-red-700 transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Přidání předmětu */}
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={newSubject.subject}
                                onChange={(e) => setNewSubject({ ...newSubject, subject: e.target.value })}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                placeholder="Název předmětu"
                            />
                            <select
                                value={newSubject.grade}
                                onChange={(e) => setNewSubject({ ...newSubject, grade: Number(e.target.value) })}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            >
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                                <option value={5}>5</option>
                            </select>
                            <button
                                type="button"
                                onClick={handleAddSubject}
                                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Přidat
                            </button>
                        </div>
                    </div>

                    {/* Akční tlačítka */}
                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                            Zrušit
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                        >
                            {student ? 'Uložit změny' : 'Vytvořit studenta'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentForm;