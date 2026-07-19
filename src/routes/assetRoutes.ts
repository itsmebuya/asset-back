import { Router } from 'express';
import {
  create,
  getById,
  list,
  remove,
  update,
} from '../controllers/assetController';
import { authenticate, authorize } from '../middlewares/auth';
import { validateBody } from '../middlewares/validate';
import { assetCreateSchema, assetUpdateSchema } from '../validations/asset';

const router = Router();

router.use(authenticate);
router.get('/', authorize('ADMIN', 'MANAGER', 'USER'), list);
router.get('/:id', authorize('ADMIN', 'MANAGER', 'USER'), getById);
router.post(
  '/',
  authorize('ADMIN', 'MANAGER'),
  validateBody(assetCreateSchema),
  create,
);
router.put(
  '/:id',
  authorize('ADMIN', 'MANAGER'),
  validateBody(assetUpdateSchema),
  update,
);
router.delete('/:id', authorize('ADMIN'), remove);

export default router;
