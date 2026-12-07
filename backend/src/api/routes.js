import express from 'express';
import authRoutes from './auth/routes/auth.routes.js';
import questionsRoutes from './question/routes/question.routes.js'
import answerRoutes from './answer/routes/answer.routes.js'
import ragRoutes from './rag/routes/rag.routes.js';


export const mainRouter = express.Router();

// Authentication routes
mainRouter.use('/auth', authRoutes);

//  /api/questions
mainRouter.use('/questions', questionsRoutes);

//  /api/answer
mainRouter.use('/answers', answerRoutes);

//  /api/rag
mainRouter.use('/rag', ragRoutes);
