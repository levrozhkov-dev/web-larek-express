import { Request, Response, NextFunction } from 'express';

export default function errorHandler(
  err: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  const { statusCode = 500, message } = err;

  res.status(statusCode).json({
    message: statusCode === 500 ? 'Ошибка сервера' : message,
  });
}
