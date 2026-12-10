"use client";

import { useMemo, useState } from "react";
import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import { Search, X, PackageSearch, ArrowDownUp } from "lucide-react";

type Sort = "default" | "price-asc" | "price-desc";

// تطبيع النص العربي: نشيل التشكيل ونوحّد الألف والتاء المربوطة والياء
function normalizeArabic(value: string) {
  return value
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

interface ProductsBrowserProps {
  products: Product[];
}

export default function ProductsBrowser({ products }: ProductsBrowserProps) {
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("default");

  // أنواع الوحدات بتتكوّن من البيانات نفسها، فأي منتج جديد يظهر فلتره تلقائيًا
  const units = useMemo(
    () => Array.from(new Set(products.map((product) => product.unit))),
    [products],
  );

  const visibleProducts = useMemo(() => {
    const words = normalizeArabic(query).split(" ").filter(Boolean);

    const filtered = products.filter((product) => {
      if (unit !== "all" && product.unit !== unit) return false;
      if (inStockOnly && !product.inStock) return false;
      if (words.length === 0) return true;

      const name = normalizeArabic(product.name);
      return words.every((word) => name.includes(word));
    });

    if (sort === "default") return filtered;

    return [...filtered].sort((a, b) =>
      sort === "price-asc" ? a.price - b.price : b.price - a.price,
    );
  }, [products, query, unit, inStockOnly, sort]);

  const hasFilters = query !== "" || unit !== "all" || inStockOnly;

  const resetFilters = () => {
    setQuery("");
    setUnit("all");
    setInStockOnly(false);
    setSort("default");
  };

  return (
    <div>
      {/* شريط البحث والفلاتر */}
      <div className="ticket mb-5 p-4 md:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="دوّر على منتج بالاسم…"
              aria-label="بحث في المنتجات"
              className="field pr-10 pl-10 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute left-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-[3px] text-ink-400 transition-colors hover:bg-paper-deep hover:text-ink-700"
                aria-label="مسح البحث"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="products-sort"
              className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-500"
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
              الترتيب
            </label>
            <select
              id="products-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="field w-auto py-2.5 text-sm font-semibold"
            >
              <option value="default">الافتراضي</option>
              <option value="price-asc">الأرخص أولًا</option>
              <option value="price-desc">الأغلى أولًا</option>
            </select>
          </div>
        </div>

        {/* فلاتر سريعة */}
        <div className="perforated mt-4 flex flex-wrap items-center gap-2 pt-4">
          <span className="text-xs font-bold text-ink-400">الوحدة:</span>
          <button
            type="button"
            onClick={() => setUnit("all")}
            aria-pressed={unit === "all"}
            className={`rounded-[3px] border px-3 py-1.5 text-xs font-bold transition-colors ${
              unit === "all"
                ? "border-ink-900 bg-ink-900 text-paper"
                : "border-line bg-surface text-ink-600 hover:border-ink-400 hover:text-ink-900"
            }`}
          >
            الكل
          </button>
          {units.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setUnit(item)}
              aria-pressed={unit === item}
              className={`rounded-[3px] border px-3 py-1.5 text-xs font-bold transition-colors ${
                unit === item
                  ? "border-ink-900 bg-ink-900 text-paper"
                  : "border-line bg-surface text-ink-600 hover:border-ink-400 hover:text-ink-900"
              }`}
            >
              {item}
            </button>
          ))}

          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />

          <button
            type="button"
            onClick={() => setInStockOnly((value) => !value)}
            aria-pressed={inStockOnly}
            className={`rounded-[3px] border px-3 py-1.5 text-xs font-bold transition-colors ${
              inStockOnly
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-line bg-surface text-ink-600 hover:border-ink-400 hover:text-ink-900"
            }`}
          >
            المتوفر فقط
          </button>
        </div>
      </div>

      {/* عدد النتائج */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="num text-sm font-semibold text-ink-500">
          بنعرض{" "}
          <span className="font-bold text-ink-900">{visibleProducts.length}</span>{" "}
          من {products.length} منتج
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 transition-colors hover:text-brand-800"
          >
            <X className="h-3.5 w-3.5" />
            مسح الفلاتر
          </button>
        )}
      </div>

      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="ticket p-10 text-center md:p-14">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-[4px] border border-line bg-paper">
            <PackageSearch className="h-7 w-7 text-brand-700" />
          </div>
          <h2 className="font-display text-xl font-bold text-ink-900">
            مفيش منتج بالشكل ده
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-500">
            جرّب كلمة أقصر، أو شيل فلتر الوحدة، أو اعرض كل المنتجات من الأول.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-[4px] border border-ink-900 bg-surface px-5 py-2.5 text-sm font-bold text-ink-900 shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px]"
          >
            <X className="h-4 w-4" />
            امسح البحث والفلاتر
          </button>
        </div>
      )}
    </div>
  );
}
