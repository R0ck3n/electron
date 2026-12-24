import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

export function createSalt(): string {
  return randomBytes(16).toString('hex')
}

export function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64, { p: 5 }).toString('hex')
}

export function verifyPassword(password: string, salt: string, hash: string): boolean {
  const attempt = hashPassword(password, salt)
  return timingSafeEqual(Buffer.from(attempt, 'hex'), Buffer.from(hash, 'hex'))
}
