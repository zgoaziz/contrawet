import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Get the format from the query parameter
    const format = request.nextUrl.searchParams.get("format") || "pdf"

    // Parse the request body
    const body = await request.json()

    if (!body) {
      return NextResponse.json({ error: "Missing contract data" }, { status: 400 })
    }

    // Create a simple text representation of the contract
    const contractText = `
${
  body.type === "house"
    ? body.language === "ar"
      ? "عقد كراء محل سكني"
      : "CONTRAT DE LOCATION D'HABITATION"
    : body.language === "ar"
      ? "عقد كراء قراج"
      : "CONTRAT DE LOCATION DE GARAGE"
}

${body.language === "ar" ? "المؤجر:" : "LE BAILLEUR:"}
${body.language === "ar" ? "الاسم: " : "Nom: "}${body.landlord.name}
${body.language === "ar" ? "رقم بطاقة التعريف: " : "CIN: "}${body.landlord.idNumber}
${body.language === "ar" ? "العنوان: " : "Adresse: "}${body.landlord.address}

${body.language === "ar" ? "المستأجر:" : "LE LOCATAIRE:"}
${body.language === "ar" ? "الاسم: " : "Nom: "}${body.tenant.name}
${body.language === "ar" ? "رقم بطاقة التعريف: " : "CIN: "}${body.tenant.idNumber}
${body.language === "ar" ? "العنوان: " : "Adresse: "}${body.tenant.address}

${body.language === "ar" ? "العقار:" : "PROPRIÉTÉ:"}
${body.language === "ar" ? "العنوان: " : "Adresse: "}${body.property.address}
${body.property.description ? `${body.language === "ar" ? "الوصف: " : "Description: "}${body.property.description}` : ""}

${body.language === "ar" ? "شروط العقد:" : "CONDITIONS:"}
${body.language === "ar" ? "تاريخ البداية: " : "Date de début: "}${body.terms.startDate}
${body.language === "ar" ? "تاريخ النهاية: " : "Date de fin: "}${body.terms.endDate}
${body.language === "ar" ? "قابل للتجديد: " : "Renouvelable: "}${body.terms.renewable ? (body.language === "ar" ? "نعم" : "Oui") : body.language === "ar" ? "لا" : "Non"}
${body.language === "ar" ? "الإيجار الشهري: " : "Loyer mensuel: "}${body.terms.monthlyRent} ${body.language === "ar" ? "دينار" : "DT"}
${body.language === "ar" ? "الإيجار السنوي: " : "Loyer annuel: "}${body.terms.annualRent} ${body.language === "ar" ? "دينار" : "DT"}
${body.language === "ar" ? "مبلغ التأمين: " : "Dépôt de garantie: "}${body.terms.securityDeposit} ${body.language === "ar" ? "دينار" : "DT"}

${
  body.additionalClauses
    ? `${body.language === "ar" ? "شروط إضافية:" : "CLAUSES ADDITIONNELLES:"}
${body.additionalClauses}`
    : ""
}

${body.language === "ar" ? "التوقيعات:" : "SIGNATURES:"}
${body.language === "ar" ? "توقيع المؤجر" : "Signature du bailleur"}
${body.language === "ar" ? "توقيع المستأجر" : "Signature du locataire"}

${body.language === "ar" ? "حرر في: " : "Fait le: "}${new Date().toLocaleDateString(body.language === "ar" ? "ar-TN" : "fr-FR")}
    `

    // Convert the text to a Blob
    const blob = new Blob([contractText], { type: "text/plain" })
    const buffer = await blob.arrayBuffer()

    // Return the document with appropriate headers
    return new NextResponse(buffer, {
      headers: {
        "Content-Type":
          format === "pdf"
            ? "application/pdf"
            : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="contract.${format}"`,
      },
    })
  } catch (error) {
    console.error("Error generating contract:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to generate contract",
      },
      { status: 500 },
    )
  }
}
