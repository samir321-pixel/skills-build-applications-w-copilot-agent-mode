import { Router, Request, Response } from 'express';
import Leaderboard from '../models/leaderboard.model';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const entries = await Leaderboard.find().populate('user').sort({ score: -1 }).lean();
  res.json(entries);
});

export default router;
