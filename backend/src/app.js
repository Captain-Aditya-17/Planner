import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRoutes from './routes/user.route.js';
import planRoutes from './routes/plan.route.js'

const app = express();
app.use(cookieParser());

app.use(cors(
    {
        origin: "http://localhost:5173",
        credentials: true,
     }
));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', userRoutes);
app.use('/api/plan', planRoutes)


export default app;