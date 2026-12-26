import jwt from 'jsonwebtoken';

const JWT_SECRET_ENV = process.env.JWT_SECRET;

if (!JWT_SECRET_ENV) {
  throw new Error('Missing required environment variable: JWT_SECRET');
}

export const JWT_SECRET = JWT_SECRET_ENV;
export const JWT_SECRET_KEY = JWT_SECRET_ENV;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '365d';

export const signToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

export const verifyToken = (token) =>
  jwt.verify(token, JWT_SECRET);
