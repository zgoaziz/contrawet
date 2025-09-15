import { type NextRequest, NextResponse } from "next/server"
import { findUserByEmail } from "@/lib/db-operations"
import { verifyPassword, generateTokens } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email et mot de passe requis" }, { status: 400 })
    }

    // Find user by email
    const user = await findUserByEmail(email)
    if (!user) {
      return NextResponse.json({ message: "Email ou mot de passe invalide" }, { status: 401 })
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)
    if (!isValidPassword) {
      return NextResponse.json({ message: "Email ou mot de passe invalide" }, { status: 401 })
    }

    const { password: _, ...userWithoutPassword } = user
    const { access_token, refresh_token } = generateTokens(userWithoutPassword)

    // Create response with user data
    const response = NextResponse.json({
      message: "Connexion réussie",
      user: {
        id: userWithoutPassword._id?.toString(),
        email: userWithoutPassword.email,
        full_name: userWithoutPassword.full_name,
        role: userWithoutPassword.role,
      },
    })

    // Set secure HTTP-only cookies
    response.cookies.set("auth_token", access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    response.cookies.set("refresh_token", refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ message: "Erreur interne du serveur" }, { status: 500 })
  }
}
