import Image from "next/image";
import Link from "next/link";
import { getProducts, getOffers } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import OfferCard from "@/components/OfferCard";
import {
  ArrowLeft,
  BadgeCheck,
  Phone,
  ShoppingBag,
  Tag,
  Truck,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const highlights = [
  {
    icon: Truck,
    title: "توصيل لمنطقتك",
    text: "اختر منطقتك في الخطوة الأخيرة وتظهرلك رسوم التوصيل",
  },
  {
    icon: BadgeCheck,
    title: "يتجهّز بعد الطلب",
    text: "منتجات طازجة يتم تجهيزها وتوزينها بعد وصول طلبك",
  },
  {
    icon: Tag,
    title: "أسعار واضحة",
    text: "السعر والكمية ظاهرين قبل الإضافة للسلة",
  },
];

export default async function Home() {
  let products: any[] = [];
  let offers: any[] = [];

  try {
    products = await getProducts();
    offers = await getOffers();
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  const featuredProducts = products.slice(0, 4);
  const featuredOffers = offers.slice(0, 3);
  const hasContent = featuredProducts.length > 0 || featuredOffers.length > 0;

  return (
    <div className="min-h-screen bg-paper">
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container mx-auto grid items-center gap-10 px-4 py-10 md:grid-cols-2 md:gap-14 md:py-16">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-brand-700" />
              <p className="text-xs font-bold text-brand-700">
                طيور ولحوم طازجة يوميًا
              </p>
            </div>

            <h1 className="text-balance mt-5 font-display text-4xl font-bold leading-[1.18] tracking-tight text-ink-900 md:text-5xl lg:text-[3.5rem]">
              اطلب طيورك ولحومك
              <span className="block">من غير ما تخرج من البيت</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-600 md:text-lg">
              اختار من المنتجات أو العروض، أضف طلبك للسلة، وادفع عند الاستلام.
              إحنا بنجهّز ونوصّل.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 px-6 py-3.5 text-base font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
              >
                اطلب الآن
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/offers"
                className="inline-flex items-center gap-2 rounded-[4px] border border-ink-900 bg-surface px-6 py-3.5 text-base font-bold text-ink-900 shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
              >
                <Tag className="h-4 w-4 text-brand-700" />
                شوف العروض
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-brand-700" />
                الدفع عند الاستلام
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-brand-700" />
                طلب من غير تسجيل
              </span>
              <span className="inline-flex flex-wrap items-center gap-1.5 text-ink-700">
                <Phone className="h-4 w-4 text-brand-700" />
                <span>التوصيل:</span>
                <a
                  href="tel:+201551270329"
                  dir="ltr"
                  className="num transition-colors hover:text-brand-700"
                >
                  01551270329
                </a>
                <span>-</span>
                <a
                  href="tel:+201003845619"
                  dir="ltr"
                  className="num transition-colors hover:text-brand-700"
                >
                  01003845619
                </a>
              </span>
            </div>
          </div>

          <div>
            <div className="ticket relative p-2">
              <div className="relative aspect-4/3 overflow-hidden rounded-[3px] bg-paper-deep">
                <Image
                  src="/hero-poultry-photo.jpg"
                  alt="دجاج ولحوم طازجة"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <span className="stamp absolute right-3 top-3 bg-surface/95 text-brand-700">
                  طازج النهارده
                </span>
              </div>

              <div className="perforated mt-2 flex items-center justify-between px-1 pb-1 pt-3 text-xs font-bold text-ink-600">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-brand-700" />
                  توصيل لكل المناطق المتاحة
                </span>
                <span className="num text-ink-400">3 خطوات</span>
              </div>
            </div>
            <p className="mt-3 text-center text-xs font-medium text-ink-500">
              أطباق تتجهّز بعد الطلب — الصور توضيحية للمنتجات
            </p>
          </div>
        </div>
      </section>

      {/* مميزات الخدمة — شريط سجل بفواصل */}
      <section className="border-b border-line bg-surface">
        <div className="container mx-auto grid px-4 md:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`flex items-start gap-3.5 py-6 md:px-6 md:py-8 ${
                index > 0 ? "border-t border-line md:border-r md:border-t-0" : ""
              }`}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border border-line bg-paper text-ink-800">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* العروض */}
      {featuredOffers.length > 0 && (
        <section className="border-b border-line bg-paper py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-xs font-bold text-brand-700">توفير أكتر</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink-900 md:text-3xl">
                  العروض المتاحة
                </h2>
              </div>
              <Link
                href="/offers"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-ink-700 transition-colors hover:text-brand-700 md:text-base"
              >
                عرض الكل
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredOffers.map((offer: any) => (
                <OfferCard key={offer._id} offer={offer} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* المنتجات */}
      {featuredProducts.length > 0 && (
        <section className="bg-paper py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-xs font-bold text-brand-700">الأكثر طلبًا</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink-900 md:text-3xl">
                  منتجات المتجر
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-ink-700 transition-colors hover:text-brand-700 md:text-base"
              >
                عرض الكل
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
              {featuredProducts.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {!hasContent && (
        <section className="py-14">
          <div className="container mx-auto px-4">
            <div className="ticket mx-auto max-w-lg p-10 text-center">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-[4px] border border-line bg-paper">
                <ShoppingBag className="h-6 w-6 text-brand-700" />
              </div>
              <h3 className="font-display text-lg font-bold text-ink-900">
                مفيش منتجات أو عروض معروضة حاليًا
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                جرّب تحديث الصفحة بعد شوية، أو كلمنا على الأرقام اللي تحت.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* دعوة لطلب */}
      {hasContent && (
        <section className="bg-paper pb-14 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-between gap-6 border border-ink-950 bg-ink-900 px-6 py-9 text-center shadow-[5px_5px_0_#a93327] md:flex-row md:px-10 md:py-10 md:text-right">
              <div>
                <h2 className="font-display text-xl font-bold text-paper md:text-2xl">
                  عايز تطلب دلوقتي؟
                </h2>
                <p className="mt-2 text-sm text-ink-300">
                  السلة بتتجهّز في خطوتين، والدفع عند الاستلام.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-2 rounded-[4px] border border-paper bg-paper px-6 py-3.5 text-base font-bold text-ink-900 shadow-[3px_3px_0_#a93327] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#a93327]"
              >
                ابدأ الطلب
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
