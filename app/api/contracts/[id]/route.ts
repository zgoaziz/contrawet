import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { getContractById, deleteContract, updateContract } from "@/lib/db-operations"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    const contract = await getContractById(params.id, decoded.userId)

    if (!contract) {
      return NextResponse.json({ message: "Contract not found" }, { status: 404 })
    }

    return NextResponse.json(contract)
  } catch (error) {
    console.error("Error fetching contract:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    const updateData = await request.json()

    const updatedContract = await updateContract(params.id, decoded.userId, updateData)

    if (!updatedContract) {
      return NextResponse.json({ message: "Contract not found" }, { status: 404 })
    }

    return NextResponse.json(updatedContract)
  } catch (error) {
    console.error("Error updating contract:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    const deleted = await deleteContract(params.id, decoded.userId)

    if (!deleted) {
      return NextResponse.json({ message: "Contract not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Contract deleted successfully" })
  } catch (error) {
    console.error("Error deleting contract:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
