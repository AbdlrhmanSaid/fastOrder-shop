import { getOffers } from "@/lib/api";
import OfferCard from "@/components/OfferCard";
import { Tag } from "lucide-react";

export const metadata = {
  title: "العروض الخاصة - طيور أبو عبده الزغوي",
  description: "تصفح جميع العروض الخاصة والمميزة في متجر طيور أبو عبده الزغوي",
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function OffersPage() {
  let offers = [];

  try {
    offers = await getOffers();
  } catch (error) {
    console.error("Error fetching offers:", error);
  }

  return (
    <div className="min-h-screen bg-paper">
      <section className="border-b border-line bg-surface">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">
              عروض بتوفر لك فلوس
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink-900 md:text-4xl">
              العروض الخاصة
            </h1>
            {offers.length > 0 && (
              <span className="num stamp border-ink-400 text-ink-600">
                {offers.length} عرض
              </span>
            )}
          </div>
          <p className="mt-2 max-w-xl text-base text-ink-600 md:text-lg">
            استفد من عروضنا المميزة ووفر أكثر
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {offers.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {offers.map((offer: any) => (
              <OfferCard key={offer._id} offer={offer} />
            ))}
          </div>
        ) : (
          <div className="ticket p-12 text-center">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-[4px] border border-line bg-paper">
              <Tag className="h-7 w-7 text-brand-700" />
            </div>
            <h2 className="font-display text-2xl font-bold text-ink-900">
              لا توجد عروض حالياً
            </h2>
            <p className="mt-2 text-ink-500">
              تأكد من تشغيل الباك إند أو تواصل مع الدعم الفني
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
