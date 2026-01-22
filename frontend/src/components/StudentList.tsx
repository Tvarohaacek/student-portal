import React from 'react';
import { Student } from '../types/student';
import StudentCard from './StudentCard';

interface StudentListProps {
    students: Student[];
    onEdit: (student: Student) => void;
    onDelete: (id: string) => void;
}

/**
 * Komponenta pro zobrazení seznamu studentů
 */
const StudentList: React.FC<StudentListProps> = ({ students, onEdit, onDelete }) => {
    if (students.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="inline-block p-8 bg-gray-50 rounded-full mb-4">
                    <svg
                        className="w-16 h-16 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Žádní studenti</h3>
                <p className="text-gray-500">
                    Začněte přidáním nového studenta kliknutím na tlačítko výše
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {students.map((student) => (
                <StudentCard
                    key={student.id}
                    student={student}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default StudentList;