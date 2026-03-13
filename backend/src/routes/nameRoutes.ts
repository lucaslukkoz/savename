import { Router } from 'express';
import { createName } from '../controllers/nameController';

const router = Router();

router.post('/', createName);

export default router;
