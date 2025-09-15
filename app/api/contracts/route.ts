import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { createContract, getContractsByUserId } from "@/lib/db-operations"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth_token")?.value

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    const contracts = await getContractsByUserId(decoded.userId)

    return NextResponse.json(contracts)
  } catch (error) {
    console.error("Error fetching contracts:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("auth_token")?.value

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    const contractData = await request.json()

    if (!contractData.landlord?.name || !contractData.tenant?.name || !contractData.property?.address) {
      return NextResponse.json(
        { message: "Missing required fields: landlord name, tenant name, and property address are required" },
        { status: 400 },
      )
    }

    if (!contractData.terms?.startDate || !contractData.terms?.duration || !contractData.terms?.rent) {
      return NextResponse.json(
        { message: "Missing required fields: start date, duration, and rent are required" },
        { status: 400 },
      )
    }

    // Create contract with user ID
    const contract = await createContract({
      ...contractData,
      userId: new ObjectId(decoded.userId),
    })

    return NextResponse.json(contract, { status: 201 })
  } catch (error) {
    console.error("Error creating contract:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
