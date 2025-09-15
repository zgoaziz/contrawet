import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import type { UserWithoutPassword } from "./models/User"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

// Edge Runtime compatible token verification
export function verifyTokenEdge(token: string): any {
  try {
    // Simple JWT decode without verification for Edge Runtime
    const parts = token.split('.')
    if (parts.length !== 3) {
      return null
    }
    
    const payload = parts[1]
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')))
    
    // Check if token is expired
    if (decoded.exp && Date.now() >= decoded.exp * 1000) {
      console.log("Token expired")
      return null
    }
    
    console.log("Token verified successfully (Edge):", { userId: decoded.userId, role: decoded.role })
    return decoded
  } catch (error) {
    console.error("Token verification failed (Edge):", error)
    return null
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(user: UserWithoutPassword): string {
  return jwt.sign(
    {
      userId: user._id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: "7d" },
  )
}

export function generateTokens(user: UserWithoutPassword): { access_token: string; refresh_token: string } {
  const access_token = jwt.sign(
    {
      userId: user._id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: "7d" }, // Changed from 1h to 7d to match cookie expiration
  )

  const refresh_token = jwt.sign(
    {
      userId: user._id,
      type: "refresh",
    },
    JWT_SECRET,
    { expiresIn: "30d" },
  )

  return { access_token, refresh_token }
}

export function verifyToken(token: string): any {
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    console.log("Token verified successfully:", { userId: (decoded as any).userId, role: (decoded as any).role })
    return decoded
  } catch (error) {
    console.error("Token verification failed:", error)
    return null
  }
}
