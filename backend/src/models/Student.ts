import mongoose, { Document, Schema } from 'mongoose';

/**
 * Interface pro předmět a známku
 */
export interface ISubject {
    subject: string;
    grade: number;
}

/**
 * Interface pro Student dokument
 */
export interface IStudent extends Document {
    name: string;
    class: string;
    email: string;
    subjects: ISubject[];
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Schema pro předmět
 */
const SubjectSchema = new Schema<ISubject>(
    {
        subject: {
            type: String,
            required: [true, 'Název předmětu je povinný'],
            trim: true,
        },
        grade: {
            type: Number,
            required: [true, 'Známka je povinná'],
            min: [1, 'Známka musí být mezi 1 a 5'],
            max: [5, 'Známka musí být mezi 1 a 5'],
        },
    },
    { _id: false }
);

/**
 * Schema pro Student
 */
const StudentSchema = new Schema<IStudent>(
    {
        name: {
            type: String,
            required: [true, 'Jméno studenta je povinné'],
            trim: true,
            minlength: [2, 'Jméno musí mít alespoň 2 znaky'],
            maxlength: [100, 'Jméno může mít maximálně 100 znaků'],
        },
        class: {
            type: String,
            required: [true, 'Třída je povinná'],
            trim: true,
            match: [/^[0-9]{1}\.[A-Z]$/, 'Třída musí být ve formátu např. 4.A'],
        },
        email: {
            type: String,
            required: [true, 'Email je povinný'],
            trim: true,
            lowercase: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Zadejte platný email',
            ],
        },
        subjects: {
            type: [SubjectSchema],
            default: [],
        },
    },
    {
        timestamps: true, // Automaticky přidá createdAt a updatedAt
        toJSON: {
            virtuals: true,
            transform: function (_doc: any, ret: any) {
                ret.id = ret._id;
                delete ret._id;
                delete ret.__v;
                return ret;
            },
        },
    }
);

/**
 * Virtual property pro výpočet průměrné známky
 */
StudentSchema.virtual('averageGrade').get(function (this: IStudent) {
    if (!this.subjects || this.subjects.length === 0) {
        return null;
    }

    const sum = this.subjects.reduce((acc, curr) => acc + curr.grade, 0);
    return Math.round((sum / this.subjects.length) * 100) / 100;
});

/**
 * Index pro rychlejší vyhledávání
 */
StudentSchema.index({ name: 'text' });
StudentSchema.index({ class: 1 });
StudentSchema.index({ email: 1 }, { unique: true });

/**
 * Model pro Student
 */
const Student = mongoose.model<IStudent>('Student', StudentSchema);

export default Student;