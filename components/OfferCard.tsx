"use client";

import Image from "next/image";
import { Offer } from "@/lib/types";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Check, Package, Plus, Minus } from "lucide-react";
import { useState } from "react";

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  const { addItem } = useCartStore();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      productId: offer._id,
      name: offer.title,
      price: offer.price,
      quantity,
      unit: "عرض",
      image: offer.image,
      type: "offer",
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="ticket ticket-hover flex flex-col overflow-hidden">
      {/* صورة العرض */}
      <div className="relative h-48 shrink-0 overflow-hidden border-b border-line bg-paper-deep">
        <Image
          src={offer.image}
          alt={offer.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />

        <span className="stamp absolute right-3 top-3 border-brand-700 bg-surface text-brand-700">
          عرض خاص
        </span>

        {!offer.isActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink-950/55">
            <span className="stamp rotate-[-6deg] border-2 border-brand-700 bg-surface px-4 py-2 text-sm text-brand-700">
              نفذت الكمية
            </span>
          </div>
        )}
      </div>

      {/* محتوى الكرت */}
      <div className="flex grow flex-col p-4 md:p-5">
        <h3 className="truncate font-display text-lg font-bold text-ink-900">
          {offer.title}
        </h3>

        {/* محتويات العرض */}
        <div className="perforated mt-3 grow pt-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-ink-600">
            <Package className="h-4 w-4 shrink-0 text-brand-700" />
            <span className="text-xs font-bold">مكونات العرض</span>
          </div>
          <p className="text-sm leading-relaxed text-ink-500">
            {offer.description}
          </p>
        </div>

        {/* السعر والكمية */}
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-dashed border-line pt-4">
          <div>
            <span className="block text-[10px] font-bold text-ink-400">
              السعر الإجمالي
            </span>
            <span className="num flex items-baseline gap-1 font-display text-3xl font-bold leading-tight text-ink-900">
              {offer.price.toLocaleString("ar-EG")}
              <span className="text-xs font-semibold text-ink-500">جنيه</span>
            </span>
          </div>

          {offer.isActive && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="grid h-8 w-8 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                aria-label="تقليل الكمية"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="num w-6 text-center font-bold text-ink-900">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="grid h-8 w-8 place-items-center rounded-[3px] border border-line bg-surface text-ink-600 transition-colors hover:border-ink-400 hover:text-brand-700"
                aria-label="زيادة الكمية"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* زر الإضافة */}
        {offer.isActive && (
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-[4px] border py-3 text-sm font-bold transition-all duration-150 active:translate-y-[1px] ${
              added
                ? "border-ink-900 bg-ink-900 text-paper shadow-none"
                : "border-ink-900 bg-brand-700 text-white shadow-[2px_2px_0_#1c2a22] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0_#1c2a22]"
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                تمت الإضافة للسلة
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                إضافة لطلبك
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
