"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getOrder } from "@/lib/api";
import { getPreviousOrders } from "@/lib/localStorage";
import { Order } from "@/lib/types";
import { buildReorderItems } from "@/lib/reorder";
import { formatMoney, formatQty } from "@/lib/quantity";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import {
  Search,
  Package,
  Clock,
  Truck,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Loader2,
  PhoneCall,
  XCircle,
} from "lucide-react";

const statusIcons = {
  معلق: Clock,
  "بانتظار تأكيد العميل": PhoneCall,
  "يتم التحضير": Package,
  "خرج للتوصيل": Truck,
  وصل: CheckCircle,
  ملغي: XCircle,
};

const statusColors = {
  معلق: "text-amber-700 border-amber-300 bg-amber-50",
  "بانتظار تأكيد العميل": "text-orange-700 border-orange-300 bg-orange-50",
  "يتم التحضير": "text-blue-700 border-blue-300 bg-blue-50",
  "خرج للتوصيل": "text-purple-700 border-purple-300 bg-purple-50",
  وصل: "text-emerald-700 border-emerald-300 bg-emerald-50",
  ملغي: "text-brand-700 border-brand-300 bg-brand-50",
};

function TrackOrderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlOrderNumber = searchParams.get("orderNumber");
  const addItem = useCartStore((state) => state.addItem);
  const [isReordering, setIsReordering] = useState(false);

  const [orderNumber, setOrderNumber] = useState(urlOrderNumber || "");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previousOrders, setPreviousOrders] = useState<string[]>([]);

  useEffect(() => {
    setPreviousOrders(getPreviousOrders());

    // إذا كان هناك رقم طلب في الـ URL، ابحث عنه تلقائياً
    if (urlOrderNumber) {
      handleSearch(urlOrderNumber);
    }
  }, [urlOrderNumber]);

  const handleSearch = async (searchOrderNumber?: string) => {
    const numberToSearch = searchOrderNumber || orderNumber;
    if (!numberToSearch) {
      setError("يرجى إدخال رقم الطلب");
      return;
    }

    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const data = await getOrder(numberToSearch);
      setOrder(data);
    } catch (err: any) {
      setError(err.message || "لم يتم العثور على الطلب");
    } finally {
      setLoading(false);
    }
  };

  const handleReorder = async () => {
    if (!order) return;

    setIsReordering(true);
    try {
      const { items, skipped } = await buildReorderItems(order);

      if (items.length === 0) {
        toast.error("الأصناف غير متاحة حالياً، تعذّر إعادة الطلب");
        return;
      }

      items.forEach((item) => addItem(item));

      if (skipped.length > 0) {
        toast.error(`تم تجاهل أصناف غير متاحة: ${skipped.join("، ")}`);
      }

      toast.success("تمت إضافة الطلب إلى السلة");
      router.push("/cart");
    } catch {
      toast.error("تعذّر إعادة الطلب، حاول مرة أخرى");
    } finally {
      setIsReordering(false);
    }
  };

  const StatusIcon = order ? statusIcons[order.status] : Clock;

  return (
    <div className="min-h-screen bg-paper py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">من البيت للباب</p>
          </div>
          <div className="mb-8 border-b border-line pb-4">
            <h1 className="font-display text-3xl font-bold text-ink-900 md:text-4xl">
              تتبع الطلب
            </h1>
            <p className="mt-2 text-sm text-ink-500">
              اكتب رقم الطلب وشوف آخر تحديث لحالته.
            </p>
          </div>

          {/* نموذج البحث */}
          <div className="ticket mb-6 p-5 md:p-6">
            <label
              htmlFor="order-number"
              className="mb-2 block text-sm font-bold text-ink-700"
            >
              رقم الطلب
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="order-number"
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="field num flex-1 text-right"
                placeholder="أدخل رقم الطلب"
              />
              <button
                onClick={() => handleSearch()}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 px-6 py-3 font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22] disabled:cursor-not-allowed disabled:border-ink-300 disabled:bg-ink-300 disabled:shadow-none"
              >
                <Search className="h-5 w-5" />
                بحث
              </button>
            </div>

            {/* الطلبات السابقة */}
            {previousOrders.length > 0 && !order && (
              <div className="perforated mt-4 pt-4">
                <p className="mb-2 text-xs font-bold text-ink-500">
                  طلباتك السابقة
                </p>
                <div className="flex flex-wrap gap-2">
                  {previousOrders.map((prevOrder) => (
                    <button
                      key={prevOrder}
                      onClick={() => {
                        setOrderNumber(prevOrder);
                        handleSearch(prevOrder);
                      }}
                      className="num rounded-[3px] border border-line bg-surface px-2.5 py-1 text-xs font-bold text-ink-700 transition-colors hover:border-ink-400 hover:text-brand-700"
                    >
                      {prevOrder}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* رسالة خطأ */}
          {error && (
            <div className="mb-6 flex items-center gap-2 border border-brand-300 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
          )}

          {/* تفاصيل الطلب */}
          {order && (
            <div className="space-y-5">
              {/* الحالة */}
              <div className="ticket p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-bold text-ink-900">
                    حالة الطلب
                  </h2>
                  <div
                    className={`stamp border-[1.5px] px-3 py-1.5 ${
                      statusColors[order.status]
                    }`}
                  >
                    <StatusIcon className="h-4 w-4" />
                    <span className="font-bold">{order.status}</span>
                  </div>
                </div>

                <div className="perforated mt-5 grid grid-cols-2 gap-4 pt-4 text-sm">
                  <div>
                    <p className="text-xs font-bold text-ink-400">رقم الطلب</p>
                    <p className="num mt-0.5 font-mono font-bold text-ink-900">
                      {order.orderNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink-400">
                      تاريخ الطلب
                    </p>
                    <p className="mt-0.5 font-bold text-ink-900">
                      {new Date(order.createdAt).toLocaleDateString("ar-EG")}
                    </p>
                  </div>
                </div>
              </div>

              {/* إعادة الطلب */}
              <div className="ticket flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center md:p-6">
                <div>
                  <h2 className="font-display text-lg font-bold text-ink-900">
                    تحب تطلب نفس الطلب تاني؟
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">
                    هنضيف كل الأصناف المتاحة بسعرها الحالي إلى السلة.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReorder}
                  disabled={isReordering}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[4px] border border-ink-900 bg-surface px-5 py-2.5 font-bold text-ink-900 shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] disabled:cursor-not-allowed disabled:border-ink-300 disabled:text-ink-400 disabled:shadow-none"
                >
                  {isReordering ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <RotateCcw className="h-5 w-5" />
                  )}
                  {isReordering ? "جاري التحضير..." : "اطلب تاني"}
                </button>
              </div>

              {/* معلومات التوصيل */}
              <div className="ticket p-5 md:p-6">
                <h2 className="font-display text-lg font-bold text-ink-900">
                  معلومات التوصيل
                </h2>
                <div className="perforated mt-4 grid gap-3 pt-4 text-sm sm:grid-cols-2">
                  {[
                    ["الاسم", order.customerName],
                    ["الهاتف", order.phone],
                    ["المنطقة", order.area],
                    ["العنوان", order.address],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-3 border-b border-line/70 pb-2 last:border-0"
                    >
                      <span className="shrink-0 text-ink-500">{label}</span>
                      <span className="text-left font-bold text-ink-900">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* المنتجات */}
              <div className="ticket p-5 md:p-6">
                <h2 className="font-display text-lg font-bold text-ink-900">
                  المنتجات
                </h2>
                <div className="perforated mt-4 pt-2">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between gap-3 border-b border-line/70 py-3 last:border-0"
                    >
                      <div>
                        <p className="font-bold text-ink-900">{item.name}</p>
                        <p className="num mt-0.5 text-sm text-ink-500">
                          {formatQty(item.actualQuantity ?? item.quantity)}{" "}
                          {item.unit} × {item.price} جنيه
                        </p>
                        {item.actualQuantity != null &&
                          item.actualQuantity !== item.quantity && (
                            <p className="text-xs text-amber-700">
                              الوزن الفعلي بعد التحضير (المطلوب{" "}
                              {formatQty(item.quantity)} {item.unit})
                            </p>
                          )}
                      </div>
                      <p className="num shrink-0 font-bold text-ink-900">
                        {formatMoney(
                          (item.actualQuantity ?? item.quantity) * item.price,
                        )}{" "}
                        جنيه
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2 border-t border-dashed border-line pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ink-500">المجموع الفرعي</span>
                    <span className="num font-bold text-ink-900">
                      {order.subTotal} جنيه
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-500">رسوم التوصيل</span>
                    <span className="num font-bold text-ink-900">
                      {order.deliveryPrice} جنيه
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-3">
                    <span className="font-bold text-ink-900">الإجمالي</span>
                    <span className="num font-display text-2xl font-bold text-brand-700">
                      {order.totalAmount}{" "}
                      <span className="text-xs font-semibold text-ink-500">
                        جنيه
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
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
      <TrackOrderContent />
    </Suspense>
  );
}
