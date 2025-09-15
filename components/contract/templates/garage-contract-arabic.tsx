"use client"

import type { ContractConfig } from "@/components/contract/contract-generator"
import { formatDate } from "@/lib/utils"

interface GarageContractArabicProps {
  config: ContractConfig
}

export function GarageContractArabic({ config }: GarageContractArabicProps) {
  const { landlord, tenant, property, terms } = config

  // Format currency to Tunisian Dinar
  const formatCurrency = (amount: number) => {
    return `${amount.toFixed(3)}د`
  }

  return (
    <div className="contract-arabic text-right" style={{ fontFamily: "Cairo, sans-serif", lineHeight: 1.8 }}>
      <h1 className="text-2xl font-bold text-center mb-6">عقد كراء قراج</h1>

      <p className="mb-4">الحمد لله بين الممضيين أسفله</p>
      <p className="mb-4">
        1) السيد {landlord.name} صاحب بطاقة التعريف الوطنية عـــــ{landlord.idNumber}ــدد الصادرة في{" "}
        {formatDate(landlord.idIssueDate)} بـ{landlord.idIssuePlace} و القاطن بـ{landlord.address}.
      </p>
      <p className="mb-6">بصفته مالك للمحل موضوع هذا العقد</p>

      <p className="mb-4">
        2) السيد {tenant.name} صاحب بطاقة التعريف الوطنية عـــــ{tenant.idNumber}ــدد الصادرة في{" "}
        {formatDate(tenant.idIssueDate)} بـ{tenant.idIssuePlace} و القاطن بـ{tenant.address}.
      </p>
      <p className="mb-6">بضفته متسوغ للمحل موضوع هذا العقد</p>

      <p className="mb-4">تم الاتفاق و التراضي بين الطرفين على مايلى ذكره</p>

      <p className="mb-4">
        <strong>الفصل الأول:</strong> سوغ السيد {landlord.name} المذكورأعلاه أولا لمعاقدته الطرف الثاني السيد{" "}
        {tenant.name} ثانيا أعلاه. قراج {property.description} و الكائن بـ{property.address}.
      </p>

      <p className="mb-4">
        <strong>الفصل الثاني:</strong> حدد معلوم الكراء السنوي للمحل موضوع هذا العقد بمبلغ قدره{" "}
        {formatCurrency(terms.annualRent)} في السنة أي ما يعادل {formatCurrency(terms.monthlyRent)} شهريا تدفع بطالع كل
        شهـر.
      </p>

      <p className="mb-4">
        <strong>الفصل الثالث:</strong> وقع هذا التسويغ لمدة سنة{" "}
        {terms.renewable ? "قابلة للتجديد" : "غير قابلة للتجديد"} تبدأ من تاريخ {formatDate(terms.startDate)} إلى غاية{" "}
        {formatDate(terms.endDate)} وفي حال قرار الكاري الخروج قبل انتهاء السنة يجب إعلام المالك برسالة مضمونة الوصول
        قبل شهرين من انتهاء السنة.
      </p>

      <p className="mb-4">
        <strong>الفصل الرابع:</strong> على المتسوغ القيام بخلاص مايستهلكه من تيار كهربائي من العداد الموجود بالمحل في
        أجالها المحددة حسب الفواتير الواردة عليه.
      </p>

      <p className="mb-4">
        <strong>الفصل الخامس:</strong> يعترف المتسوغ بأنه تسلم المحل موضوع هذا العقد على حالة حسنة و يلتزم بعدم تخريبه
        ولا يحق له احداث إي تغيرات مهما كان نوعها إلا بعد حصوله على ترخيص كتابي من المالك. كما لا يحق له المطالبة بأي
        تعويض عن أي احداثات وتحسينات بالمحل كما لا يمكنه إزالة ما قام به من بناء.
      </p>

      <p className="mb-4">
        <strong>الفصل السادس:</strong> لايمكن للمتسوغ لأي سبب كان أن يسوغ المحل أو إن يعيره للغير ولو مؤقتا أو إن يغير
        صبغته.
      </p>

      <p className="mb-4">
        <strong>الفصل السابع:</strong> تحمل معاليم الشؤون على المتسوغ و كذلك جميع الأداءات البلدية و الأداء الموظف على
        مقدار التسوغ.
      </p>

      <p className="mb-4">
        <strong>الفصل الثامن:</strong> يتعهد المتسوغ بعدم مطالبته للمالك في الحق التجاري أو الهبوط عند خروجه.
      </p>

      <p className="mb-4">
        <strong>الفصل التاسع:</strong> اتفق الطرفين المذكورين على ما ذكر أعلاه و كتب هذا في عدة نظائر وتسلم كل منهما
        نظيرا كما عين كل منهما مقره المختار المذكور بالطابع.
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
          <p>الإمضاء المتسوغ</p>
          <p>{tenant.name}</p>
        </div>
        <div className="text-center">
          <p>الإمضاء المالك</p>
          <p>{landlord.name}</p>
        </div>
      </div>
    </div>
  )
}
