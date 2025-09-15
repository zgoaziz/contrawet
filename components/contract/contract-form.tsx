"use client"

import type { ContractConfig } from "@/components/contract/contract-generator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { User, Home, FileText, Settings } from "lucide-react"
import { RTLWrapper } from "@/components/shared/rtl-wrapper"

interface ContractFormProps {
  config: ContractConfig
  onConfigChange: (config: Partial<ContractConfig>) => void
  onLandlordChange: (field: string, value: string) => void
  onTenantChange: (field: string, value: string) => void
  onPropertyChange: (field: string, value: string) => void
  onTermsChange: (field: string, value: string | number | boolean) => void
  onLanguageChange: (language: "fr" | "ar") => void
}

export function ContractForm({
  config,
  onConfigChange,
  onLandlordChange,
  onTenantChange,
  onPropertyChange,
  onTermsChange,
  onLanguageChange,
}: ContractFormProps) {
  const isRTL = config.language === "ar"

  return (
    <RTLWrapper isRTL={isRTL}>
      <Tabs defaultValue="type">
        <TabsList className="grid grid-cols-5 mb-6">
          <TabsTrigger value="type">
            <Settings className="h-4 w-4 mr-2" />
            {isRTL ? "النوع" : "Type"}
          </TabsTrigger>
          <TabsTrigger value="landlord">
            <User className="h-4 w-4 mr-2" />
            {isRTL ? "المؤجر" : "Landlord"}
          </TabsTrigger>
          <TabsTrigger value="tenant">
            <User className="h-4 w-4 mr-2" />
            {isRTL ? "المستأجر" : "Tenant"}
          </TabsTrigger>
          <TabsTrigger value="property">
            <Home className="h-4 w-4 mr-2" />
            {isRTL ? "العقار" : "Property"}
          </TabsTrigger>
          <TabsTrigger value="terms">
            <FileText className="h-4 w-4 mr-2" />
            {isRTL ? "الشروط" : "Terms"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="type" className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{isRTL ? "نوع العقد" : "Contract Type"}</Label>
              <RadioGroup
                value={config.type}
                onValueChange={(value) => onConfigChange({ type: value as "house" | "garage" })}
                className="flex flex-col space-y-1"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="house" id="house" />
                  <Label htmlFor="house">{isRTL ? "سكن" : "House"}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="garage" id="garage" />
                  <Label htmlFor="garage">{isRTL ? "مرآب" : "Garage"}</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>{isRTL ? "لغة العقد" : "Contract Language"}</Label>
              <RadioGroup
                value={config.language}
                onValueChange={(value) => onLanguageChange(value as "fr" | "ar")}
                className="flex flex-col space-y-1"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fr" id="french" />
                  <Label htmlFor="french">Français</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="ar" id="arabic" />
                  <Label htmlFor="arabic">العربية</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="landlord" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="landlordName">{isRTL ? "اسم المؤجر" : "Landlord Name"}</Label>
            <Input
              id="landlordName"
              value={config.landlord.name}
              onChange={(e) => onLandlordChange("name", e.target.value)}
              placeholder={isRTL ? "الاسم الكامل" : "Full name"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="landlordIdNumber">{isRTL ? "رقم بطاقة التعريف" : "ID Number"}</Label>
            <Input
              id="landlordIdNumber"
              value={config.landlord.idNumber}
              onChange={(e) => onLandlordChange("idNumber", e.target.value)}
              placeholder={isRTL ? "رقم بطاقة التعريف الوطنية" : "National ID number"}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="landlordIdIssueDate">{isRTL ? "تاريخ إصدار البطاقة" : "ID Issue Date"}</Label>
              <Input
                id="landlordIdIssueDate"
                type="date"
                value={config.landlord.idIssueDate}
                onChange={(e) => onLandlordChange("idIssueDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="landlordIdIssuePlace">{isRTL ? "مكان إصدار البطاقة" : "ID Issue Place"}</Label>
              <Input
                id="landlordIdIssuePlace"
                value={config.landlord.idIssuePlace}
                onChange={(e) => onLandlordChange("idIssuePlace", e.target.value)}
                placeholder={isRTL ? "المدينة" : "City"}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="landlordAddress">{isRTL ? "عنوان المؤجر" : "Landlord Address"}</Label>
            <Input
              id="landlordAddress"
              value={config.landlord.address}
              onChange={(e) => onLandlordChange("address", e.target.value)}
              placeholder={isRTL ? "العنوان الكامل" : "Full address"}
            />
          </div>
        </TabsContent>

        <TabsContent value="tenant" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tenantName">{isRTL ? "اسم المستأجر" : "Tenant Name"}</Label>
            <Input
              id="tenantName"
              value={config.tenant.name}
              onChange={(e) => onTenantChange("name", e.target.value)}
              placeholder={isRTL ? "الاسم الكامل" : "Full name"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tenantIdNumber">{isRTL ? "رقم بطاقة التعريف" : "ID Number"}</Label>
            <Input
              id="tenantIdNumber"
              value={config.tenant.idNumber}
              onChange={(e) => onTenantChange("idNumber", e.target.value)}
              placeholder={isRTL ? "رقم بطاقة التعريف الوطنية" : "National ID number"}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tenantIdIssueDate">{isRTL ? "تاريخ إصدار البطاقة" : "ID Issue Date"}</Label>
              <Input
                id="tenantIdIssueDate"
                type="date"
                value={config.tenant.idIssueDate}
                onChange={(e) => onTenantChange("idIssueDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tenantIdIssuePlace">{isRTL ? "مكان إصدار البطاقة" : "ID Issue Place"}</Label>
              <Input
                id="tenantIdIssuePlace"
                value={config.tenant.idIssuePlace}
                onChange={(e) => onTenantChange("idIssuePlace", e.target.value)}
                placeholder={isRTL ? "المدينة" : "City"}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tenantAddress">{isRTL ? "عنوان المستأجر" : "Tenant Address"}</Label>
            <Input
              id="tenantAddress"
              value={config.tenant.address}
              onChange={(e) => onTenantChange("address", e.target.value)}
              placeholder={isRTL ? "العنوان الكامل" : "Full address"}
            />
          </div>
        </TabsContent>

        <TabsContent value="property" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="propertyAddress">{isRTL ? "عنوان العقار" : "Property Address"}</Label>
            <Input
              id="propertyAddress"
              value={config.property.address}
              onChange={(e) => onPropertyChange("address", e.target.value)}
              placeholder={isRTL ? "العنوان الكامل للعقار" : "Full property address"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="propertyDescription">{isRTL ? "وصف العقار" : "Property Description"}</Label>
            <Textarea
              id="propertyDescription"
              value={config.property.description}
              onChange={(e) => onPropertyChange("description", e.target.value)}
              placeholder={isRTL ? "وصف تفصيلي للعقار" : "Detailed property description"}
              rows={4}
            />
          </div>
        </TabsContent>

        <TabsContent value="terms" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">{isRTL ? "تاريخ بداية العقد" : "Start Date"}</Label>
              <Input
                id="startDate"
                type="date"
                value={config.terms.startDate}
                onChange={(e) => onTermsChange("startDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">{isRTL ? "تاريخ نهاية العقد" : "End Date"}</Label>
              <Input
                id="endDate"
                type="date"
                value={config.terms.endDate}
                onChange={(e) => onTermsChange("endDate", e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="renewable"
              checked={config.terms.renewable}
              onCheckedChange={(checked) => onTermsChange("renewable", checked)}
            />
            <Label htmlFor="renewable">{isRTL ? "قابل للتجديد" : "Renewable"}</Label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="monthlyRent">{isRTL ? "الإيجار الشهري" : "Monthly Rent"}</Label>
              <Input
                id="monthlyRent"
                type="number"
                value={config.terms.monthlyRent}
                onChange={(e) => {
                  const value = Number.parseFloat(e.target.value)
                  onTermsChange("monthlyRent", value)
                  onTermsChange("annualRent", value * 12)
                }}
                placeholder={isRTL ? "المبلغ بالدينار" : "Amount in currency"}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="annualRent">{isRTL ? "الإيجار السنوي" : "Annual Rent"}</Label>
              <Input
                id="annualRent"
                type="number"
                value={config.terms.annualRent}
                onChange={(e) => {
                  const value = Number.parseFloat(e.target.value)
                  onTermsChange("annualRent", value)
                  onTermsChange("monthlyRent", value / 12)
                }}
                placeholder={isRTL ? "المبلغ بالدينار" : "Amount in currency"}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="securityDeposit">{isRTL ? "مبلغ التأمين" : "Security Deposit"}</Label>
            <Input
              id="securityDeposit"
              type="number"
              value={config.terms.securityDeposit}
              onChange={(e) => onTermsChange("securityDeposit", Number.parseFloat(e.target.value))}
              placeholder={isRTL ? "المبلغ بالدينار" : "Amount in currency"}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="paymentDay">{isRTL ? "يوم الدفع من الشهر" : "Payment Day of Month"}</Label>
              <Input
                id="paymentDay"
                type="number"
                min="1"
                max="31"
                value={config.terms.paymentDay}
                onChange={(e) => onTermsChange("paymentDay", Number.parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="annualIncrease">{isRTL ? "نسبة الزيادة السنوية %" : "Annual Increase %"}</Label>
              <Input
                id="annualIncrease"
                type="number"
                min="0"
                max="100"
                value={config.terms.annualIncrease}
                onChange={(e) => onTermsChange("annualIncrease", Number.parseFloat(e.target.value))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="additionalClauses">{isRTL ? "شروط إضافية" : "Additional Clauses"}</Label>
            <Textarea
              id="additionalClauses"
              value={config.additionalClauses}
              onChange={(e) => onConfigChange({ additionalClauses: e.target.value })}
              placeholder={isRTL ? "أي شروط إضافية للعقد" : "Any additional contract clauses"}
              rows={4}
            />
          </div>
        </TabsContent>
      </Tabs>
    </RTLWrapper>
  )
}
