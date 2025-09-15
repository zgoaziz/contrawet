"use client"

import type { ContractConfig } from "@/components/contract/contract-generator"
import { formatDate } from "@/lib/utils"

interface GarageContractFrenchProps {
  config: ContractConfig
}

export function GarageContractFrench({ config }: GarageContractFrenchProps) {
  const { landlord, tenant, property, terms } = config

  // Format currency to Tunisian Dinar
  const formatCurrency = (amount: number) => {
    return `${amount.toFixed(2)} DT`
  }

  return (
    <div className="contract-french" style={{ fontFamily: "Inter, sans-serif", lineHeight: 1.8 }}>
      <h1 className="text-2xl font-bold text-center mb-6">CONTRAT DE LOCATION DE GARAGE</h1>

      <p className="mb-4">ENTRE LES SOUSSIGNÉS</p>
      <p className="mb-4">
        1) Monsieur {landlord.name}, titulaire de la carte d'identité nationale n° {landlord.idNumber} délivrée le{" "}
        {formatDate(landlord.idIssueDate)} à {landlord.idIssuePlace}, domicilié à {landlord.address}.
      </p>
      <p className="mb-6">Ci-après dénommé "LE PROPRIÉTAIRE", d'une part,</p>

      <p className="mb-4">
        2) Monsieur {tenant.name}, titulaire de la carte d'identité nationale n° {tenant.idNumber} délivrée le{" "}
        {formatDate(tenant.idIssueDate)} à {tenant.idIssuePlace}, domicilié à {tenant.address}.
      </p>
      <p className="mb-6">Ci-après dénommé "LE LOCATAIRE", d'autre part,</p>

      <p className="mb-4">IL A ÉTÉ CONVENU CE QUI SUIT :</p>

      <p className="mb-4">
        <strong>ARTICLE 1 - OBJET DU CONTRAT</strong>
        <br />
        Le propriétaire donne en location au locataire qui accepte, un garage situé à {property.address}.
        {property.description && (
          <span>
            <br />
            Description: {property.description}
          </span>
        )}
      </p>

      <p className="mb-4">
        <strong>ARTICLE 2 - LOYER</strong>
        <br />
        Le loyer annuel est fixé à {formatCurrency(terms.annualRent)}, soit un loyer mensuel de{" "}
        {formatCurrency(terms.monthlyRent)} payable au début de chaque mois.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 3 - DURÉE</strong>
        <br />
        Le présent contrat est conclu pour une durée d'un an {terms.renewable ? "renouvelable" : "non renouvelable"} à
        compter du {formatDate(terms.startDate)} jusqu'au {formatDate(terms.endDate)}. En cas de départ anticipé, le
        locataire doit en informer le propriétaire par lettre recommandée deux mois avant la fin de l'année.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 4 - CHARGES</strong>
        <br />
        Le locataire s'engage à payer la consommation d'électricité du garage selon les factures reçues et dans les
        délais impartis.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 5 - ÉTAT DES LIEUX</strong>
        <br />
        Le locataire reconnaît avoir reçu le garage en bon état et s'engage à ne pas le détériorer. Il ne peut effectuer
        aucune modification sans l'autorisation écrite du propriétaire. Il ne peut réclamer aucune indemnité pour les
        améliorations apportées au garage et ne peut enlever les constructions qu'il a réalisées.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 6 - CESSION ET SOUS-LOCATION</strong>
        <br />
        Le locataire ne peut, pour quelque raison que ce soit, sous-louer le garage ou le prêter à un tiers, même
        temporairement, ou en changer la nature.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 7 - TAXES ET IMPÔTS</strong>
        <br />
        Les taxes municipales et les impôts liés au montant du loyer sont à la charge du locataire.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 8 - DROIT COMMERCIAL</strong>
        <br />
        Le locataire s'engage à ne pas réclamer de droit commercial ou d'indemnité de sortie au propriétaire.
      </p>

      <p className="mb-4">
        <strong>ARTICLE 9 - ACCORD</strong>
        <br />
        Les parties susmentionnées ont convenu de ce qui précède et ont rédigé ce contrat en plusieurs exemplaires,
        chacune d'elles en recevant un. Chacune a également désigné son domicile élu mentionné ci-dessus.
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
          <p>LE PROPRIÉTAIRE</p>
          <p>{landlord.name}</p>
        </div>
      </div>
    </div>
  )
}
