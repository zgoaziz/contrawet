import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { findUserById } from "@/lib/db-operations"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth_token")?.value
    console.log("[/api/auth/me] Token present:", !!token)

    if (!token) {
      console.log("[/api/auth/me] No token provided")
      return NextResponse.json({ error: "Aucun token fourni" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    console.log("[/api/auth/me] Token decoded:", !!decoded)
    
    if (!decoded) {
      console.log("[/api/auth/me] Token invalid")
      return NextResponse.json({ error: "Token invalide" }, { status: 401 })
    }

    const user = await findUserById(decoded.userId)
    console.log("[/api/auth/me] User found:", !!user)
    
    if (!user) {
      return NextResponse.json({ error: "Utilisateur non trouvé" }, { status: 404 })
    }

    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({ 
      id: userWithoutPassword._id?.toString(),
      email: userWithoutPassword.email,
      full_name: userWithoutPassword.full_name,
      role: userWithoutPassword.role,
    })
  } catch (error) {
    console.error("[/api/auth/me] Auth check error:", error)
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
  }
}
