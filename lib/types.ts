// أنواع البيانات المستخدمة في المتجر

export interface Product {
  _id: string;
  name: string;
  images: string[]; // مصفوفة الصور
  image: string;    // أول صورة (virtual من الباك إند)
  description?: string;
  price: number;
  unit: "كيلو" | "قطعة";
  unitType?: "weight" | "piece"; // نوع البيع: بالوزن أو بالقطعة
  step?: number; // خطوة الكمية (مثال: 0.25 كيلو)
  minQty?: number; // أقل كمية يمكن طلبها
  inStock: boolean;
}

export interface Offer {
  _id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  includedItems: {
    productId: string;
    name: string;
    quantity: number;
    unit: string;
  }[];
  isActive: boolean;
}

export interface Area {
  _id: string;
  name: string;
  deliveryPrice: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  image: string;
  type: "product" | "offer";
  step?: number;
  minQty?: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  area: string;
  address: string;
}

export interface Order {
  orderNumber: string;
  customerName: string;
  phone: string;
  area: string;
  address: string;
  deliveryPrice: number;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    actualQuantity?: number | null;
    unit: string;
    type?: "product" | "offer";
  }[];
  subTotal: number;
  totalAmount: number;
  status:
    | "معلق"
    | "بانتظار تأكيد العميل"
    | "يتم التحضير"
    | "خرج للتوصيل"
    | "وصل"
    | "ملغي";
  createdAt: string;
}
