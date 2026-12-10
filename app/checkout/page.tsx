"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { getAreas, createOrder } from "@/lib/api";
import {
  getCustomerInfo,
  saveCustomerInfo,
  addOrderNumber,
} from "@/lib/localStorage";
import {
  getSavedAddresses,
  upsertAddress,
  deleteAddress,
  SavedAddress,
} from "@/lib/addresses";
import { Area } from "@/lib/types";
import {
  ShoppingCart,
  User,
  MapPin,
  Phone,
  Home,
  Loader2,
  Trash2,
} from "lucide-react";
import { formatMoney, formatQty } from "@/lib/quantity";
import CheckoutSteps from "@/components/CheckoutSteps";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, loadCart, isLoaded, getTotal, clearCart } = useCartStore();

  const [areas, setAreas] = useState<Area[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // بيانات العميل
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    address: "",
  });

  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!isLoaded) {
      loadCart();
    }

    // تحميل العناوين المحفوظة وبيانات العميل الأخيرة
    const addresses = getSavedAddresses();
    setSavedAddresses(addresses);

    const savedInfo = getCustomerInfo();
    if (savedInfo) {
      setFormData(savedInfo);
    } else if (addresses.length > 0) {
      const { name, phone, area, address } = addresses[0];
      setFormData({ name, phone, area, address });
    }

    // تحميل المناطق
    getAreas()
      .then((data) => setAreas(data))
      .catch((err) => console.error("Error loading areas:", err));
  }, [isLoaded, loadCart]);

  // المنطقة المختارة تتحدد من البيانات نفسها بدل ما تتخزن في حالة مستقلة
  const selectedArea = useMemo<Area | null>(
    () => areas.find((area) => area.name === formData.area) ?? null,
    [areas, formData.area],
  );

  const applyAddress = (saved: SavedAddress) => {
    setFormData({
      name: saved.name,
      phone: saved.phone,
      area: saved.area,
      address: saved.address,
    });
  };

  const removeAddress = (id: string) => {
    setSavedAddresses(deleteAddress(id));
  };

  const subTotal = getTotal();
  const deliveryPrice = selectedArea?.deliveryPrice || 0;
  const totalAmount = subTotal + deliveryPrice;

  // إرجاع العميل للسلة فقط عند فتح الصفحة بسلة فارغة، وليس بعد إتمام الطلب
  useEffect(() => {
    if (!isLoaded || orderPlaced) return;

    if (cart.length === 0) {
      router.push("/cart");
    }
  }, [isLoaded, orderPlaced, cart.length, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("السلة فارغة");
      return;
    }

    if (
      !formData.name ||
      !formData.phone ||
      !formData.area ||
      !formData.address
    ) {
      setError("يرجى ملء جميع الحقول");
      return;
    }

    setLoading(true);

    try {
      // حفظ بيانات العميل والعنوان لاستخدامه في الطلبات القادمة
      saveCustomerInfo(formData);
      upsertAddress(formData);

      // إنشاء الطلب — الأسعار والإجماليات تُحسب في الباك إند من الداتابيز
      const orderData = {
        customerName: formData.name,
        phone: formData.phone,
        area: formData.area,
        address: formData.address,
        items: cart.map((item) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          unit: item.unit,
          type: item.type,
        })),
      };

      const response = await createOrder(orderData);

      // حفظ رقم الطلب
      addOrderNumber(response.orderNumber);

      // نعلّم أن الطلب تم قبل تفريغ السلة حتى لا يعيد التوجيه إلى السلة
      setOrderPlaced(true);

      // مسح السلة
      clearCart();

      // التوجيه لصفحة نجاح الطلب بدل السلة الفارغة
      router.push(`/order-success?orderNumber=${response.orderNumber}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "حدث خطأ أثناء إنشاء الطلب",
      );
      setLoading(false);
    }
  };

  if (!isLoaded || (cart.length === 0 && orderPlaced)) {
    return (
      <div className="min-h-screen bg-paper py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-ink-500">
            {orderPlaced
              ? "جاري التحويل إلى صفحة تأكيد الطلب..."
              : "جاري التحميل..."}
          </p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-paper py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <CheckoutSteps current={2} />
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">
              المرحلة الأخيرة قبل التجهيز
            </p>
          </div>
          <div className="mb-8 border-b border-line pb-4">
            <h1 className="font-display text-3xl font-bold text-ink-900 md:text-4xl">
              إتمام الطلب
            </h1>
            <p className="mt-2 text-sm text-ink-500">
              اكتب بيانات التوصيل، وراجع ملخص الطلب قبل التأكيد.
            </p>
          </div>

          {savedAddresses.length > 0 && (
            <div className="ticket mb-6 p-5">
              <div className="mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-700" />
                <h2 className="font-display text-base font-bold text-ink-900">
                  عناوينك المحفوظة
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {savedAddresses.map((saved) => (
                  <div
                    key={saved.id}
                    className="flex items-start gap-2 border border-line bg-paper p-3 transition-colors hover:border-ink-400"
                  >
                    <button
                      type="button"
                      onClick={() => applyAddress(saved)}
                      className="flex-1 text-right"
                    >
                      <span className="block text-sm font-bold text-ink-900">
                        {saved.label}
                      </span>
                      <span className="mt-1 block text-xs text-ink-500">
                        {saved.address}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-400">
                        {saved.name} — {saved.phone}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => removeAddress(saved.id)}
                      className="grid h-7 w-7 place-items-center rounded-[3px] text-ink-300 transition-colors hover:bg-brand-50 hover:text-brand-700"
                      aria-label={`حذف عنوان ${saved.label}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
            {/* نموذج البيانات */}
            <div>
              <form onSubmit={handleSubmit} className="ticket p-5 md:p-6">
                <h2 className="font-display text-xl font-bold text-ink-900">
                  بيانات التوصيل
                </h2>
                <p className="mt-1 text-xs text-ink-500">
                  كل الحقول مطلوبة عشان نقدر نوصّل الطلب صح.
                </p>

                {error && (
                  <div className="mt-4 border border-brand-300 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">
                    {error}
                  </div>
                )}

                <div className="mt-5 grid gap-4">
                  {/* الاسم */}
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-ink-700"
                    >
                      <User className="h-4 w-4 text-brand-700" />
                      الاسم الكامل
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="field"
                      placeholder="أدخل اسمك الكامل"
                      required
                    />
                  </div>

                  {/* رقم الهاتف */}
                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-ink-700"
                    >
                      <Phone className="h-4 w-4 text-brand-700" />
                      رقم الهاتف
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      dir="ltr"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="field num text-right"
                      placeholder="01xxxxxxxxx"
                      required
                    />
                  </div>

                  {/* المنطقة */}
                  <div>
                    <label
                      htmlFor="customer-area"
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-ink-700"
                    >
                      <MapPin className="h-4 w-4 text-brand-700" />
                      المنطقة
                    </label>
                    <select
                      id="customer-area"
                      value={formData.area}
                      onChange={(e) =>
                        setFormData({ ...formData, area: e.target.value })
                      }
                      className="field"
                      required
                    >
                      <option value="">اختر المنطقة</option>
                      {areas.map((area) => (
                        <option key={area._id} value={area.name}>
                          {area.name} — {area.deliveryPrice} جنيه
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* العنوان */}
                  <div>
                    <label
                      htmlFor="customer-address"
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-ink-700"
                    >
                      <Home className="h-4 w-4 text-brand-700" />
                      العنوان بالتفصيل
                    </label>
                    <textarea
                      id="customer-address"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      className="field resize-none"
                      placeholder="الشارع، رقم المبنى، الدور، الشقة..."
                      rows={3}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 py-3.5 font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22] disabled:translate-x-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:border-ink-300 disabled:bg-ink-300 disabled:shadow-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      جاري إرسال الطلب...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      تأكيد الطلب
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* ملخص الطلب */}
            <div className="ticket sticky top-24 p-5">
              <h2 className="font-display text-lg font-bold text-ink-900">
                ملخص الطلب
              </h2>

              <div className="perforated mt-4 space-y-3 pt-4">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.type}`}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <span className="text-ink-600">
                      {item.name} × {formatQty(item.quantity)} {item.unit}
                    </span>
                    <span className="num shrink-0 font-bold text-ink-900">
                      {formatMoney(item.price * item.quantity)} جنيه
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-500">المجموع الفرعي</span>
                  <span className="num font-bold text-ink-900">
                    {formatMoney(subTotal)} جنيه
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-ink-500">رسوم التوصيل</span>
                  <span className="num font-bold text-ink-900">
                    {formatMoney(deliveryPrice)} جنيه
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-dashed border-line pt-3">
                  <span className="font-bold text-ink-900">الإجمالي</span>
                  <span className="num font-display text-2xl font-bold text-brand-700">
                    {formatMoney(totalAmount)}{" "}
                    <span className="text-xs font-semibold text-ink-500">
                      جنيه
                    </span>
                  </span>
                </div>
              </div>

              <p className="mt-4 border border-dashed border-line bg-paper p-3 text-xs leading-relaxed text-ink-500">
                الدفع عند الاستلام. هيتم التواصل معك لتأكيد الطلب قبل التجهيز.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
