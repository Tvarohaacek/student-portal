import axios from 'axios';
import { Student, ApiResponse, StudentFormData } from '../types/student';

/**
 * Axios instance s konfigurací
 */
const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * API služba pro práci se studenty
 */
export const studentService = {
    /**
     * Získání seznamu všech studentů
     */
    async getAll(filters?: { class?: string; q?: string }): Promise<Student[]> {
        const params = new URLSearchParams();
        if (filters?.class) params.append('class', filters.class);
        if (filters?.q) params.append('q', filters.q);

        const response = await api.get<ApiResponse<Student[]>>(`/students?${params}`);
        return response.data.data || [];
    },

    /**
     * Získání detailu studenta
     */
    async getById(id: string): Promise<Student> {
        const response = await api.get<ApiResponse<Student>>(`/students/${id}`);
        if (!response.data.data) {
            throw new Error('Student nebyl nalezen');
        }
        return response.data.data;
    },

    /**
     * Vytvoření nového studenta
     */
    async create(data: StudentFormData): Promise<Student> {
        const response = await api.post<ApiResponse<Student>>('/students', data);
        if (!response.data.data) {
            throw new Error('Chyba při vytváření studenta');
        }
        return response.data.data;
    },

    /**
     * Aktualizace studenta
     */
    async update(id: string, data: Partial<StudentFormData>): Promise<Student> {
        const response = await api.put<ApiResponse<Student>>(`/students/${id}`, data);
        if (!response.data.data) {
            throw new Error('Chyba při aktualizaci studenta');
        }
        return response.data.data;
    },

    /**
     * Smazání studenta
     */
    async delete(id: string): Promise<void> {
        await api.delete(`/students/${id}`);
    },
};

export default api;