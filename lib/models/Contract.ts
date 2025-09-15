import type { ObjectId } from "mongodb"

export interface Contract {
  _id?: ObjectId
  userId: ObjectId
  type: "house" | "garage"
  language: "fr" | "ar"
  landlord: {
    name: string
    idNumber: string
    idIssueDate: string
    idIssuePlace: string
    address: string
  }
  tenant: {
    name: string
    idNumber: string
    idIssueDate: string
    idIssuePlace: string
    address: string
  }
  property: {
    address: string
    description: string
  }
  terms: {
    startDate: string
    endDate: string
    renewable: boolean
    monthlyRent: number
    annualRent: number
    securityDeposit: number
    paymentDay: number
    annualIncrease: number
  }
  additionalClauses: string
  createdAt: Date
  updatedAt: Date
}
