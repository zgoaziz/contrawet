"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { apiClient, type Contract } from "@/lib/api"
import { Plus, FileText, Home, Car, Calendar, DollarSign, Trash2, Download, Edit, Search, Printer, Eye } from "lucide-react"
import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { DashboardNavbar } from "@/components/dashboard-navbar"

export default function ClientDashboardPage() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [filteredContracts, setFilteredContracts] = useState<Contract[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<"all" | "house" | "garage">("all")
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    fetchContracts()
  }, [])

  useEffect(() => {
    let filtered = contracts

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (contract) =>
          contract.tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.landlord.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.property.address.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter((contract) => contract.type === filterType)
    }

    setFilteredContracts(filtered)
  }, [contracts, searchTerm, filterType])

  const fetchContracts = async () => {
    try {
      const contractsData = await apiClient.getContracts()
      setContracts(contractsData)
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message || "Impossible de récupérer les contrats",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteContract = async (contractId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce contrat ?")) {
      return
    }

    try {
      await apiClient.deleteContract(contractId)
      setContracts(contracts.filter((contract) => contract._id !== contractId))
      toast({
        title: "Succès",
        description: "Contrat supprimé avec succès",
      })
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message || "Impossible de supprimer le contrat",
        variant: "destructive",
      })
    }
  }

  const handleDownloadContract = async (contract: Contract) => {
    try {
      const response = await fetch("/api/generate-contract?format=pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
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

        toast({
          title: "Succès",
          description: "Contrat téléchargé avec succès",
        })
      } else {
        toast({
          title: "Erreur",
          description: "Impossible de télécharger le contrat",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite",
        variant: "destructive",
      })
    }
  }

  const handlePrintContract = async (contract: Contract) => {
    try {
      const response = await fetch("/api/generate-contract?format=pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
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

        toast({
          title: "Succès",
          description: "Contrat envoyé à l'impression",
        })
      } else {
        toast({
          title: "Erreur",
          description: "Impossible d'imprimer le contrat",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite",
        variant: "destructive",
      })
    }
  }

  const handleViewContract = (contract: Contract) => {
    // Open contract in new tab for viewing
    const contractData = encodeURIComponent(JSON.stringify(contract))
    window.open(`/contract-preview?data=${contractData}`, '_blank')
  }


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Chargement de vos contrats...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <DashboardNavbar 
        title="Tableau de Bord Client" 
        subtitle={`Bienvenue, ${user?.full_name || "Client"}`}
        showNewContract={true}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total des Contrats</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{contracts.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Contrats de Maison</CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{contracts.filter((c) => c.type === "house").length}</div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Contrats de Garage</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{contracts.filter((c) => c.type === "garage").length}</div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher des contrats par locataire, propriétaire ou adresse..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filterType === "all" ? "default" : "outline"}
              onClick={() => setFilterType("all")}
              size="sm"
            >
              Tous
            </Button>
            <Button
              variant={filterType === "house" ? "default" : "outline"}
              onClick={() => setFilterType("house")}
              size="sm"
            >
              <Home className="mr-2 h-4 w-4" />
              Maisons
            </Button>
            <Button
              variant={filterType === "garage" ? "default" : "outline"}
              onClick={() => setFilterType("garage")}
              size="sm"
            >
              <Car className="mr-2 h-4 w-4" />
              Garages
            </Button>
          </div>
        </div>

        {/* Contracts List */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              Vos Contrats{" "}
              {filteredContracts.length !== contracts.length && `(${filteredContracts.length} sur ${contracts.length})`}
            </h2>
          </div>

          {filteredContracts.length === 0 ? (
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2 text-gray-900 dark:text-white">
                  {contracts.length === 0 ? "Aucun contrat pour le moment" : "Aucun contrat ne correspond à votre recherche"}
                </h3>
                <p className="text-muted-foreground text-center mb-6">
                  {contracts.length === 0
                    ? "Commencez par créer votre premier contrat de location"
                    : "Essayez d'ajuster vos termes de recherche ou filtres"}
                </p>
                {contracts.length === 0 && (
                  <Link href="/client/dashboard/new">
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Créer Votre Premier Contrat
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredContracts.map((contract) => (
                <Card key={contract._id} className="hover:shadow-md transition-shadow bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-white">
                          {contract.type === "house" ? <Home className="h-5 w-5" /> : <Car className="h-5 w-5" />}
                          {contract.type === "house" ? "Location de Maison" : "Location de Garage"}
                        </CardTitle>
                        <CardDescription className="mt-1 text-gray-600 dark:text-gray-400">{contract.property.address}</CardDescription>
                      </div>
                      <Badge variant={contract.language === "ar" ? "secondary" : "default"}>
                        {contract.language === "ar" ? "العربية" : "Français"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Locataire:</span>
                        <span className="font-medium">{contract.tenant.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Loyer Mensuel:</span>
                        <span className="font-medium flex items-center">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {contract.terms.rent} DT
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Durée:</span>
                        <span className="font-medium flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {contract.terms.duration}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Créé le:</span>
                        <span>{formatDate(contract.createdAt || new Date().toISOString())}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewContract(contract)}
                        className="w-full"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Voir
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownloadContract(contract)}
                        className="w-full"
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Télécharger
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handlePrintContract(contract)}
                        className="w-full"
                      >
                        <Printer className="h-3 w-3 mr-1" />
                        Imprimer
                      </Button>
                      <Link href={`/dashboard/edit/${contract._id}`} className="w-full">
                        <Button size="sm" variant="outline" className="w-full">
                          <Edit className="h-3 w-3 mr-1" />
                          Modifier
                        </Button>
                      </Link>
                    </div>
                    <div className="mt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteContract(contract._id || "")}
                        className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Supprimer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
