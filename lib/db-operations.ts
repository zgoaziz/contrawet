import clientPromise from "./mongodb"
import type { User, UserWithoutPassword } from "./models/User"
import type { Contract } from "./models/Contract"
import { ObjectId } from "mongodb"

export async function createUser(
  userData: Omit<User, "_id" | "createdAt" | "updatedAt">,
): Promise<UserWithoutPassword> {
  try {
    const client = await clientPromise
    const db = client.db("contract_management")

    // Ensure the collection exists
    await db.createCollection("users").catch(() => {
      // Collection might already exist, ignore error
    })

    const user: User = {
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    console.log("Creating user with data:", { ...userData, password: "[HIDDEN]" })
    
    const result = await db.collection("users").insertOne(user)
    console.log("User created successfully with ID:", result.insertedId)

    const { password, ...userWithoutPassword } = user
    return {
      ...userWithoutPassword,
      _id: result.insertedId,
    }
  } catch (error) {
    console.error("Error creating user:", error)
    throw error
  }
}

export async function findUserByEmail(email: string): Promise<User | null> {
  try {
    const client = await clientPromise
    const db = client.db("contract_management")

    console.log("Searching for user with email:", email)
    const user = await db.collection<User>("users").findOne({ email })
    console.log("User found:", user ? "Yes" : "No")
    
    return user
  } catch (error) {
    console.error("Error finding user by email:", error)
    throw error
  }
}

export async function findUserById(userId: string): Promise<UserWithoutPassword | null> {
  const client = await clientPromise
  const db = client.db("contract_management")

  const user = await db.collection<User>("users").findOne({ _id: new ObjectId(userId) })
  if (!user) return null

  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}

export async function createContract(
  contractData: Omit<Contract, "_id" | "createdAt" | "updatedAt">,
): Promise<Contract> {
  const client = await clientPromise
  const db = client.db("contract_management")

  const contract: Contract = {
    ...contractData,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  const result = await db.collection("contracts").insertOne(contract)

  return {
    ...contract,
    _id: result.insertedId,
  }
}

export async function getContractsByUserId(userId: string): Promise<Contract[]> {
  const client = await clientPromise
  const db = client.db("contract_management")

  return await db
    .collection<Contract>("contracts")
    .find({ userId: new ObjectId(userId) })
    .sort({ createdAt: -1 })
    .toArray()
}

export async function getContractById(contractId: string, userId: string): Promise<Contract | null> {
  const client = await clientPromise
  const db = client.db("contract_management")

  return await db.collection<Contract>("contracts").findOne({
    _id: new ObjectId(contractId),
    userId: new ObjectId(userId),
  })
}

export async function updateContract(
  contractId: string,
  userId: string,
  updateData: Partial<Omit<Contract, "_id" | "createdAt" | "updatedAt">>,
): Promise<Contract | null> {
  const client = await clientPromise
  const db = client.db("contract_management")

  const result = await db.collection("contracts").findOneAndUpdate(
    {
      _id: new ObjectId(contractId),
      userId: new ObjectId(userId),
    },
    {
      $set: {
        ...updateData,
        updatedAt: new Date(),
      },
    },
    { returnDocument: "after" },
  )

  return result as Contract | null
}

export async function deleteContract(contractId: string, userId: string): Promise<boolean> {
  const client = await clientPromise
  const db = client.db("contract_management")

  const result = await db.collection("contracts").deleteOne({
    _id: new ObjectId(contractId),
    userId: new ObjectId(userId),
  })

  return result.deletedCount === 1
}

export async function getAllContracts(): Promise<Contract[]> {
  const client = await clientPromise
  const db = client.db("contract_management")

  return await db.collection<Contract>("contracts").find({}).sort({ createdAt: -1 }).toArray()
}
