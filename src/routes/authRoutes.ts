import { Router } from 'express';
import { login } from '../controllers/authController';
import { validateBody } from '../middlewares/validate';
import { loginSchema } from '../validations/auth';

const router = Router();

router.post('/login', validateBody(loginSchema), login);
router.post('/logout', (_req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
});

export default router;
