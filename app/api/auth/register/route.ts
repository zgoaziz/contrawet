import { type NextRequest, NextResponse } from "next/server"
import { createUser, findUserByEmail } from "@/lib/db-operations"
import { hashPassword, generateTokens } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const { full_name, email, password, role } = await request.json()
    
    console.log("Registration attempt for:", { email, full_name, role })

    if (!full_name || !email || !password || !role) {
      console.log("Missing required fields:", { full_name: !!full_name, email: !!email, password: !!password, role: !!role })
      return NextResponse.json({ message: "Full name, email, password, and role are required" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ message: "Password must be at least 8 characters long" }, { status: 400 })
    }

    // Check if user already exists
    console.log("Checking if user already exists...")
    const existingUser = await findUserByEmail(email)
    if (existingUser) {
      console.log("User already exists")
      return NextResponse.json({ message: "User with this email already exists" }, { status: 409 })
    }

    // Hash password
    console.log("Hashing password...")
    const hashedPassword = await hashPassword(password)

    console.log("Creating user...")
    const user = await createUser({
      full_name,
      email,
      password: hashedPassword,
      role,
    })
    console.log("User created successfully")

    const { password: _, ...userWithoutPassword } = user as any
    const { access_token, refresh_token } = generateTokens(userWithoutPassword)

    return NextResponse.json(
      {
        access_token,
        refresh_token,
        user: {
          id: userWithoutPassword._id?.toString(),
          email: userWithoutPassword.email,
          full_name: userWithoutPassword.full_name,
          role: userWithoutPassword.role,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
