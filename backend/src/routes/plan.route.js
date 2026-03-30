import express from 'express'
const router = express.Router()
import * as planController from '../controllers/plan.controller.js'
import { authMiddleware } from '../middleware/auth.middleware.js'


router.get('/generate', authMiddleware, planController.createPlan)
router.post('/profile', authMiddleware, planController.createProfile);


export default router