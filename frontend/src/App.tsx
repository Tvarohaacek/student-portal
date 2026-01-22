import { useState, useEffect } from 'react';
import { Student } from './types/student';
import { studentService } from './services/api';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

function App() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [classFilter, setClassFilter] = useState('');
    const [notification, setNotification] = useState<{message: string; type: 'success' | 'error'} | null>(null);

    // Načtení studentů
    const loadStudents = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await studentService.getAll({
                q: searchQuery,
                class: classFilter,
            });
            setStudents(data);
        } catch (err: any) {
            setError(err.message || 'Chyba při načítání studentů');
            showNotification('Chyba při načítání studentů', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStudents();
    }, [searchQuery, classFilter]);

    // Zobrazení notifikace
    const showNotification = (message: string, type: 'success' | 'error') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    // Vytvoření/úprava studenta
    const handleSubmit = async (data: any) => {
        try {
            if (editingStudent) {
                await studentService.update(editingStudent.id!, data);
                showNotification('Student byl úspěšně aktualizován', 'success');
            } else {
                await studentService.create(data);
                showNotification('Student byl úspěšně vytvořen', 'success');
            }
            setShowForm(false);
            setEditingStudent(null);
            loadStudents();
        } catch (err: any) {
            showNotification(err.response?.data?.error || 'Chyba při ukládání', 'error');
        }
    };

    // Smazání studenta
    const handleDelete = async (id: string) => {
        try {
            await studentService.delete(id);
            showNotification('Student byl úspěšně smazán', 'success');
            loadStudents();
        } catch (err: any) {
            showNotification(err.response?.data?.error || 'Chyba při mazání', 'error');
        }
    };

    // Úprava studenta
    const handleEdit = (student: Student) => {
        setEditingStudent(student);
        setShowForm(true);
    };

    // Získání unikátních tříd
    const uniqueClasses = Array.from(new Set(students.map(s => s.class))).sort();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* Header */}
            <header className="bg-white shadow-lg sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    Studentský portál
                                </h1>
                                <p className="text-gray-600 text-sm">Správa studijních záznamů</p>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                                setEditingStudent(null);
                                setShowForm(true);
                            }}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            Nový student
                        </button>
                    </div>
                </div>
            </header>

            {/* Notification */}
            {notification && (
                <div className="fixed top-20 right-4 z-50 animate-slide-down">
                    <div className={`px-6 py-4 rounded-lg shadow-xl ${
                        notification.type === 'success'
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                    }`}>
                        <div className="flex items-center gap-3">
                            {notification.type === 'success' ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                            <span className="font-medium">{notification.message}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Filtry a vyhledávání */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                🔍 Vyhledat studenta
                            </label>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Zadejte jméno studenta..."
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                🏫 Filtr podle třídy
                            </label>
                            <select
                                value={classFilter}
                                onChange={(e) => setClassFilter(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            >
                                <option value="">Všechny třídy</option>
                                {uniqueClasses.map(cls => (
                                    <option key={cls} value={cls}>{cls}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Statistiky */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Celkem studentů: <span className="font-bold text-blue-600">{students.length}</span>
              </span>
                            {classFilter && (
                                <span>Třída: <span className="font-bold text-purple-600">{classFilter}</span></span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Loading state */}
                {loading && (
                    <div className="flex justify-center items-center py-16">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
                    </div>
                )}

                {/* Error state */}
                {error && !loading && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                        <svg className="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-red-600 font-medium">{error}</p>
                        <button
                            onClick={loadStudents}
                            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            Zkusit znovu
                        </button>
                    </div>
                )}

                {/* Students list */}
                {!loading && !error && (
                    <StudentList
                        students={students}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </main>

            {/* Student form modal */}
            {showForm && (
                <StudentForm
                    student={editingStudent}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingStudent(null);
                    }}
                />
            )}
        </div>
    );
}

export default App;