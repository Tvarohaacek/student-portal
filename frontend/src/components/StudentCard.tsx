import React from 'react';
import { Student } from '../types/student';

interface StudentCardProps {
    student: Student;
    onEdit: (student: Student) => void;
    onDelete: (id: string) => void;
}

/**
 * Komponenta pro zobrazení karty studenta
 */
const StudentCard: React.FC<StudentCardProps> = ({ student, onEdit, onDelete }) => {
    const getGradeColor = (grade: number): string => {
        if (grade === 1) return 'bg-green-100 text-green-800';
        if (grade === 2) return 'bg-blue-100 text-blue-800';
        if (grade === 3) return 'bg-yellow-100 text-yellow-800';
        if (grade === 4) return 'bg-orange-100 text-orange-800';
        return 'bg-red-100 text-red-800';
    };


    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 animate-slide-up">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
                <div className="flex justify-between items-start">
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-1">{student.name}</h3>
                        <div className="flex items-center gap-3 text-blue-50">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                  {student.class}
              </span>
                            <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                                {student.email}
              </span>
                        </div>
                    </div>
                    {student.averageGrade !== null && student.averageGrade !== undefined && (
                        <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-lg">
                            <div className="text-xs text-blue-100 uppercase tracking-wide">Průměr</div>
                            <div className={`text-2xl font-bold text-white`}>
                                {student.averageGrade.toFixed(2)}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Body */}
            <div className="p-4">
                {/* Předměty a známky */}
                <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        Předměty a známky
                    </h4>
                    {student.subjects && student.subjects.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {student.subjects.map((sub, index) => (
                                <div
                                    key={index}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium ${getGradeColor(sub.grade)}`}
                                >
                                    {sub.subject}: {sub.grade}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 text-sm italic">Žádné předměty</p>
                    )}
                </div>

                {/* Akční tlačítka */}
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                    <button
                        onClick={() => onEdit(student)}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Upravit
                    </button>
                    <button
                        onClick={() => {
                            if (window.confirm(`Opravdu chcete smazat studenta ${student.name}?`)) {
                                onDelete(student.id!);
                            }
                        }}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Smazat
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StudentCard;