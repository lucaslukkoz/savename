import express from 'express';
import cors from 'cors';
import nameRoutes from './routes/nameRoutes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/names', nameRoutes);

export default app;
