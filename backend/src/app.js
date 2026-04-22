import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes/index.js';
import { env } from './config/env.js';
import { errorMiddleware } from './middleware/error.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.frontendUrl }));
app.use(morgan('dev'));
app.use(express.json());
app.get('/health', (req, res) => res.json({ ok: true }));
app.use('/api', routes);
app.use(errorMiddleware);

export default app;
