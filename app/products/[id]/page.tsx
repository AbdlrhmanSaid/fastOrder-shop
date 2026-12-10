import { getProduct } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ProductDetailClient from "./ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  try {
    const product = await getProduct(id);
    return {
      title: `${product.name} - طيور أبو عبده الزغوي`,
      description:
        product.description ||
        `اشترِ ${product.name} بسعر ${product.price} جنيه`,
    };
  } catch {
    return { title: "منتج - طيور أبو عبده الزغوي" };
  }
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  let product;

  try {
    product = await getProduct(id);
  } catch {
    notFound();
  }

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-paper" dir="rtl">
      {/* مسار التنقل */}
      <div className="border-b border-line bg-surface px-4 py-3">
        <nav
          aria-label="مسار التنقل"
          className="container mx-auto flex max-w-5xl items-center gap-1.5 text-sm text-ink-500"
        >
          <Link href="/" className="transition-colors hover:text-brand-700">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 opacity-40" />
          <Link
            href="/products"
            className="transition-colors hover:text-brand-700"
          >
            المنتجات
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 opacity-40" />
          <span
            aria-current="page"
            className="max-w-[200px] truncate font-semibold text-ink-800"
          >
            {product.name}
          </span>
        </nav>
      </div>

      {/* محتوى الصفحة */}
      <ProductDetailClient product={product} />
    </div>
  );
}
