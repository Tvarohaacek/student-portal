/**
 * Interface pro předmět a známku
 */
export interface Subject {
    subject: string;
    grade: number;
}

/**
 * Interface pro Student
 */
export interface Student {
    id?: string;
    name: string;
    class: string;
    email: string;
    subjects: Subject[];
    averageGrade?: number | null;
    createdAt?: string;
    updatedAt?: string;
}

/**
 * Interface pro API response
 */
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    count?: number;
    message?: string;
    error?: string;
}

/**
 * Interface pro vytvoření/úpravu studenta
 */
export interface StudentFormData {
    name: string;
    class: string;
    email: string;
    subjects: Subject[];
}