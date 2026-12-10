import Link from "next/link";
import { Phone, User } from "lucide-react";
import Logo from "@/components/Logo";

const quickLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/offers", label: "العروض" },
  { href: "/track-order", label: "تتبع الطلب" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink-900 text-ink-200">
      <div className="h-[3px] w-full bg-brand-700" />
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* العلامة */}
          <div>
            <Logo variant="footer" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              طيور ولحوم طازجة وعروض متجددة، مع توصيل لمنطقتك والدفع عند
              الاستلام.
            </p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-paper">روابط سريعة</h3>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-ink-300 transition-colors hover:text-paper"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* تواصل */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-paper">تواصل معنا</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5 text-sm text-ink-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span>التوصيل:</span>
                    <a
                      href="tel:+201551270329"
                      dir="ltr"
                      className="num transition-colors hover:text-paper"
                    >
                      01551270329
                    </a>
                    <span>-</span>
                    <a
                      href="tel:+201003845619"
                      dir="ltr"
                      className="num transition-colors hover:text-paper"
                    >
                      01003845619
                    </a>
                  </div>
                  <a
                    href="tel:+201206734290"
                    dir="ltr"
                    className="num w-fit transition-colors hover:text-paper"
                  >
                    01206734290
                  </a>
                </div>
              </div>
              <Link
                href="https://asportfolio-mu.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-ink-300 transition-colors hover:text-paper"
              >
                <User className="h-4 w-4 shrink-0" />
                <span>Abdelrhman Saeid</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-ink-700 pt-6 text-xs text-ink-400 sm:flex-row">
          <span>© 2026 طيور أبو عبده الزغوي. جميع الحقوق محفوظة.</span>
          <span className="stamp text-ink-300">الدفع عند الاستلام</span>
        </div>
      </div>
    </footer>
  );
}
