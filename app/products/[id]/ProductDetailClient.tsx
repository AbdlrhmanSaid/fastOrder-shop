"use client";

import Image from "next/image";
import { Product } from "@/lib/types";
import { useCartStore } from "@/store/cartStore";
import {
  ShoppingCart,
  Check,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  Tag,
  PackageCheck,
  PackageX,
} from "lucide-react";
import { useState } from "react";
import {
  DEFAULT_WEIGHT_STEP,
  formatMoney,
  formatQty,
  normalizeQty,
  stepQty,
} from "@/lib/quantity";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const { addItem } = useCartStore();
  // دعم كسور الكيلو: الكمية تتحرك بخطوة المنتج وليس برقم صحيح فقط
  const step =
    product.step ?? (product.unit === "كيلو" ? DEFAULT_WEIGHT_STEP : 1);
  const minQty = Math.max(product.minQty ?? step, step);
  const [quantity, setQuantity] = useState(() =>
    normalizeQty(1, step, minQty),
  );
  const [added, setAdded] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  // دعم الصور الجديدة (images[]) والقديمة (image)
  const images =
    product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity,
      unit: product.unit,
      image: images[0] || "",
      type: "product",
      step,
      minQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const prevImage = () =>
    setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImage = () =>
    setActiveIdx((i) => (i === images.length - 1 ? 0 : i + 1));

  const total = Math.round(product.price * quantity * 100) / 100;

  return (
    <div className="min-h-screen bg-paper px-4 py-8 pb-28 md:pb-12 md:py-12">
      <div className="container mx-auto max-w-5xl">
        <div className="ticket overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* ════════════════ قسم الصور ════════════════ */}
            <div className="flex flex-col gap-4 border-b border-line bg-paper-deep p-5 md:border-b-0 md:border-l md:p-6">
              {/* الصورة الرئيسية */}
              <div className="relative aspect-square overflow-hidden rounded-[3px] border border-line bg-surface">
                {images.length > 0 ? (
                  <Image
                    src={images[activeIdx]}
                    alt={`${product.name} - صورة ${activeIdx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-6"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-ink-300">
                    <Tag className="h-16 w-16 opacity-40" />
                    <span className="text-sm">لا توجد صورة</span>
                  </div>
                )}

                {/* ختم الوحدة */}
                <span className="stamp absolute right-3 top-4 border-ink-400 bg-surface/90 text-ink-600">
                  {product.unit}
                </span>

                {/* أسهم التنقل */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-[3px] border border-line bg-surface text-ink-700 shadow-ticket transition-colors hover:text-brand-700"
                      aria-label="الصورة السابقة"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-[3px] border border-line bg-surface text-ink-700 shadow-ticket transition-colors hover:text-brand-700"
                      aria-label="الصورة التالية"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <div className="num absolute bottom-3 left-1/2 -translate-x-1/2 rounded-[3px] border border-line bg-surface/95 px-2.5 py-1 text-xs font-bold text-ink-600">
                      {activeIdx + 1} / {images.length}
                    </div>
                  </>
                )}
              </div>

              {/* الصور المصغرة */}
              {images.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIdx(idx)}
                      className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-[3px] border-2 bg-surface transition-all ${
                        activeIdx === idx
                          ? "border-brand-700"
                          : "border-line opacity-70 hover:opacity-100"
                      }`}
                      aria-label={`صورة ${idx + 1}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} - ${idx + 1}`}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ════════════════ تفاصيل المنتج ════════════════ */}
            <div className="flex flex-col gap-5 p-5 md:p-7">
              <div>
                <h1 className="font-display text-2xl font-bold leading-tight text-ink-900 md:text-3xl">
                  {product.name}
                </h1>
              </div>

              {product.description ? (
                <p className="border-t border-line pt-4 text-sm leading-relaxed text-ink-500 md:text-base">
                  {product.description}
                </p>
              ) : null}

              <div className="border-t border-line pt-4">
                <p className="text-xs font-bold text-ink-400">السعر</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="num font-display text-4xl font-bold text-ink-900">
                    {product.price.toLocaleString("ar-EG")}
                  </span>
                  <span className="text-sm font-semibold text-ink-500">
                    جنيه / {product.unit}
                  </span>
                </div>
              </div>

              {/* حالة التوفر */}
              <div>
                {product.inStock ? (
                  <span className="inline-flex items-center gap-2 rounded-[3px] border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-800">
                    <PackageCheck className="h-4 w-4" />
                    متوفر في المخزن
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-[3px] border border-brand-300 bg-brand-50 px-3 py-1.5 text-sm font-bold text-brand-800">
                    <PackageX className="h-4 w-4" />
                    غير متوفر حالياً
                  </span>
                )}
              </div>

              {/* التحكم في الكمية + الإجمالي + الزر */}
              {product.inStock && (
                <div className="mt-auto space-y-4 border-t border-line pt-5">
                  <div>
                    <p className="mb-2 text-sm font-bold text-ink-700">
                      الكمية
                    </p>
                    <div className="flex w-fit items-center gap-3 rounded-[3px] border border-line bg-paper p-1.5">
                      <button
                        onClick={() =>
                          setQuantity((current) =>
                            stepQty(current, -1, step, minQty),
                          )
                        }
                        className="grid h-9 w-9 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:text-brand-700"
                        aria-label="تقليل الكمية"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="num min-w-8 text-center text-lg font-bold text-ink-900">
                        {formatQty(quantity)}
                      </span>
                      <button
                        onClick={() =>
                          setQuantity((current) =>
                            stepQty(current, 1, step, minQty),
                          )
                        }
                        className="grid h-9 w-9 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:text-brand-700"
                        aria-label="زيادة الكمية"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border border-dashed border-line bg-paper px-4 py-3">
                    <span className="text-sm font-bold text-ink-600">
                      الإجمالي
                    </span>
                    <span className="num flex items-baseline gap-1 font-display text-2xl font-bold text-ink-900">
                      {formatMoney(total)}
                      <span className="text-xs font-semibold text-ink-500">
                        جنيه
                      </span>
                    </span>
                  </div>

                  <button
                    id="add-to-cart-btn"
                    onClick={handleAddToCart}
                    disabled={added}
                    className={`flex w-full items-center justify-center gap-3 rounded-[4px] border py-3.5 text-base font-bold transition-all duration-150 active:translate-y-[1px] ${
                      added
                        ? "border-ink-900 bg-ink-900 text-paper shadow-none"
                        : "border-ink-900 bg-brand-700 text-white shadow-[3px_3px_0_#1c2a22] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-5 w-5" />
                        تمت الإضافة للسلة
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5" />
                        إضافة لطلبك
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* شريط إضافة سريع للموبايل — الزر الأساسي دايمًا في متناول اليد */}
      {product.inStock && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-4 py-3 shadow-[0_-3px_0_rgba(27,42,34,0.06)] md:hidden">
          <div className="mx-auto flex max-w-5xl items-center gap-3">
            <div className="flex shrink-0 items-center gap-1 rounded-[3px] border border-line bg-paper p-1">
              <button
                onClick={() =>
                  setQuantity((current) => stepQty(current, -1, step, minQty))
                }
                className="grid h-8 w-8 place-items-center rounded-[3px] bg-surface text-ink-600"
                aria-label="تقليل الكمية"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="num min-w-9 text-center text-sm font-bold text-ink-900">
                {formatQty(quantity)}
              </span>
              <button
                onClick={() =>
                  setQuantity((current) => stepQty(current, 1, step, minQty))
                }
                className="grid h-8 w-8 place-items-center rounded-[3px] bg-surface text-ink-600"
                aria-label="زيادة الكمية"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`flex flex-1 items-center justify-center gap-2 rounded-[4px] border border-ink-900 py-3 text-sm font-bold transition-colors ${
                added ? "bg-ink-900 text-paper" : "bg-brand-700 text-white"
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  تمت الإضافة
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  أضف للسلة — {formatMoney(total)} جنيه
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
