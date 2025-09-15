"use client"

import type { ContractConfig } from "@/components/contract/contract-generator"
import { RTLWrapper } from "@/components/shared/rtl-wrapper"
import { HouseContractArabic } from "@/components/contract/templates/house-contract-arabic"
import { HouseContractFrench } from "@/components/contract/templates/house-contract-french"
import { GarageContractArabic } from "@/components/contract/templates/garage-contract-arabic"
import { GarageContractFrench } from "@/components/contract/templates/garage-contract-french"

interface ContractPreviewProps {
  config: ContractConfig
}

export function ContractPreview({ config }: ContractPreviewProps) {
  const isRTL = config.language === "ar"

  const renderContract = () => {
    if (config.type === "house") {
      return isRTL ? <HouseContractArabic config={config} /> : <HouseContractFrench config={config} />
    } else {
      return isRTL ? <GarageContractArabic config={config} /> : <GarageContractFrench config={config} />
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-white shadow-lg mx-auto max-w-[800px] p-8">
          <RTLWrapper isRTL={isRTL} className="contract-preview">
            {renderContract()}
          </RTLWrapper>
        </div>
      </div>
    </div>
  )
}
