"use client"

import type { ContractConfig } from "@/components/contract/contract-generator"
import { formatDate } from "@/lib/utils"

interface HouseContractArabicProps {
  config: ContractConfig
}

export function HouseContractArabic({ config }: HouseContractArabicProps) {
  const { landlord, tenant, property, terms } = config

  // Format currency to Tunisian Dinar
  const formatCurrency = (amount: number) => {
    return `${amount} دت`
  }

  // Convert number to Arabic words
  const numberToArabicWords = (num: number) => {
    // This is a simplified version - in a real app you'd use a library
    const units = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة"]
    const tens = ["", "عشر", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"]
    const hundreds = [
      "",
      "مائة",
      "مائتان",
      "ثلاثمائة",
      "أربعمائة",
      "خمسمائة",
      "ستمائة",
      "سبعمائة",
      "ثمانمائة",
      "تسعمائة",
    ]
    const thousands = [
      "",
      "ألف",
      "ألفان",
      "ثلاثة آلاف",
      "أربعة آلاف",
      "خمسة آلاف",
      "ستة آلاف",
      "سبعة آلاف",
      "ثمانية آلاف",
      "تسعة آلاف",
    ]

    if (num < 11) return units[num]
    if (num < 100) {
      const unit = num % 10
      const ten = Math.floor(num / 10)
      return unit ? `${units[unit]} و ${tens[ten]}` : tens[ten]
    }
    if (num < 1000) {
      const hundred = Math.floor(num / 100)
      const remainder = num % 100
      return remainder ? `${hundreds[hundred]} و ${numberToArabicWords(remainder)}` : hundreds[hundred]
    }
    if (num < 10000) {
      const thousand = Math.floor(num / 1000)
      const remainder = num % 1000
      return remainder ? `${thousands[thousand]} و ${numberToArabicWords(remainder)}` : thousands[thousand]
    }
    return num.toString()
  }

  return (
    <div className="contract-arabic text-right" style={{ fontFamily: "Cairo, sans-serif", lineHeight: 1.8 }}>
      <h1 className="text-2xl font-bold text-center mb-6">عقد كراء محل سكني</h1>

      <p className="mb-4">بين الممضين أسفله</p>
      <p className="mb-4">
        1) أولا السيد: {landlord.name} صاحب بطاقة التعريف الوطنية عـــــ{landlord.idNumber}ــدد الصادرة في{" "}
        {formatDate(landlord.idIssueDate)} بـ{landlord.idIssuePlace} و القاطن بـ{landlord.address}.
      </p>
      <p className="mb-6">من جهة أولي بصفة مسوغ</p>

      <p className="mb-4">
        2) ثانيا السيد: {tenant.name} صاحب بطاقة التعريف الوطنية عدد {tenant.idNumber} الصادرة بـ{tenant.idIssuePlace}{" "}
        في {formatDate(tenant.idIssueDate)} القاطن بـ{tenant.address}.
      </p>
      <p className="mb-6">من جهة ثانية وبصفته متسوغ</p>

      <p className="mb-4">
        <strong>الفصل الأول:</strong> سوغ السيد {landlord.name} صاحب محل سكني الكائن بـ{property.address} إلى السيد:{" "}
        {tenant.name}.
      </p>

      <p className="mb-4">
        <strong>الفصل الثاني:</strong> مدة الكراء سنة {terms.renewable ? "قابلة للتجديد" : "غير قابلة للتجديد"} تبدأ من{" "}
        {formatDate(terms.startDate)} و تنتهي في {formatDate(terms.endDate)}
      </p>

      <p className="mb-4">
        <strong>الفصل الثالث:</strong> يكون معين الكراء الشهري قدره ({formatCurrency(terms.monthlyRent)}){" "}
        {numberToArabicWords(terms.monthlyRent)} دينار شهريا بما قدره ({formatCurrency(terms.annualRent)}){" "}
        {numberToArabicWords(terms.annualRent)} دينار في السنة تدفع مسبقا كل أول شهر مقابل وصل خلاص من المالك مع زيادة{" "}
        {terms.annualIncrease}% سنويا.
      </p>

      <p className="mb-4">
        <strong>الفصل الرابع:</strong> في حالة تجاوز مدة الخلاص بـ 10 أيام يقع إخلاء المحل وجوبا وفي حالة المماطلة يقع
        اللجوء إلى القضاء ويتحمل المتسوغ جميع المصاريف المترتبة عن ذلك.
      </p>

      <p className="mb-4">
        <strong>الفصل الخامس:</strong> يلتزم المتسوغ بدفع مبلغ مالي و قدره {formatCurrency(terms.securityDeposit)} كضمان
        يسترجعه بعد الخروج و بعد التأكد من خلاصه لمعاليم استهلاك الكهرباء و الماء وكل ضرر حاصل بالمحل.
      </p>

      <p className="mb-4">
        <strong>الفصل السادس:</strong> على المتسوغ إذا أراد إضافة تحسينات أو تغييرات في المحل الحصول على الموافقة من
        المالك وتبقي بعد الخروج دون أي تعويض كما لا يجوز خلاصة من معاليم التسويغ.
      </p>

      <p className="mb-4">
        <strong>الفصل السابع:</strong> اعتراف المتسوغ انه تسلم المحل موضع هذا العقد على حالة حسنة و يلتزم بإرجاعه على
        نفس الحالة وان يجبر كل ضرر يحصل أثناء استغلاله المحل.
      </p>

      <p className="mb-4">
        <strong>الفصل الثامن:</strong> يحجر على المتسوغ لأي سبب كان إن يسوغ أو يعير المحل للغير
      </p>

      <p className="mb-4">
        <strong>الفصل التاسع:</strong> لا يعتبر المالك مسؤولا عن الأضرار و الخسائر عن قطر المياه السطوح أو الطابق العلوي
        على المحل موضوع هذا التسويغ و يجب على المتسوغ إن يعلم المسوغ بطريقة قانونية في حالة وقع قطر وعلى المالك المبادرة
        بإبطال هذه الحالة.
      </p>

      <p className="mb-4">
        <strong>الفصل العاشر:</strong> للمسوغ الحق في فسخ هذا العقد وجوبيا عند مخالفة المتسوغ لشرط من الشروط أعلاه
      </p>

      {config.additionalClauses && (
        <p className="mb-4">
          <strong>شروط إضافية:</strong> {config.additionalClauses}
        </p>
      )}

      <p className="mt-8 mb-4">
        حرر بـ{landlord.idIssuePlace} في {formatDate(new Date().toISOString().split("T")[0])}
      </p>

      <div className="flex justify-between mt-12">
        <div className="text-center">
          <p>إمضاء المتسوغ</p>
          <p>{tenant.name}</p>
        </div>
        <div className="text-center">
          <p>إمضاء المسوغ</p>
          <p>{landlord.name}</p>
        </div>
      </div>
    </div>
  )
}
