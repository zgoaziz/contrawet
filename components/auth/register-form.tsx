"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, Mail, Lock, Github } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { apiClient } from "@/lib/api"

type UserType = "client" | "agence"

export function RegisterForm() {
  const [step, setStep] = useState(1)
  const [userType, setUserType] = useState<UserType | null>(null)
  const [questionStep, setQuestionStep] = useState(1)
  const [showNextButton, setShowNextButton] = useState(false)
  const [showInput, setShowInput] = useState(false)
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
    userType: "",
    foundUs: "",
    foundUsOther: "",
    hasPhone: false,
    phoneNumber: "",
    hasEmailContact: false,
    emailContact: "",
    companyName: "",
    hasWebsite: false,
    websiteUrl: "",
    wantsMarketingServices: false,
    hasFacebook: false,
    facebookPageName: "",
    facebookEmail: "",
    facebookPassword: "",
    hasInstagram: false,
    instagramUsername: "",
    instagramEmail: "",
    instagramPassword: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Ensure button is visible on final questions
  useEffect(() => {
    if (step === 2) {
      const totalQuestions = getTotalQuestions()
      if (questionStep === totalQuestions) {
        setShowNextButton(true)
      }
    }
  }, [questionStep, step, userType, formData.wantsMarketingServices])

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas")
      return
    }

    if (!formData.acceptTerms) {
      setError("Vous devez accepter les conditions d'utilisation")
      return
    }

    if (formData.password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères")
      return
    }

    setStep(2)
  }

  const getTotalQuestions = () => {
    if (userType === "client") return 4
    if (userType === "agence") {
      let total = 5 // Base questions for agency
      if (formData.wantsMarketingServices) {
        total += 2 // Facebook and Instagram questions
      }
      return total
    }
    return 4
  }

  const handleNextQuestion = () => {
    const totalQuestions = getTotalQuestions()
    if (questionStep < totalQuestions) {
      setQuestionStep(questionStep + 1)
      setShowNextButton(false)
      setShowInput(false)
    } else {
      handleFinalSubmit()
    }
  }

  const handlePreviousQuestion = () => {
    if (questionStep > 1) {
      setQuestionStep(questionStep - 1)
      setShowNextButton(false)
      setShowInput(false)
    } else {
      setStep(1)
    }
  }

  const handleSelection = (field: string, value: string | boolean, autoAdvance = true) => {
    handleInputChange(field, value)
    if (autoAdvance) {
      setTimeout(() => {
        handleNextQuestion()
      }, 300)
    } else {
      setShowNextButton(true)
    }
  }

  const handleUserTypeSelection = (type: UserType) => {
    setUserType(type)
    handleInputChange("userType", type)
    setTimeout(() => {
      handleNextQuestion()
    }, 300)
  }

  const handleYesNoQuestion = (field: string, value: boolean, inputField?: string) => {
    handleInputChange(field, value)
    if (value && inputField) {
      setShowInput(true)
      setShowNextButton(true)
    } else {
      setShowInput(false)
      if (!value) {
        setTimeout(() => {
          handleNextQuestion()
        }, 300)
      }
    }
  }

  const handleFinalSubmit = async () => {
    setIsLoading(true)
    setError("")

    try {
      console.log("=== DEBUG REGISTRATION ===")
      console.log("formData:", formData)
      console.log("userType state:", userType)
      console.log("formData.userType:", formData.userType)

      // Map userType to role
      const roleMap: { [key: string]: string } = {
        client: "client",
        agence: "agence",
      }

      const selectedRole = formData.userType || userType || "client"
      console.log("Selected role:", selectedRole)

      const registrationData = {
        email: formData.email,
        password: formData.password,
        full_name: `${formData.firstName} ${formData.lastName}`.trim(),
        role: roleMap[selectedRole] || "client",
        // Additional data can be stored in user metadata later
      }

      console.log("Sending registration data:", registrationData)
      const response = await apiClient.register(registrationData)

      // Store tokens in localStorage
      localStorage.setItem("access_token", response.access_token)
      localStorage.setItem("refresh_token", response.refresh_token)
      localStorage.setItem("user", JSON.stringify(response.user))

      // Redirect to dashboard based on user role
      const dashboardPath = getDashboardPath(response.user.role)
      router.push(dashboardPath)
    } catch (err: any) {
      setError(err.message || "Une erreur s'est produite lors de la création du compte")
    } finally {
      setIsLoading(false)
    }
  }

  const getDashboardPath = (role: string): string => {
    const rolePaths: { [key: string]: string } = {
      admin: "/admin/dashboard",
      employer: "/employer/dashboard",
      client: "/client/dashboard",
      agence: "/agence/dashboard",
      "employer-agence": "/employer-agence/dashboard",
      freelancer: "/freelancer/dashboard",
      team: "/team/dashboard",
      technicien: "/technicien/dashboard",
    }
    return rolePaths[role] || "/dashboard"
  }

  if (step === 1) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Créer un compte</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Button variant="outline" className="bg-transparent" type="button">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>
            <Button variant="outline" className="bg-transparent" type="button">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Ou</span>
            </div>
          </div>

          <form onSubmit={handleStep1Submit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="Jean"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Dupont"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="pl-10"
                  required
                  minLength={8}
                />
              </div>
              <p className="text-xs text-muted-foreground">Au moins 8 caractères</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={formData.acceptTerms}
                onCheckedChange={(checked) => handleInputChange("acceptTerms", checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm">
                J'accepte les{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  conditions d'utilisation
                </Link>
              </Label>
            </div>

            <Button type="submit" className="w-full">
              Continuer
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Déjà un compte ? </span>
            <Link href="/login" className="text-primary hover:underline">
              Se connecter
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (step === 2) {
    if (questionStep === 1) {
      return (
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl font-bold text-center">
              Question 1/{getTotalQuestions()}: Quel est votre profil ?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button
                variant="outline"
                className="w-full h-16 text-left justify-start bg-transparent"
                onClick={() => handleUserTypeSelection("client")}
              >
                <div>
                  <div className="font-semibold">Client</div>
                  <div className="text-sm text-muted-foreground">Je cherche des services digitaux</div>
                </div>
              </Button>
              <Button
                variant="outline"
                className="w-full h-16 text-left justify-start bg-transparent"
                onClick={() => handleUserTypeSelection("agence")}
              >
                <div>
                  <div className="font-semibold">Agence / Freelance</div>
                  <div className="text-sm text-muted-foreground">Je propose des services digitaux</div>
                </div>
              </Button>
            </div>
            <Button variant="ghost" className="w-full mt-4" onClick={handlePreviousQuestion}>
              Retour
            </Button>
          </CardContent>
        </Card>
      )
    }

    if (userType === "client") {
      if (questionStep === 2) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 2/{getTotalQuestions()}: D'où avez-vous découvert notre application ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["YouTube", "Facebook", "Instagram", "LinkedIn"].map((source) => (
                  <Button
                    key={source}
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    onClick={() => handleSelection("foundUs", source.toLowerCase())}
                  >
                    {source}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    handleInputChange("foundUs", "autre")
                    setShowInput(true)
                    setShowNextButton(true)
                  }}
                >
                  Autre
                </Button>
              </div>

              {showInput && formData.foundUs === "autre" && (
                <div className="mt-4 space-y-2">
                  <Label htmlFor="foundUsOther">Précisez comment vous nous avez trouvé :</Label>
                  <Input
                    id="foundUsOther"
                    type="text"
                    placeholder="Précisez comment vous nous avez trouvé"
                    value={formData.foundUsOther}
                    onChange={(e) => handleInputChange("foundUsOther", e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && formData.foundUsOther.trim()) {
                        handleNextQuestion()
                      }
                    }}
                  />
                </div>
              )}

              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button
                    className="flex-1"
                    onClick={handleNextQuestion}
                    disabled={formData.foundUs === "autre" && !formData.foundUsOther.trim()}
                  >
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      // ... existing code for client questions 3 and 4 ...
      if (questionStep === 3) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 3/{getTotalQuestions()}: Avez-vous un numéro de téléphone ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={formData.hasPhone ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => handleYesNoQuestion("hasPhone", true, "phoneNumber")}
                  >
                    Oui
                  </Button>
                  <Button
                    variant={!formData.hasPhone && formData.hasPhone !== null ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("phoneNumber", "")
                      handleYesNoQuestion("hasPhone", false)
                    }}
                  >
                    Non
                  </Button>
                </div>

                {showInput && formData.hasPhone && (
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Numéro de téléphone</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+216 XX XXX XXX ou +33 X XX XX XX XX"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && formData.phoneNumber.trim()) {
                          handleNextQuestion()
                        }
                      }}
                      pattern="^\+[0-9]{2,3}\s?[0-9\s]{8,15}$"
                    />
                    <p className="text-xs text-muted-foreground">Format: +216, +33, etc.</p>
                  </div>
                )}
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button
                    className="flex-1"
                    onClick={handleNextQuestion}
                    disabled={formData.hasPhone && !formData.phoneNumber.trim()}
                  >
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      if (questionStep === 4) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 4/{getTotalQuestions()}: Quelle est votre adresse email ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={formData.hasEmailContact ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleYesNoQuestion("hasEmailContact", true, "emailContact")
                      setShowNextButton(true)
                    }}
                  >
                    Oui
                  </Button>
                  <Button
                    variant={!formData.hasEmailContact && formData.hasEmailContact !== null ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("emailContact", "")
                      handleYesNoQuestion("hasEmailContact", false)
                      setShowNextButton(true)
                    }}
                  >
                    Non
                  </Button>
                </div>

                {showInput && formData.hasEmailContact && (
                  <div className="space-y-2">
                    <Label htmlFor="emailContact">Adresse email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="emailContact"
                        type="email"
                        placeholder="contact@exemple.com"
                        value={formData.emailContact}
                        onChange={(e) => {
                          handleInputChange("emailContact", e.target.value)
                          setShowNextButton(true)
                        }}
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && formData.emailContact.trim()) {
                            handleFinalSubmit()
                          }
                        }}
                        className="pl-10"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleFinalSubmit}
                  disabled={isLoading || (formData.hasEmailContact && !formData.emailContact.trim())}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Création...
                    </>
                  ) : (
                    "Créer mon compte"
                  )}
                </Button>
              </div>
              {error && (
                <Alert variant="destructive" className="mt-4">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )
      }
    }

    if (userType === "agence") {
      if (questionStep === 2) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 2/{getTotalQuestions()}: Quel est le nom de votre entreprise ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Nom de l'entreprise</Label>
                  <Input
                    id="companyName"
                    type="text"
                    placeholder="Nom de votre entreprise"
                    value={formData.companyName}
                    onChange={(e) => {
                      handleInputChange("companyName", e.target.value)
                      setShowNextButton(e.target.value.trim().length > 0)
                    }}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && formData.companyName.trim()) {
                        handleNextQuestion()
                      }
                    }}
                  />
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button className="flex-1" onClick={handleNextQuestion}>
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      // ... existing code for agency questions 3, 4, and 5 ...
      if (questionStep === 3) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 3/{getTotalQuestions()}: Avez-vous un numéro de téléphone ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={formData.hasPhone ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => handleYesNoQuestion("hasPhone", true, "phoneNumber")}
                  >
                    Oui
                  </Button>
                  <Button
                    variant={!formData.hasPhone && formData.hasPhone !== null ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("phoneNumber", "")
                      handleYesNoQuestion("hasPhone", false)
                    }}
                  >
                    Non
                  </Button>
                </div>

                {showInput && formData.hasPhone && (
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Numéro de téléphone</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+216 XX XXX XXX ou +33 X XX XX XX XX"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && formData.phoneNumber.trim()) {
                          handleNextQuestion()
                        }
                      }}
                      pattern="^\+[0-9]{2,3}\s?[0-9\s]{8,15}$"
                    />
                    <p className="text-xs text-muted-foreground">Format: +216, +33, etc.</p>
                  </div>
                )}
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button
                    className="flex-1"
                    onClick={handleNextQuestion}
                    disabled={formData.hasPhone && !formData.phoneNumber.trim()}
                  >
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      if (questionStep === 4) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 4/{getTotalQuestions()}: Quelle est votre adresse email ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="emailContact">Adresse email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="emailContact"
                      type="email"
                      placeholder="contact@exemple.com"
                      value={formData.emailContact}
                      onChange={(e) => {
                        handleInputChange("emailContact", e.target.value)
                        setShowNextButton(e.target.value.trim().length > 0)
                      }}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && formData.emailContact.trim()) {
                          handleNextQuestion()
                        }
                      }}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button className="flex-1" onClick={handleNextQuestion}>
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      if (questionStep === 5) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 5/{getTotalQuestions()}: Possédez-vous un site web ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={formData.hasWebsite ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => handleYesNoQuestion("hasWebsite", true, "websiteUrl")}
                  >
                    Oui
                  </Button>
                  <Button
                    variant={!formData.hasWebsite && formData.hasWebsite !== null ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("websiteUrl", "")
                      handleYesNoQuestion("hasWebsite", false)
                    }}
                  >
                    Non
                  </Button>
                </div>

                {showInput && formData.hasWebsite && (
                  <div className="space-y-2">
                    <Label htmlFor="websiteUrl">URL du site web</Label>
                    <Input
                      id="websiteUrl"
                      type="url"
                      placeholder="https://votre-site.com"
                      value={formData.websiteUrl}
                      onChange={(e) => handleInputChange("websiteUrl", e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && formData.websiteUrl.trim()) {
                          handleInputChange("wantsMarketingServices", true)
                          handleNextQuestion()
                        }
                      }}
                    />
                  </div>
                )}
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button
                    className="flex-1"
                    onClick={() => {
                      handleInputChange("wantsMarketingServices", true)
                      handleNextQuestion()
                    }}
                    disabled={formData.hasWebsite && !formData.websiteUrl.trim()}
                  >
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      if (questionStep === 6 && formData.wantsMarketingServices) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 6/{getTotalQuestions()}: Avez-vous un compte Facebook ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={formData.hasFacebook ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("hasFacebook", true)
                      setShowInput(true)
                      setShowNextButton(true)
                    }}
                  >
                    Oui
                  </Button>
                  <Button
                    variant={!formData.hasFacebook && formData.hasFacebook !== null ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("hasFacebook", false)
                      handleYesNoQuestion("hasFacebook", false)
                    }}
                  >
                    Non
                  </Button>
                </div>

                {showInput && formData.hasFacebook && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="facebookPageName">Nom de votre page Facebook</Label>
                      <Input
                        id="facebookPageName"
                        type="text"
                        placeholder="Nom de votre page Facebook"
                        value={formData.facebookPageName}
                        onChange={(e) => handleInputChange("facebookPageName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="facebookEmail">Email Facebook</Label>
                      <Input
                        id="facebookEmail"
                        type="email"
                        placeholder="email@facebook.com"
                        value={formData.facebookEmail}
                        onChange={(e) => handleInputChange("facebookEmail", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="facebookPassword">Mot de passe Facebook</Label>
                      <Input
                        id="facebookPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.facebookPassword}
                        onChange={(e) => handleInputChange("facebookPassword", e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        Nous utiliserons ces informations pour gérer votre contenu Facebook si vous le souhaitez. Ce
                        n'est pas obligatoire, juste pour faciliter le travail.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                {showNextButton && (
                  <Button className="flex-1" onClick={handleNextQuestion}>
                    Suivant
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      }

      if (questionStep === 7 && formData.wantsMarketingServices) {
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl font-bold text-center">
                Question 7/{getTotalQuestions()}: Avez-vous un compte Instagram ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={formData.hasInstagram ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("hasInstagram", true)
                      setShowInput(true)
                      setShowNextButton(true)
                    }}
                  >
                    Oui
                  </Button>
                  <Button
                    variant={!formData.hasInstagram && formData.hasInstagram !== null ? "default" : "outline"}
                    className="bg-transparent"
                    onClick={() => {
                      handleInputChange("hasInstagram", false)
                      handleYesNoQuestion("hasInstagram", false)
                    }}
                  >
                    Non
                  </Button>
                </div>

                {showInput && formData.hasInstagram && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="instagramUsername">Nom d'utilisateur Instagram</Label>
                      <Input
                        id="instagramUsername"
                        type="text"
                        placeholder="@votre_username"
                        value={formData.instagramUsername}
                        onChange={(e) => handleInputChange("instagramUsername", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="instagramEmail">Email Instagram</Label>
                      <Input
                        id="instagramEmail"
                        type="email"
                        placeholder="email@instagram.com"
                        value={formData.instagramEmail}
                        onChange={(e) => handleInputChange("instagramEmail", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="instagramPassword">Mot de passe Instagram</Label>
                      <Input
                        id="instagramPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.instagramPassword}
                        onChange={(e) => handleInputChange("instagramPassword", e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        Nous utiliserons ces informations pour gérer votre contenu Instagram si vous le souhaitez. Ce
                        n'est pas obligatoire, juste pour faciliter le travail.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex space-x-2 mt-4">
                <Button variant="ghost" className="flex-1" onClick={handlePreviousQuestion}>
                  Retour
                </Button>
                <Button className="flex-1" onClick={handleFinalSubmit} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Création...
                    </>
                  ) : (
                    "Créer mon compte"
                  )}
                </Button>
              </div>
              {error && (
                <Alert variant="destructive" className="mt-4">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )
      }
    }
  }

  return null
}
