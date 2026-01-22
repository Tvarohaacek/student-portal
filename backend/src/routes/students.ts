import { Router, Request, Response } from 'express';
import Student from '../models/Student';
import mongoose from 'mongoose';

const router = Router();

/**
 * GET /api/students
 * Získání seznamu studentů s filtrováním a vyhledáváním
 */
router.get('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const { class: className, q } = req.query;

        // Vytvoření filtru
        const filter: any = {};

        // Filtrování podle třídy
        if (className && typeof className === 'string') {
            filter.class = className;
        }

        // Vyhledávání podle jména (case-insensitive)
        if (q && typeof q === 'string') {
            filter.name = { $regex: q, $options: 'i' };
        }

        // Získání studentů z databáze
        const students = await Student.find(filter)
            .sort({ createdAt: -1 })
            .lean();

        // Přidání průměrné známky do každého studenta
        const studentsWithAverage = students.map(student => {
            const subjects = student.subjects || [];
            let averageGrade = null;

            if (subjects.length > 0) {
                const sum = subjects.reduce((acc: number, curr: any) => acc + curr.grade, 0);
                averageGrade = Math.round((sum / subjects.length) * 100) / 100;
            }

            return {
                ...student,
                id: student._id.toString(),
                averageGrade,
                _id: undefined,
                __v: undefined,
            };
        });

        res.json({
            success: true,
            count: studentsWithAverage.length,
            data: studentsWithAverage,
        });
    } catch (error: any) {
        console.error('Error fetching students:', error);
        res.status(500).json({
            success: false,
            error: 'Chyba při načítání studentů',
            message: error.message,
        });
    }
});

/**
 * GET /api/students/:id
 * Získání detailu konkrétního studenta
 */
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        // Validace MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                error: 'Neplatné ID studenta',
            });
            return;
        }

        const student = await Student.findById(id);

        if (!student) {
            res.status(404).json({
                success: false,
                error: 'Student nebyl nalezen',
            });
            return;
        }

        res.json({
            success: true,
            data: student,
        });
    } catch (error: any) {
        console.error('Error fetching student:', error);
        res.status(500).json({
            success: false,
            error: 'Chyba při načítání studenta',
            message: error.message,
        });
    }
});

/**
 * POST /api/students
 * Vytvoření nového studenta
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, class: className, email, subjects } = req.body;

        // Validace povinných polí
        if (!name || !className || !email) {
            res.status(400).json({
                success: false,
                error: 'Povinná pole: name, class, email',
            });
            return;
        }

        // Kontrola duplicitního emailu
        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            res.status(409).json({
                success: false,
                error: 'Student s tímto emailem již existuje',
            });
            return;
        }

        // Vytvoření nového studenta
        const student = new Student({
            name,
            class: className,
            email,
            subjects: subjects || [],
        });

        await student.save();

        res.status(201).json({
            success: true,
            message: 'Student byl úspěšně vytvořen',
            data: student,
        });
    } catch (error: any) {
        console.error('Error creating student:', error);

        if (error.name === 'ValidationError') {
            res.status(400).json({
                success: false,
                error: 'Chyba validace',
                details: Object.values(error.errors).map((e: any) => e.message),
            });
            return;
        }

        res.status(500).json({
            success: false,
            error: 'Chyba při vytváření studenta',
            message: error.message,
        });
    }
});

/**
 * PUT /api/students/:id
 * Aktualizace existujícího studenta
 */
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, class: className, email, subjects } = req.body;

        // Validace MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                error: 'Neplatné ID studenta',
            });
            return;
        }

        // Kontrola duplicitního emailu (kromě aktuálního studenta)
        if (email) {
            const existingStudent = await Student.findOne({
                email,
                _id: { $ne: id },
            });

            if (existingStudent) {
                res.status(409).json({
                    success: false,
                    error: 'Jiný student s tímto emailem již existuje',
                });
                return;
            }
        }

        // Aktualizace studenta
        const student = await Student.findByIdAndUpdate(
            id,
            {
                ...(name && { name }),
                ...(className && { class: className }),
                ...(email && { email }),
                ...(subjects && { subjects }),
            },
            {
                new: true, // Vrátí aktualizovaný dokument
                runValidators: true, // Spustí validace
            }
        );

        if (!student) {
            res.status(404).json({
                success: false,
                error: 'Student nebyl nalezen',
            });
            return;
        }

        res.json({
            success: true,
            message: 'Student byl úspěšně aktualizován',
            data: student,
        });
    } catch (error: any) {
        console.error('Error updating student:', error);

        if (error.name === 'ValidationError') {
            res.status(400).json({
                success: false,
                error: 'Chyba validace',
                details: Object.values(error.errors).map((e: any) => e.message),
            });
            return;
        }

        res.status(500).json({
            success: false,
            error: 'Chyba při aktualizaci studenta',
            message: error.message,
        });
    }
});

/**
 * DELETE /api/students/:id
 * Smazání studenta
 */
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        // Validace MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                error: 'Neplatné ID studenta',
            });
            return;
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            res.status(404).json({
                success: false,
                error: 'Student nebyl nalezen',
            });
            return;
        }

        res.json({
            success: true,
            message: 'Student byl úspěšně smazán',
            data: student,
        });
    } catch (error: any) {
        console.error('Error deleting student:', error);
        res.status(500).json({
            success: false,
            error: 'Chyba při mazání studenta',
            message: error.message,
        });
    }
});

export default router;