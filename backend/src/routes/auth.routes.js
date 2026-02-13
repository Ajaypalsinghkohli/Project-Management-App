import express from 'express';
import { register, login, getUserDetails } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.js';
import { validateRegister, validateLogin } from '../middleware/validator.js';

const router = express.Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.get('/userinfo', protect, getUserDetails);

export default router;