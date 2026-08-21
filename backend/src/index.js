import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/dbconfig.js';
import v1Router from './routes/index.js';

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

connectDB();

app.use('/api/v1', v1Router);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
