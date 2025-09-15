import { ContractGenerator } from "@/components/contract/contract-generator"
import { ErrorBoundary } from "@/components/shared/error-boundary"

export default function GenerateContractPage() {
  return (
    <main className="container py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Contract Generator</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Generate professional rental contracts in Arabic or French. Customize all details and download in PDF or Word
          format.
        </p>
      </div>
      <ErrorBoundary>
        <ContractGenerator />
      </ErrorBoundary>
    </main>
  )
}
