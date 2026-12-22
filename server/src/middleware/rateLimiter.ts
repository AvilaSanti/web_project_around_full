import { rateLimit } from 'express-rate-limit';

export const signinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    success: false,
    data: null,
    error: {
      message: 'Has realizado demasiados intentos de inicio de sesión. Por favor, Inténtalo de nuevo más tarde.',
    },
  },
});

export const signupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    success: false,
    data: null,
    error: {
      message: 'Has realizado demasiados intentos de registro. Por favor, inténtalo de nuevo más tarde.',
    },
  },
});