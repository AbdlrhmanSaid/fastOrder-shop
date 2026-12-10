import { getProducts } from "@/lib/api";
import ProductsBrowser from "@/components/ProductsBrowser";
import { Product } from "@/lib/types";
import { ShoppingBag } from "lucide-react";

export const metadata = {
  title: "المنتجات - طيور أبو عبده الزغوي",
  description: "تصفح جميع المنتجات في متجر طيور أبو عبده الزغوي",
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProductsPage() {
  let products: Product[] = [];

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Error fetching products:", error);
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* رأس الصفحة */}
      <section className="border-b border-line bg-surface">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">
              كل اللي محتاجه في مكان واحد
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink-900 md:text-4xl">
              المنتجات
            </h1>
            {products.length > 0 && (
              <span className="num stamp border-ink-400 text-ink-600">
                {products.length} منتج
              </span>
            )}
          </div>
          <p className="mt-2 max-w-xl text-base text-ink-600 md:text-lg">
            تصفح جميع منتجاتنا من الطيور واللحوم الطازجة
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {products.length > 0 ? (
          <ProductsBrowser products={products} />
        ) : (
          <div className="ticket p-12 text-center">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-[4px] border border-line bg-paper">
              <ShoppingBag className="h-7 w-7 text-brand-700" />
            </div>
            <h2 className="font-display text-2xl font-bold text-ink-900">
              لا توجد منتجات حالياً
            </h2>
            <p className="mt-2 text-ink-500">
              جرّب تحديث الصفحة بعد شوية، أو كلمنا للتوصيل على{" "}
              <a
                href="tel:+201551270329"
                dir="ltr"
                className="num font-semibold text-ink-700 hover:text-brand-700"
              >
                01551270329
              </a>{" "}
              -{" "}
              <a
                href="tel:+201003845619"
                dir="ltr"
                className="num font-semibold text-ink-700 hover:text-brand-700"
              >
                01003845619
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
