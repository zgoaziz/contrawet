"use client"

import { useState } from "react"
import { ContractForm } from "@/components/contract/contract-form"
import { ContractPreview } from "@/components/contract/contract-preview"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, Eye, Download, FileText, Save } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

export type ContractConfig = {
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
}

const defaultConfig: ContractConfig = {
  type: "house",
  language: "fr",
  landlord: {
    name: "",
    idNumber: "",
    idIssueDate: "",
    idIssuePlace: "",
    address: "",
  },
  tenant: {
    name: "",
    idNumber: "",
    idIssueDate: "",
    idIssuePlace: "",
    address: "",
  },
  property: {
    address: "",
    description: "",
  },
  terms: {
    startDate: "",
    endDate: "",
    renewable: true,
    monthlyRent: 0,
    annualRent: 0,
    securityDeposit: 0,
    paymentDay: 1,
    annualIncrease: 5,
  },
  additionalClauses: "",
}

export function ContractGenerator({ onSave }: { onSave?: (config: ContractConfig) => Promise<void> }) {
  const [config, setConfig] = useState<ContractConfig>(defaultConfig)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()
  const { language, setLanguage } = useLanguage()

  const handleConfigChange = (newConfig: Partial<ContractConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }))
  }

  const handleLandlordChange = (field: string, value: string) => {
    setConfig((prev) => ({
      ...prev,
      landlord: {
        ...prev.landlord,
        [field]: value,
      },
    }))
  }

  const handleTenantChange = (field: string, value: string) => {
    setConfig((prev) => ({
      ...prev,
      tenant: {
        ...prev.tenant,
        [field]: value,
      },
    }))
  }

  const handlePropertyChange = (field: string, value: string) => {
    setConfig((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        [field]: value,
      },
    }))
  }

  const handleTermsChange = (field: string, value: string | number | boolean) => {
    setConfig((prev) => ({
      ...prev,
      terms: {
        ...prev.terms,
        [field]: value,
      },
    }))
  }

  const handleLanguageChange = (lang: "fr" | "ar") => {
    setConfig((prev) => ({
      ...prev,
      language: lang,
    }))
    // Also update the app language
    setLanguage(lang)
  }

  const validateConfig = () => {
    if (!config.landlord.name || !config.tenant.name) {
      toast({
        title: "Missing information",
        description: "Please enter landlord and tenant names.",
        variant: "destructive",
      })
      return false
    }

    if (!config.property.address) {
      toast({
        title: "Missing information",
        description: "Please enter the property address.",
        variant: "destructive",
      })
      return false
    }

    if (!config.terms.startDate || !config.terms.endDate) {
      toast({
        title: "Missing information",
        description: "Please enter the contract start and end dates.",
        variant: "destructive",
      })
      return false
    }

    if (config.terms.monthlyRent <= 0) {
      toast({
        title: "Invalid rent amount",
        description: "Please enter a valid monthly rent amount.",
        variant: "destructive",
      })
      return false
    }

    return true
  }

  const generateContract = async (format: "pdf" | "docx") => {
    if (!validateConfig()) {
      return
    }

    try {
      setIsGenerating(true)

      const response = await fetch(`/api/generate-contract?format=${format}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(config),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate contract")
      }

      // Get the blob from the response
      const blob = await response.blob()

      // Create a URL for the blob
      const url = window.URL.createObjectURL(blob)

      // Create a link element
      const link = document.createElement("a")
      link.href = url
      link.download = `rental_contract_${config.type}_${config.language}.${format}`

      // Append the link to the body
      document.body.appendChild(link)

      // Click the link to start the download
      link.click()

      // Remove the link from the body
      document.body.removeChild(link)

      // Revoke the URL to free up memory
      window.URL.revokeObjectURL(url)

      toast({
        title: "Contract generated successfully!",
        description: `Your contract has been downloaded as a ${format.toUpperCase()} file.`,
      })
    } catch (error) {
      console.error("Error generating contract:", error)
      toast({
        title: "Error generating contract",
        description:
          error instanceof Error ? error.message : "There was a problem generating your contract. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const saveContract = async () => {
    if (!validateConfig()) {
      return
    }

    if (!onSave) {
      toast({
        title: "Save not available",
        description: "Save functionality is not available in this context.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)
    try {
      await onSave(config)
    } catch (error) {
      console.error("Error saving contract:", error)
      toast({
        title: "Error saving contract",
        description: "There was a problem saving your contract. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-card rounded-lg shadow-lg p-6 border">
        <ContractForm
          config={config}
          onConfigChange={handleConfigChange}
          onLandlordChange={handleLandlordChange}
          onTenantChange={handleTenantChange}
          onPropertyChange={handlePropertyChange}
          onTermsChange={handleTermsChange}
          onLanguageChange={handleLanguageChange}
        />
        <div className="mt-6 space-y-4">
          {onSave && (
            <Button
              onClick={saveContract}
              disabled={isSaving || isGenerating}
              className="w-full"
              size="lg"
              variant="default"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving Contract...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Contract
                </>
              )}
            </Button>
          )}

          <div className="flex gap-4">
            <Button
              onClick={() => generateContract("pdf")}
              disabled={isGenerating || isSaving}
              className="flex-1"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating PDF...
                </>
              ) : (
                <>
                  <FileText className="mr-2 h-4 w-4" />
                  Download as PDF
                </>
              )}
            </Button>
            <Button
              onClick={() => generateContract("docx")}
              disabled={isGenerating || isSaving}
              className="flex-1"
              size="lg"
              variant="outline"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Word...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download as Word
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
      <div className="bg-card rounded-lg shadow-lg border overflow-hidden">
        <Tabs defaultValue="preview">
          <div className="flex justify-between items-center px-4 py-2 border-b">
            <h3 className="font-semibold">Contract Preview</h3>
            <TabsList>
              <TabsTrigger value="preview">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="preview" className="p-0 border-0">
            <ContractPreview config={config} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
