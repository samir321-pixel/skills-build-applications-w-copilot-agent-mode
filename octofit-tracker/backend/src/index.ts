import express from 'express';
// scaffold: ensure backend scaffold present on build-octofit-app branch
import cors from 'cors';
import dotenv from 'dotenv';
import './config/database';

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('OctoFit Tracker API is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
