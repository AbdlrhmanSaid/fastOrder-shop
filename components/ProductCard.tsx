"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Check, Plus, Minus, Eye } from "lucide-react";
import { useState } from "react";
import {
  DEFAULT_WEIGHT_STEP,
  formatQty,
  normalizeQty,
  stepQty,
} from "@/lib/quantity";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  // خطوة البيع: ربع كيلو للمنتجات الوزنية وقطعة واحدة للقطع
  const step =
    product.step ?? (product.unit === "كيلو" ? DEFAULT_WEIGHT_STEP : 1);
  const minQty = Math.max(product.minQty ?? step, step);
  const [quantity, setQuantity] = useState(() =>
    normalizeQty(1, step, minQty),
  );
  const [added, setAdded] = useState(false);

  // الحصول على أول صورة - دعم القديم والجديد
  const mainImage = product.images?.[0] || product.image || "/placeholder.png";

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity,
      unit: product.unit,
      image: mainImage,
      type: "product",
      step,
      minQty,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="ticket ticket-hover group flex h-full flex-col overflow-hidden">
      {/* صورة المنتج */}
      <div className="relative h-40 shrink-0 overflow-hidden border-b border-line bg-paper-deep sm:h-48 md:h-56">
        <Image
          src={mainImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
        />

        {/* نوع الوحدة — ختم */}
        <span className="stamp absolute right-2.5 top-3 border-ink-400 bg-surface/90 text-ink-600">
          {product.unit}
        </span>

        {/* زر عرض التفاصيل */}
        <Link
          href={`/products/${product._id}`}
          className="absolute inset-0 z-10 flex items-center justify-center bg-ink-950/0 transition-colors duration-200 hover:bg-ink-950/15"
          aria-label={`عرض تفاصيل ${product.name}`}
        >
          <span className="flex items-center gap-1.5 rounded-[3px] border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink-900 opacity-0 shadow-ticket transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 group-hover:opacity-100">
            <Eye className="h-3.5 w-3.5" />
            عرض التفاصيل
          </span>
        </Link>

        {/* شارة عدد الصور */}
        {product.images?.length > 1 && (
          <div className="num absolute bottom-2 left-2 z-20 rounded-[3px] border border-line bg-surface/95 px-2 py-0.5 text-[10px] font-bold text-ink-600">
            {product.images.length} صور
          </div>
        )}

        {/* حالة التوفر */}
        {!product.inStock && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-ink-950/55 p-2 text-center">
            <span className="stamp rotate-[-6deg] border-2 border-brand-700 bg-surface px-3 py-1.5 text-brand-700 md:px-4 md:text-sm">
              غير متوفر
            </span>
          </div>
        )}
      </div>

      {/* معلومات المنتج */}
      <div className="flex grow flex-col p-3 md:p-4">
        <Link href={`/products/${product._id}`} className="min-w-0">
          <h3 className="truncate text-sm font-bold text-ink-900 transition-colors hover:text-brand-700 md:text-base">
            {product.name}
          </h3>
        </Link>

        {/* السعر */}
        <div className="mb-3 mt-2 flex items-baseline gap-1 border-b border-line pb-2.5 md:mb-4">
          <span className="num font-display text-xl font-bold text-ink-900 md:text-2xl">
            {product.price}
          </span>
          <span className="text-[11px] font-semibold text-ink-500">
            جنيه
          </span>
        </div>

        {product.inStock && (
          <div className="mt-auto space-y-2 md:space-y-3">
            {/* التحكم في الكمية */}
            <div className="flex items-center justify-between">
              <span className="hidden text-xs font-bold text-ink-500 sm:inline">
                الكمية
              </span>
              <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                <button
                  onClick={() =>
                    setQuantity((current) => stepQty(current, -1, step, minQty))
                  }
                  className="grid h-8 w-8 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                  aria-label="تقليل الكمية"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="num min-w-6 text-center text-sm font-bold text-ink-900 md:text-base">
                  {formatQty(quantity)}
                </span>
                <button
                  onClick={() =>
                    setQuantity((current) => stepQty(current, 1, step, minQty))
                  }
                  className="grid h-8 w-8 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                  aria-label="زيادة الكمية"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* زر الإضافة */}
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`flex w-full items-center justify-center gap-1.5 rounded-[4px] border py-2.5 text-xs font-bold transition-all duration-150 active:translate-y-[1px] md:gap-2 md:py-3 md:text-sm ${
                added
                  ? "border-ink-900 bg-ink-900 text-paper shadow-none"
                  : "border-ink-900 bg-brand-700 text-white shadow-[2px_2px_0_#1c2a22] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0_#1c2a22]"
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4 md:h-5 md:w-5" />
                  <span className="truncate">تمت الإضافة</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4 md:h-5 md:w-5" />
                  <span className="truncate">أضف للسلة</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
