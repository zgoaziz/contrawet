"use client"

import type { ContractConfig } from "@/components/contract/contract-generator"
import { formatDate } from "@/lib/utils"

interface HouseContractFrenchProps {
  config: ContractConfig
}

export function HouseContractFrench({ config }: HouseContractFrenchProps) {
  const { landlord, tenant, property, terms } = config

  // Format currency to Tunisian Dinar
  const formatCurrency = (amount: number) => {
    return `${amount.toFixed(2)} DT`
  }

  return (
    <div className="contract-french" style={{ fontFamily: "Inter, sans-serif", lineHeight: 1.8 }}>
      <h1 className="text-2xl font-bold text-center mb-6">CONTRAT DE LOCATION D'HABITATION</h1>

      <p className="mb-4">ENTRE LES SOUSSIGNÉS</p>
      <p className="mb-4">
        1) Monsieur {landlord.name}, titulaire de la carte d'identité nationale n° {landlord.idNumber} délivrée le{" "}
        {formatDate(landlord.idIssueDate)} à {landlord.idIssuePlace}, domicilié à {landlord.address}.
      </p>
      <p className="mb-6">Ci-après dénommé "LE BAILLEUR", d'une part,</p>

      <p className="mb-4">
        2) Monsieur {tenant.name}, titulaire de la carte d'identité nationale n° {tenant.idNumber} délivrée le{" "}
        {formatDate(tenant.idIssueDate)} à {tenant.idIssuePlace}, domicilié à {tenant.address}.
      </p>
      <p className="mb-6">Ci-après dénommé "LE LOCATAIRE", d'autre part,</p>

      <p className="mb-4">IL A ÉTÉ CONVENU CE QUI SUIT :</p>

      <p className="mb-4">
        <strong>ARTICLE 1 - OBJET DU CONTRAT</strong>
        <br />
        Le bailleur donne en location au locataire qui accepte, les locaux à usage d'habitation situés à{" "}
        {property.address}.
        {property.description && (
          <span>
            <br />
            Description: {property.description}
          </span>
        )}
      </p>

      <p className="mb-4">
        <strong>ARTICLE 2 - DURÉE DU CONTRAT</strong>
        <br />
        Le présent contrat est conclu pour une durée d'un an {terms.renewable ? "renouvelable" : "non renouvelable"} à
        compter du {formatDate(terms.startDate)} jusqu'au {formatDate(terms.endDate)}.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 3 - LOYER ET CHARGES</strong>
        <br />
        Le loyer mensuel est fixé à {formatCurrency(terms.monthlyRent)}, soit un loyer annuel de{" "}
        {formatCurrency(terms.annualRent)}.<br />
        Le loyer est payable d'avance le {terms.paymentDay} de chaque mois.
        <br />
        Le loyer sera révisé annuellement à la date anniversaire du contrat, en fonction de l'augmentation de{" "}
        {terms.annualIncrease}%.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 4 - RETARD DE PAIEMENT</strong>
        <br />
        En cas de retard de paiement excédant 10 jours, le locataire devra évacuer les lieux. En cas de non-respect, le
        bailleur pourra recourir à la justice, et tous les frais seront à la charge du locataire.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 5 - DÉPÔT DE GARANTIE</strong>
        <br />
        Le locataire verse au bailleur la somme de {formatCurrency(terms.securityDeposit)} à titre de dépôt de garantie.
        Cette somme sera restituée au locataire à son départ, après vérification du paiement des factures d'électricité,
        d'eau et de tout dommage éventuel.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 6 - TRAVAUX ET AMÉLIORATIONS</strong>
        <br />
        Le locataire ne pourra faire aucune transformation des lieux loués sans l'accord écrit du bailleur. Les
        améliorations resteront acquises au bailleur sans indemnité à la fin du bail.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 7 - ÉTAT DES LIEUX</strong>
        <br />
        Le locataire reconnaît avoir reçu les lieux en bon état et s'engage à les restituer dans le même état. Il
        s'engage à réparer tout dommage survenu pendant la durée de la location.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 8 - CESSION ET SOUS-LOCATION</strong>
        <br />
        Il est interdit au locataire de céder son droit au présent bail ou de sous-louer en tout ou partie les locaux
        loués.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 9 - RESPONSABILITÉ</strong>
        <br />
        Le bailleur n'est pas responsable des dommages causés par les infiltrations d'eau provenant du toit ou des
        étages supérieurs. Le locataire doit informer le bailleur de toute fuite d'eau, et le bailleur doit prendre les
        mesures nécessaires pour y remédier.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 10 - RÉSILIATION</strong>
        <br />
        Le bailleur pourra résilier le présent contrat en cas de non-respect par le locataire de l'une des clauses du
        présent contrat.
      </p>

      {config.additionalClauses && (
        <p className="mb-4">
          <strong>CLAUSES ADDITIONNELLES</strong>
          <br />
          {config.additionalClauses}
        </p>
      )}

      <p className="mt-8 mb-4">
        Fait à {landlord.idIssuePlace}, le {formatDate(new Date().toISOString().split("T")[0])}
      </p>

      <div className="flex justify-between mt-12">
        <div className="text-center">
          <p>LE LOCATAIRE</p>
          <p>{tenant.name}</p>
        </div>
        <div className="text-center">
          <p>LE BAILLEUR</p>
          <p>{landlord.name}</p>
        </div>
      </div>
    </div>
  )
}
