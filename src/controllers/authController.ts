import type { NextFunction, Request, Response } from 'express';
import { loginUser } from '../services/authService';
import { loginSchema } from '../validations/auth';

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const parsed = loginSchema.parse(req.body);
    const result = await loginUser(parsed);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
