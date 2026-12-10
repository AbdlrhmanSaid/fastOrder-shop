"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Copy, Package, ArrowLeft } from "lucide-react";
import CheckoutSteps from "@/components/CheckoutSteps";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (orderNumber) {
      navigator.clipboard.writeText(orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!orderNumber) {
    return (
      <div className="min-h-screen bg-paper py-12">
        <div className="container mx-auto px-4">
          <div className="ticket mx-auto max-w-2xl p-12 text-center">
            <p className="text-ink-600">رقم الطلب غير موجود</p>
            <Link
              href="/"
              className="mt-6 inline-block font-bold text-brand-700 hover:text-brand-800"
            >
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper py-10 md:py-14">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl">
          <CheckoutSteps current={3} />
          <div className="ticket relative p-8 text-center md:p-12">
            <span className="stamp absolute left-5 top-5 border-brand-700 text-brand-700">
              تم الاستلام
            </span>

            <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-[4px] border border-ink-900 bg-paper">
              <CheckCircle className="h-9 w-9 text-brand-700" />
            </div>

            <h1 className="font-display text-2xl font-bold text-ink-900 md:text-3xl">
              تم استلام طلبك بنجاح
            </h1>
            <p className="mx-auto mt-3 max-w-md text-ink-500">
              شكراً لك. تم تسجيل طلبك وسيتم التواصل معك قريباً لتأكيد الطلب.
            </p>

            {/* رقم الطلب */}
            <div className="perforated mt-7 pt-6">
              <p className="text-xs font-bold text-ink-400">رقم الطلب</p>
              <div className="mt-2 flex items-center justify-center gap-3">
                <p className="num font-mono text-2xl font-bold text-ink-900">
                  {orderNumber}
                </p>
                <button
                  onClick={handleCopy}
                  className="grid h-9 w-9 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                  title="نسخ رقم الطلب"
                  aria-label="نسخ رقم الطلب"
                >
                  {copied ? (
                    <CheckCircle className="h-4 w-4 text-brand-700" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-ink-400">
                احتفظ برقم الطلب لتتبع حالة طلبك
              </p>
            </div>

            {/* الخطوات */}
            <div className="mt-7 border border-line bg-paper p-5 text-right">
              <h2 className="font-display text-sm font-bold text-ink-900">
                الخطوات التالية
              </h2>
              <ol className="mt-3 space-y-2 text-sm text-ink-600">
                {[
                  "سيتم مراجعة طلبك والتأكد من توفر المنتجات",
                  "سنتواصل معك للتأكيد وتحديد موعد التوصيل",
                  "سيتم تحضير طلبك وإرساله في الموعد المحدد",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="num mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[2px] border border-line bg-surface text-[11px] font-bold text-ink-700">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* الأزرار */}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={`/track-order?orderNumber=${orderNumber}`}
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 px-6 py-3 font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
              >
                <Package className="h-5 w-5" />
                تتبع الطلب
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-ink-300 bg-surface px-6 py-3 font-bold text-ink-800 transition-colors hover:border-ink-500"
              >
                العودة للرئيسية
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-ink-500">جاري التحميل...</p>
          </div>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
