"use client";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { getPreviousOrders } from "@/lib/localStorage";
import Image from "next/image";
import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowLeft,
  Package,
} from "lucide-react";
import { formatMoney, formatQty, stepQty } from "@/lib/quantity";
import CheckoutSteps from "@/components/CheckoutSteps";

export default function CartPage() {
  const { cart, loadCart, isLoaded, removeItem, updateQuantity, getTotal } =
    useCartStore();

  const [previousOrders, setPreviousOrders] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoaded) {
      loadCart();
    }
    setPreviousOrders(getPreviousOrders());
  }, [isLoaded, loadCart]);

  const total = getTotal();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper py-12">
        <p className="animate-pulse font-bold text-ink-500">
          جاري تحميل السلة...
        </p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-paper py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="ticket p-10 text-center md:p-12">
              <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-[4px] border border-line bg-paper">
                <ShoppingCart className="h-8 w-8 text-ink-400" />
              </div>
              <h1 className="font-display text-2xl font-bold text-ink-900">
                السلة فارغة
              </h1>
              <p className="mt-2 text-ink-500">
                يبدو أنك لم تضف أي منتجات إلى سلتك بعد.
              </p>
              <Link
                href="/products"
                className="mt-7 inline-flex items-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 px-7 py-3.5 font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
              >
                ابدأ التسوق الآن
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </div>

            {previousOrders.length > 0 && (
              <div className="mt-10">
                <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-ink-900">
                  <Package className="h-5 w-5 text-brand-700" />
                  طلباتك الأخيرة
                </h2>
                <div className="grid gap-3">
                  {previousOrders.map((orderNum, index) => (
                    <Link
                      key={orderNum}
                      href={`/track-order?orderNumber=${orderNum}`}
                      className="ticket ticket-hover flex items-center justify-between p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-[3px] border border-line bg-paper">
                          <Package className="h-5 w-5 text-ink-500" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-ink-400">
                            رقم الطلب
                          </p>
                          <code className="num font-mono text-base font-bold text-ink-800">
                            {orderNum}
                          </code>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {index === 0 && (
                          <span className="stamp border-brand-700 text-brand-700">
                            الأحدث
                          </span>
                        )}
                        <ArrowLeft className="h-5 w-5 text-ink-300" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <CheckoutSteps current={1} />
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">خطوة واحدة كمان</p>
          </div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <h1 className="font-display text-3xl font-bold text-ink-900 md:text-4xl">
              سلة المشتريات
            </h1>
            <p className="num text-sm font-semibold text-ink-500">
              <span className="font-bold text-brand-700">{cart.length}</span>{" "}
              {cart.length === 1 ? "صنف" : "أصناف"} في سلتك
            </p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
            {/* الأصناف */}
            <div className="ticket overflow-hidden">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.type}`}
                  className="flex flex-col gap-4 border-b border-line p-4 last:border-b-0 sm:flex-row sm:items-center md:p-5"
                >
                  <div className="flex w-full flex-1 items-center gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[3px] border border-line bg-paper-deep md:h-24 md:w-24">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-base font-bold text-ink-900 md:text-lg">
                        {item.name}
                      </h2>
                      <p className="num mt-1 text-sm font-semibold text-ink-500">
                        {item.price} جنيه / {item.unit}
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-between gap-4 border-t border-dashed border-line pt-4 sm:w-auto sm:border-0 sm:pt-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.type,
                            stepQty(item.quantity, -1, item.step, item.minQty),
                          )
                        }
                        className="grid h-8 w-8 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                        aria-label="تقليل الكمية"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="num w-9 text-center text-sm font-bold text-ink-900">
                        {formatQty(item.quantity)}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.type,
                            stepQty(item.quantity, 1, item.step, item.minQty),
                          )
                        }
                        className="grid h-8 w-8 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                        aria-label="زيادة الكمية"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <p className="num whitespace-nowrap font-bold text-ink-900">
                        {formatMoney(item.price * item.quantity)}{" "}
                        <span className="text-[10px] font-semibold text-ink-400">
                          جنيه
                        </span>
                      </p>
                      <button
                        onClick={() => removeItem(item.productId, item.type)}
                        className="grid h-8 w-8 place-items-center rounded-[3px] border border-transparent text-ink-300 transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                        title="حذف من السلة"
                        aria-label={`حذف ${item.name} من السلة`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* الملخص */}
            <div className="ticket sticky top-24 p-5 md:p-6">
              <h2 className="font-display text-lg font-bold text-ink-900">
                ملخص الطلب
              </h2>

              <div className="perforated mt-4 flex items-center justify-between pt-4 text-sm">
                <span className="font-semibold text-ink-600">عدد الأصناف</span>
                <span className="num font-bold text-ink-900">
                  {cart.length}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="font-semibold text-ink-600">
                  المجموع الفرعي
                </span>
                <span className="num font-bold text-ink-900">
                  {formatMoney(total)} جنيه
                </span>
              </div>

              <div className="mt-4 border-t border-line pt-4">
                <p className="text-[11px] font-bold text-ink-400">
                  المجموع النهائي
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="num font-display text-3xl font-bold text-ink-900">
                    {formatMoney(total)}
                  </span>
                  <span className="text-sm font-semibold text-ink-500">
                    جنيه مصري
                  </span>
                </div>
              </div>

              <p className="mt-3 border border-dashed border-line bg-paper p-3 text-xs leading-relaxed text-ink-500">
                رسوم التوصيل يتم تحديدها بناءً على منطقتك في الخطوة التالية.
              </p>

              <Link
                href="/checkout"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 py-4 text-center font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
              >
                إتمام عملية الشراء
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <Link
                href="/products"
                className="mt-2 block py-2 text-center text-sm font-bold text-ink-500 transition-colors hover:text-brand-700"
              >
                العودة لتصفح المزيد من المنتجات
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
