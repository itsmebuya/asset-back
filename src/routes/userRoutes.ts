import { Router } from 'express';
import { list, remove, updateRole } from '../controllers/userController';
import { authenticate, authorize } from '../middlewares/auth';
import { validateBody } from '../middlewares/validate';
import { updateUserRoleSchema } from '../validations/user';

const router = Router();

router.use(authenticate, authorize('ADMIN'));
router.get('/', list);
router.patch('/:id/role', validateBody(updateUserRoleSchema), updateRole);
router.delete('/:id/role', remove);

export default router;
