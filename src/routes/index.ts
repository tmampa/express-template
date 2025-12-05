import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/asyncHandler';

const router = Router();

// Using async handler for Express 5 async error handling
router.get('/', asyncHandler(async (req: Request, res: Response) => {
    res.json({ message: 'Express v5 with TypeScript!' });
}));

router.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

export { router };