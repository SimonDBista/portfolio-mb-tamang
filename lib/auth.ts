import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-master-chef-mb-tamang-portfolio-key-2026';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const SCRYPT_SALT = process.env.ADMIN_SALT || 'chefmbtamang2026_salt_987';
const DEFAULT_SCRYPT_HASH = 'a88d8ddf7bd8c376b8b129aeaaabaaeae5c12cd3b3fa1bd94ef817cfb383dc21dd8e5ed7726cecf3bf9791cb7471dd1e639ab5fa8aead538a439db8366971d6b';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || DEFAULT_SCRYPT_HASH;

export interface AdminPayload {
  username: string;
  role: 'admin';
  iat?: number;
  exp?: number;
}

export function hashPassword(password: string): string {
  return crypto.scryptSync(password, SCRYPT_SALT, 64).toString('hex');
}

export async function verifyCredentials(password: string, username?: string): Promise<boolean> {
  if (username && username.trim().toLowerCase() !== ADMIN_USERNAME.toLowerCase()) {
    return false;
  }

  if (ADMIN_PASSWORD_HASH.startsWith('$2')) {
    try {
      return await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
    } catch {
      // fallback
    }
  }

  try {
    const computed = hashPassword(password);
    const target = Buffer.from(ADMIN_PASSWORD_HASH, 'hex');
    const actual = Buffer.from(computed, 'hex');
    if (target.length !== actual.length) return false;
    return crypto.timingSafeEqual(target, actual);
  } catch (err) {
    return false;
  }
}

export function signToken(username: string): string {
  return jwt.sign(
    { username, role: 'admin' },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): AdminPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminPayload;
  } catch (err) {
    return null;
  }
}

export function getAdminSession(): AdminPayload | null {
  const cookieStore = cookies();
  const token = cookieStore.get('chef_admin_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}
