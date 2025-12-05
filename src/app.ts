import express, { Application, Request, Response, NextFunction } from 'express';
import { router as indexRouter } from './routes/index';
import { prisma } from './lib/prisma';


const app: Application = express();

// Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', indexRouter);

app.get('/todos', async (req: Request, res: Response) => {
    const users = await prisma.todo.findMany();
    res.json(users);
});

// Async error handling middleware (Express 5 feature)
app.use(async (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: err.message
    });
});

// 404 handler
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: 'Route not found' });
});

export default app;