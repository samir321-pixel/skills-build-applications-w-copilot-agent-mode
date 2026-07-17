import express from 'express';
// scaffold: ensure backend scaffold present on build-octofit-app branch
import usersRouter from './routes/users';
import teamsRouter from './routes/teams';
import activitiesRouter from './routes/activities';
import leaderboardRouter from './routes/leaderboard';
import workoutsRouter from './routes/workouts';
import cors from 'cors';
import dotenv from 'dotenv';
import './config/database';

dotenv.config();

const app = express();

const port = process.env.PORT || 8000;

// Codespaces-aware API URL: prefer Codespaces preview, fallback to localhost
if (process.env.CODESPACE_NAME && !process.env.API_URL) {
  process.env.API_URL = `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`;
} else if (!process.env.API_URL) {
  process.env.API_URL = `http://localhost:${port}`;
}

app.use(cors());
app.use(express.json());

// register API routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

export default app;
app.get('/', (req, res) => {
  res.send('OctoFit Tracker API is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log('API_URL =', process.env.API_URL);
});
