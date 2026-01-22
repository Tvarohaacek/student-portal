import express, { Application, Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import studentRoutes from './routes/students';

/**
 * Hlavní Express aplikace
 */
class App {
    public app: Application;
    private port: number;
    private mongoUri: string;

    constructor() {
        this.app = express();
        this.port = parseInt(process.env.PORT || '3000');
        this.mongoUri = process.env.MONGODB_URI || 'mongodb://mongo:27017/school_db';

        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }

    /**
     * Inicializace middlewares
     */
    private initializeMiddlewares(): void {
        // CORS - povolení requestů z frontendu
        this.app.use(cors({
            origin: '*',
            credentials: true,
        }));

        // JSON parser
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        // Request logging
        this.app.use((req: Request, _res: Response, next: NextFunction) => {
            console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
            next();
        });
    }

    /**
     * Inicializace routes
     */
    private initializeRoutes(): void {
        // Health check endpoint
        this.app.get('/health', (_req: Request, res: Response) => {
            res.json({
                status: 'OK',
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
            });
        });

        // API routes
        this.app.use('/api/students', studentRoutes);

        // 404 handler
        this.app.use((req: Request, res: Response) => {
            res.status(404).json({
                success: false,
                error: 'Endpoint nebyl nalezen',
                path: req.path,
            });
        });
    }

    /**
     * Error handling middleware
     */
    private initializeErrorHandling(): void {
        this.app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
            console.error('Error:', err);
            res.status(500).json({
                success: false,
                error: 'Interní chyba serveru',
                message: process.env.NODE_ENV === 'development' ? err.message : undefined,
            });
        });
    }

    /**
     * Připojení k MongoDB
     */
    private async connectToDatabase(): Promise<void> {
        try {
            console.log('🔄 Připojování k MongoDB...');
            console.log(`📍 URI: ${this.mongoUri}`);

            await mongoose.connect(this.mongoUri, {
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
            });

            console.log('✅ MongoDB připojena úspěšně');

            // Error handling pro MongoDB
            mongoose.connection.on('error', (error) => {
                console.error('❌ MongoDB chyba:', error);
            });

            mongoose.connection.on('disconnected', () => {
                console.log('⚠️  MongoDB odpojena');
            });

        } catch (error) {
            console.error('❌ Chyba při připojování k MongoDB:', error);
            process.exit(1);
        }
    }

    /**
     * Spuštění serveru
     */
    public async start(): Promise<void> {
        try {
            // Připojení k databázi
            await this.connectToDatabase();

            // Spuštění serveru
            this.app.listen(this.port, () => {
                console.log('🚀 Server běží');
                console.log(`📡 Port: ${this.port}`);
                console.log(`🌍 URL: http://localhost:${this.port}`);
                console.log(`💚 Prostředí: ${process.env.NODE_ENV || 'development'}`);
                console.log('');
                console.log('📚 Dostupné endpointy:');
                console.log(`   GET    /health`);
                console.log(`   GET    /api/students`);
                console.log(`   GET    /api/students/:id`);
                console.log(`   POST   /api/students`);
                console.log(`   PUT    /api/students/:id`);
                console.log(`   DELETE /api/students/:id`);
            });

        } catch (error) {
            console.error('❌ Chyba při spuštění serveru:', error);
            process.exit(1);
        }
    }

    /**
     * Graceful shutdown
     */
    public async shutdown(): Promise<void> {
        console.log('🛑 Ukončování serveru...');

        try {
            await mongoose.connection.close();
            console.log('✅ MongoDB odpojeno');
            process.exit(0);
        } catch (error) {
            console.error('❌ Chyba při ukončování:', error);
            process.exit(1);
        }
    }
}

// Vytvoření a spuštění aplikace
const app = new App();
app.start();

// Graceful shutdown při ukončení procesu
process.on('SIGTERM', () => app.shutdown());
process.on('SIGINT', () => app.shutdown());

export default app;