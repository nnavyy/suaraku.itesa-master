import jwt from 'jsonwebtoken'

const SECRET_KEY = process.env.JWT_SECRET || 'suaraku-rahasia'

export function signJwt(payload: object) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: '7d' })
}

export function verifyJwt(token: string) {
  try {
    return jwt.verify(token, SECRET_KEY)
  } catch {
    return null
  }
}
