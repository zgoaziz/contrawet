"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Printer, ArrowLeft, Home, Car, Calendar, DollarSign, User, MapPin, Share2, FileText } from "lucide-react"
import Link from "next/link"
import { formatDate } from "@/lib/utils"
import type { Contract } from "@/lib/api"

export default function ContractPreviewPage() {
  const [contract, setContract] = useState<Contract | null>(null)
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()

  useEffect(() => {
    const contractData = searchParams.get('data')
    if (contractData) {
      try {
        const parsedContract = JSON.parse(decodeURIComponent(contractData))
        setContract(parsedContract)
      } catch (error) {
        console.error('Error parsing contract data:', error)
      }
    }
    setLoading(false)
  }, [searchParams])

  const handleDownload = async () => {
    if (!contract) return

    try {
      const response = await fetch("/api/generate-contract?format=pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(contract),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = `contrat_${contract.type}_${contract.language}_${contract._id}.pdf`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error downloading contract:', error)
    }
  }

  const handlePrint = async () => {
    if (!contract) return

    try {
      const response = await fetch("/api/generate-contract?format=pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(contract),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const printWindow = window.open(url, '_blank')
        if (printWindow) {
          printWindow.onload = () => {
            printWindow.print()
          }
        }
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error printing contract:', error)
    }
  }

  const handleShare = async () => {
    if (!contract) return

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Contrat de ${contract.type === "house" ? "Location de Maison" : "Location de Garage"}`,
          text: `Contrat de location - ${contract.property.address}`,
          url: window.location.href,
        })
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href)
        alert("Lien copié dans le presse-papiers")
      }
    } catch (error) {
      console.error('Error sharing contract:', error)
    }
  }

  const handleGenerateWord = async () => {
    if (!contract) return

    try {
      const response = await fetch("/api/generate-contract?format=docx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(contract),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = `contrat_${contract.type}_${contract.language}_${contract._id}.docx`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error generating Word document:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Chargement du contrat...</p>
        </div>
      </div>
    )
  }

  if (!contract) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Contrat non trouvé</h1>
          <p className="text-muted-foreground mb-6">Le contrat demandé n'a pas pu être chargé.</p>
          <Link href="/client/dashboard">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour au tableau de bord
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/client/dashboard">
                <Button variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Prévisualisation du Contrat</h1>
                <p className="text-sm text-muted-foreground">
                  {contract.type === "house" ? "Location de Maison" : "Location de Garage"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                PDF
              </Button>
              <Button onClick={handleGenerateWord}>
                <FileText className="mr-2 h-4 w-4" />
                Word
              </Button>
              <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Imprimer
              </Button>
              <Button onClick={handleShare} variant="outline">
                <Share2 className="mr-2 h-4 w-4" />
                Partager
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2 text-gray-900 dark:text-white">
                  {contract.type === "house" ? <Home className="h-6 w-6" /> : <Car className="h-6 w-6" />}
                  Contrat de {contract.type === "house" ? "Location de Maison" : "Location de Garage"}
                </CardTitle>
                <p className="text-muted-foreground mt-2">{contract.property.address}</p>
              </div>
              <Badge variant={contract.language === "ar" ? "secondary" : "default"}>
                {contract.language === "ar" ? "العربية" : "Français"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Property Information */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <MapPin className="h-5 w-5" />
                Informations sur le Bien
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Adresse</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.property.address}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type de bien</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.property.type || "Non spécifié"}</p>
                </div>
              </div>
            </div>

            {/* Landlord Information */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="h-5 w-5" />
                Informations du Propriétaire
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Nom</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.landlord.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.landlord.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Téléphone</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.landlord.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Adresse</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.landlord.address}</p>
                </div>
              </div>
            </div>

            {/* Tenant Information */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="h-5 w-5" />
                Informations du Locataire
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Nom</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.tenant.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.tenant.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Téléphone</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.tenant.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Adresse</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.tenant.address}</p>
                </div>
              </div>
            </div>

            {/* Contract Terms */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <Calendar className="h-5 w-5" />
                Conditions du Contrat
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Date de début</p>
                  <p className="font-medium text-gray-900 dark:text-white">{formatDate(contract.terms.startDate)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Durée</p>
                  <p className="font-medium text-gray-900 dark:text-white">{contract.terms.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Loyer mensuel</p>
                  <p className="font-medium flex items-center text-gray-900 dark:text-white">
                    <DollarSign className="h-4 w-4 mr-1" />
                    {contract.terms.rent} DT
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Caution</p>
                  <p className="font-medium flex items-center text-gray-900 dark:text-white">
                    <DollarSign className="h-4 w-4 mr-1" />
                    {contract.terms.deposit} DT
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jour de paiement</p>
                  <p className="font-medium text-gray-900 dark:text-white">Le {contract.terms.paymentDay || "1er"} de chaque mois</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Garantie</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {contract.terms.guarantee ? "✅ Incluse" : "❌ Non incluse"}
                  </p>
                </div>
              </div>
            </div>

            {/* Contract Details */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Détails du Contrat</h3>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Créé le:</p>
                <p className="font-medium text-gray-900 dark:text-white">{formatDate(contract.createdAt || new Date().toISOString())}</p>
                {contract.updatedAt && (
                  <>
                    <p className="text-sm text-muted-foreground mb-2 mt-4">Modifié le:</p>
                    <p className="font-medium text-gray-900 dark:text-white">{formatDate(contract.updatedAt)}</p>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
