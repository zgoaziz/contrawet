"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ContractGenerator, type ContractConfig } from "@/components/contract/contract-generator"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { apiClient, type Contract } from "@/lib/api"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

export default function EditContractPage({ params }: { params: { id: string } }) {
  const [contract, setContract] = useState<Contract | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    fetchContract()
  }, [params.id])

  const fetchContract = async () => {
    try {
      const contractData = await apiClient.getContract(params.id)
      setContract(contractData)
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to fetch contract",
        variant: "destructive",
      })
      router.push("/dashboard")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateContract = async (config: ContractConfig) => {
    if (!contract) return

    setIsSaving(true)

    try {
      await apiClient.updateContract(contract._id!, config)
      toast({
        title: "Contract updated",
        description: "Your contract has been updated successfully.",
      })
      router.push("/dashboard")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update contract",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading contract...</p>
        </div>
      </div>
    )
  }

  if (!contract) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Contract not found</p>
          <Link href="/dashboard">
            <Button className="mt-4">Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Edit Contract</h1>
                <p className="text-sm text-muted-foreground">Update your rental contract details</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ContractGenerator initialConfig={contract as ContractConfig} onSave={handleUpdateContract} isEditing={true} />
      </main>
    </div>
  )
}
