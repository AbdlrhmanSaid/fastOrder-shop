"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useEffect, useState } from "react";
import { formatQty } from "@/lib/quantity";
import Logo from "@/components/Logo";

const navItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/offers", label: "العروض" },
  { href: "/track-order", label: "تتبع الطلب" },
];

export default function Header() {
  const { getItemCount, loadCart, isLoaded } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoaded) {
      loadCart();
    }
  }, [isLoaded, loadCart]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const cartCount = getItemCount();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="h-[3px] w-full bg-brand-700" />
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-4 py-3">
          {/* اللوجو */}
          <Logo />

          {/* القائمة - شاشات كبيرة */}
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[15px] font-bold transition-colors ${
                    active
                      ? "text-ink-900"
                      : "text-ink-500 hover:text-ink-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-brand-700" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* السلة والقائمة */}
          <div className="flex items-center gap-2">
            <Link
              href="/cart"
              className="relative flex h-11 items-center gap-2 rounded-[4px] border border-line bg-surface px-3.5 text-ink-900 shadow-ticket transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:border-ink-300"
              aria-label={`سلة المشتريات${cartCount > 0 ? ` - ${formatQty(cartCount)} صنف` : ""}`}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden text-sm font-bold sm:inline">السلة</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-[3px] bg-brand-700 px-1 text-[11px] font-black text-white">
                  {formatQty(cartCount)}
                </span>
              )}
            </Link>

            {/* زر القائمة - شاشات صغيرة */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              className="grid h-11 w-11 place-items-center rounded-[4px] border border-line bg-surface text-ink-700 shadow-ticket transition-colors hover:bg-paper-deep md:hidden"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* القائمة المنسدلة - شاشات صغيرة */}
        {isMenuOpen && (
          <nav
            id="mobile-nav"
            className="animate-in fade-in slide-in-from-top-2 border-t border-line pb-3 pt-2 md:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-line/70 px-1 py-3 text-base font-bold transition-colors last:border-b-0 ${
                      active ? "text-brand-700" : "text-ink-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
