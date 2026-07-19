import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from 'express';

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ message: err.message, status: err.status });
    return;
  }

  if (err instanceof Error) {
    res.status(500).json({ message: err.message, status: 500 });
    return;
  }

  res.status(500).json({ message: 'Internal server error', status: 500 });
};
