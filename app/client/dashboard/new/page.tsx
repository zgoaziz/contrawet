"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { Save, Home, Car, HelpCircle, Shield } from "lucide-react"
import { DashboardNavbar } from "@/components/dashboard-navbar"

export default function NewContractPage() {
  const [formData, setFormData] = useState({
    type: "",
    language: "fr",
    // Tenant information
    tenantName: "",
    tenantEmail: "",
    tenantPhone: "",
    tenantAddress: "",
    tenantId: "",
    // Landlord information
    landlordName: "",
    landlordEmail: "",
    landlordPhone: "",
    landlordAddress: "",
    landlordId: "",
    // Property information
    propertyAddress: "",
    propertyType: "",
    // Contract terms
    rent: "",
    deposit: "",
    duration: "",
    startDate: "",
    endDate: "",
    guarantee: false,
    // Additional terms
    additionalTerms: "",
  })

  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  // Function to detect if text contains Arabic characters
  const containsArabic = (text: string): boolean => {
    const arabicRegex = /[\u0600-\u06FF]/
    return arabicRegex.test(text)
  }

  // Function to detect if text contains French/Latin characters
  const containsLatin = (text: string): boolean => {
    const latinRegex = /[a-zA-ZÀ-ÿ]/
    return latinRegex.test(text)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))

    // Auto-detect language based on content
    if (typeof value === "string" && (field === "tenantName" || field === "landlordName" || field === "propertyAddress")) {
      if (containsArabic(value) && !containsLatin(value)) {
        setFormData(prev => ({ ...prev, language: "ar" }))
      } else if (containsLatin(value) && !containsArabic(value)) {
        setFormData(prev => ({ ...prev, language: "fr" }))
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Validate required fields
      if (!formData.type || !formData.tenantName || !formData.landlordName || !formData.propertyAddress) {
        toast({
          title: "Erreur",
          description: "Veuillez remplir tous les champs obligatoires",
          variant: "destructive",
        })
        return
      }

      // Validate language consistency
      const hasArabic = containsArabic(formData.tenantName) || containsArabic(formData.landlordName) || containsArabic(formData.propertyAddress)
      const hasLatin = containsLatin(formData.tenantName) || containsLatin(formData.landlordName) || containsLatin(formData.propertyAddress)
      
      if (hasArabic && hasLatin) {
        toast({
          title: "Erreur de langue",
          description: "Veuillez utiliser soit l'arabe soit le français, pas les deux dans le même contrat",
          variant: "destructive",
        })
        return
      }

      if (hasArabic && formData.language !== "ar") {
        toast({
          title: "Langue détectée",
          description: "Du texte arabe a été détecté. La langue a été automatiquement changée en arabe.",
        })
        setFormData(prev => ({ ...prev, language: "ar" }))
      } else if (hasLatin && formData.language !== "fr") {
        toast({
          title: "Langue détectée", 
          description: "Du texte français a été détecté. La langue a été automatiquement changée en français.",
        })
        setFormData(prev => ({ ...prev, language: "fr" }))
      }

      const contractData = {
        type: formData.type,
        language: formData.language,
        tenant: {
          name: formData.tenantName,
          email: formData.tenantEmail,
          phone: formData.tenantPhone,
          address: formData.tenantAddress,
          id: formData.tenantId,
        },
        landlord: {
          name: formData.landlordName,
          email: formData.landlordEmail,
          phone: formData.landlordPhone,
          address: formData.landlordAddress,
          id: formData.landlordId,
        },
        property: {
          address: formData.propertyAddress,
          type: formData.propertyType,
        },
        terms: {
          rent: formData.rent,
          deposit: formData.deposit,
          duration: formData.duration,
          startDate: formData.startDate,
          endDate: formData.endDate,
          guarantee: formData.guarantee,
        },
        additionalTerms: formData.additionalTerms,
      }

      const response = await fetch("/api/contracts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(contractData),
      })

      if (response.ok) {
        const newContract = await response.json()
        toast({
          title: "Succès",
          description: "Contrat créé avec succès",
        })
        // Redirect to preview page
        const contractData = encodeURIComponent(JSON.stringify(newContract))
        router.push(`/contract-preview?data=${contractData}`)
      } else {
        const error = await response.json()
        toast({
          title: "Erreur",
          description: error.message || "Impossible de créer le contrat",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <DashboardNavbar 
        title="Nouveau Contrat" 
        subtitle="Créer un nouveau contrat de location"
        showNewContract={false}
      />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TooltipProvider>
          <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contract Type */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <Home className="h-5 w-5" />
                Type de Contrat
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Choisissez le type de contrat à créer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Type de Contrat *</Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner le type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="house">
                        <div className="flex items-center gap-2">
                          <Home className="h-4 w-4" />
                          Location de Maison
                        </div>
                      </SelectItem>
                      <SelectItem value="garage">
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4" />
                          Location de Garage
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="language">Langue</Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>La langue du contrat sera automatiquement détectée selon le contenu que vous saisissez. Utilisez soit le français soit l'arabe, pas les deux.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="ar">العربية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tenant Information */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Informations du Locataire</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Détails du locataire</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tenantName">Nom complet *</Label>
                  <Input
                    id="tenantName"
                    value={formData.tenantName}
                    onChange={(e) => handleInputChange("tenantName", e.target.value)}
                    placeholder="Nom du locataire"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tenantEmail">Email</Label>
                  <Input
                    id="tenantEmail"
                    type="email"
                    value={formData.tenantEmail}
                    onChange={(e) => handleInputChange("tenantEmail", e.target.value)}
                    placeholder="email@exemple.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tenantPhone">Téléphone</Label>
                  <Input
                    id="tenantPhone"
                    value={formData.tenantPhone}
                    onChange={(e) => handleInputChange("tenantPhone", e.target.value)}
                    placeholder="+216 XX XXX XXX"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tenantId">CIN/Passeport</Label>
                  <Input
                    id="tenantId"
                    value={formData.tenantId}
                    onChange={(e) => handleInputChange("tenantId", e.target.value)}
                    placeholder="Numéro d'identité"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tenantAddress">Adresse du locataire</Label>
                <Textarea
                  id="tenantAddress"
                  value={formData.tenantAddress}
                  onChange={(e) => handleInputChange("tenantAddress", e.target.value)}
                  placeholder="Adresse complète du locataire"
                />
              </div>
            </CardContent>
          </Card>

          {/* Landlord Information */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Informations du Propriétaire</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Détails du propriétaire</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="landlordName">Nom complet *</Label>
                  <Input
                    id="landlordName"
                    value={formData.landlordName}
                    onChange={(e) => handleInputChange("landlordName", e.target.value)}
                    placeholder="Nom du propriétaire"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landlordEmail">Email</Label>
                  <Input
                    id="landlordEmail"
                    type="email"
                    value={formData.landlordEmail}
                    onChange={(e) => handleInputChange("landlordEmail", e.target.value)}
                    placeholder="email@exemple.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landlordPhone">Téléphone</Label>
                  <Input
                    id="landlordPhone"
                    value={formData.landlordPhone}
                    onChange={(e) => handleInputChange("landlordPhone", e.target.value)}
                    placeholder="+216 XX XXX XXX"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landlordId">CIN/Passeport</Label>
                  <Input
                    id="landlordId"
                    value={formData.landlordId}
                    onChange={(e) => handleInputChange("landlordId", e.target.value)}
                    placeholder="Numéro d'identité"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="landlordAddress">Adresse du propriétaire</Label>
                <Textarea
                  id="landlordAddress"
                  value={formData.landlordAddress}
                  onChange={(e) => handleInputChange("landlordAddress", e.target.value)}
                  placeholder="Adresse complète du propriétaire"
                />
              </div>
            </CardContent>
          </Card>

          {/* Property Information */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Informations du Bien</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Détails du bien à louer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="propertyAddress">Adresse du bien *</Label>
                <Input
                  id="propertyAddress"
                  value={formData.propertyAddress}
                  onChange={(e) => handleInputChange("propertyAddress", e.target.value)}
                  placeholder="Adresse complète du bien"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="propertyType">Type de bien</Label>
                <Input
                  id="propertyType"
                  value={formData.propertyType}
                  onChange={(e) => handleInputChange("propertyType", e.target.value)}
                  placeholder="Appartement, Villa, etc."
                />
              </div>
            </CardContent>
          </Card>

          {/* Contract Terms */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Conditions du Contrat</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Termes et conditions de location</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rent">Loyer mensuel (DT)</Label>
                  <Input
                    id="rent"
                    type="number"
                    value={formData.rent}
                    onChange={(e) => handleInputChange("rent", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="deposit">Caution (DT)</Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Montant de la caution que le locataire doit verser au propriétaire avant l'occupation. Ce montant est généralement remboursé à la fin du contrat si le bien est rendu en bon état.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="deposit"
                    type="number"
                    value={formData.deposit}
                    onChange={(e) => handleInputChange("deposit", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="duration">Durée</Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Durée de validité du contrat (ex: "1 an", "6 mois", "2 ans").</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => handleInputChange("duration", e.target.value)}
                    placeholder="1 an, 6 mois, etc."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">Date de début</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange("startDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">Date de fin</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleInputChange("endDate", e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="guarantee"
                  checked={formData.guarantee}
                  onCheckedChange={(checked) => handleInputChange("guarantee", checked)}
                />
                <div className="flex items-center gap-2">
                  <Label htmlFor="guarantee" className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    الضمان (Garantie)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Cochez si le contrat inclut une garantie pour le bien loué</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="additionalTerms">Conditions supplémentaires</Label>
                <Textarea
                  id="additionalTerms"
                  value={formData.additionalTerms}
                  onChange={(e) => handleInputChange("additionalTerms", e.target.value)}
                  placeholder="Conditions particulières, règles, etc."
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Link href="/client/dashboard">
              <Button type="button" variant="outline">
                Annuler
              </Button>
            </Link>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Création...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Créer le Contrat
                </>
              )}
            </Button>
          </div>
        </form>
        </TooltipProvider>
      </main>
    </div>
  )
}
