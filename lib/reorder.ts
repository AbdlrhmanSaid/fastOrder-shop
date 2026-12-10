import { getOffers, getProducts } from "./api";
import { normalizeQty, resolveStep } from "./quantity";
import { CartItem, Offer, Order, Product } from "./types";

export interface ReorderResult {
  items: CartItem[];
  skipped: string[];
}

// يعيد بناء سلة من طلب سابق بأسعار وخطوات الكمية الحالية
export async function buildReorderItems(order: Order): Promise<ReorderResult> {
  const [products, offers] = await Promise.all([
    getProducts().catch(() => []),
    getOffers().catch(() => []),
  ]);

  const productMap = new Map<string, Product>(
    (products as Product[]).map((product) => [product._id, product]),
  );
  const offerMap = new Map<string, Offer>(
    (offers as Offer[]).map((offer) => [offer._id, offer]),
  );

  const items: CartItem[] = [];
  const skipped: string[] = [];

  for (const orderItem of order.items) {
    const type = orderItem.type ?? "product";

    if (type === "offer") {
      const offer = offerMap.get(orderItem.productId);

      if (!offer) {
        skipped.push(orderItem.name);
        continue;
      }

      items.push({
        productId: offer._id,
        name: offer.title,
        price: offer.price,
        quantity: Math.max(1, Math.round(orderItem.quantity)),
        unit: "عرض",
        image: offer.image,
        type: "offer",
        step: 1,
        minQty: 1,
      });
      continue;
    }

    const product = productMap.get(orderItem.productId);

    if (!product) {
      skipped.push(orderItem.name);
      continue;
    }

    const step = resolveStep(
      product.step ?? (product.unit === "كيلو" ? 0.25 : 1),
    );
    const minQty = Math.max(product.minQty ?? step, step);

    items.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: normalizeQty(orderItem.quantity, step, minQty),
      unit: product.unit,
      image: product.images?.[0] || product.image || "",
      type: "product",
      step,
      minQty,
    });
  }

  return { items, skipped };
}
