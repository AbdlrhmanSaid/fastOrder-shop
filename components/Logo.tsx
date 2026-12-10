import Link from "next/link";

// علامة المتجر: دجاجة بسيطة داخل مربع حبر — واضحة على 40px
function HenMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* ريش الذيل */}
      <path
        d="M7.6 19.4 3.9 15.4"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M8.6 22.1 4.4 20.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* الأرجل */}
      <path
        d="M11 25.2v3.3M15.2 25.2v3.3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* الجسم */}
      <ellipse cx="13.2" cy="20.3" rx="6.9" ry="5.2" fill="currentColor" />
      {/* الرقبة */}
      <path
        d="M17.1 17.3 20.5 13.3"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      {/* الرأس */}
      <circle cx="22.2" cy="11.5" r="3.3" fill="currentColor" />
      {/* العرف */}
      <circle cx="21.1" cy="8" r="1.3" fill="#c94f3f" />
      <circle cx="23.3" cy="7.7" r="1.5" fill="#c94f3f" />
      {/* المنقار */}
      <path d="M25 10.8 28.1 11.5 25 12.4Z" fill="#b07d21" />
      {/* العين */}
      <circle cx="23.3" cy="10.8" r="0.62" fill="#1c2a22" />
      {/* الدلاية */}
      <circle cx="24.6" cy="13.5" r="0.95" fill="#c94f3f" />
    </svg>
  );
}

interface LogoProps {
  variant?: "header" | "footer";
}

export default function Logo({ variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      aria-label="طيور أبو عبده الزغوي — الرئيسية"
      className="group flex items-center gap-2.5"
    >
      <span
        className={`grid place-items-center rounded-[4px] border text-paper transition-transform duration-150 group-hover:-rotate-3 ${
          isFooter
            ? "h-10 w-10 border-ink-600 bg-ink-800"
            : "h-10 w-10 border-ink-900 bg-ink-900 shadow-ticket"
        }`}
      >
        <HenMark className="h-7 w-7" />
      </span>

      <span className="flex flex-col">
        <span
          className={`font-display font-bold leading-none tracking-tight ${
            isFooter
              ? "text-lg text-paper"
              : "text-base text-ink-900 sm:text-xl md:text-2xl"
          }`}
        >
          طيور{" "}
          <span className={isFooter ? "text-brand-300" : "text-brand-700"}>
            أبو عبده الزغوي
          </span>
        </span>
        <span
          className={`mt-1 text-[11px] font-bold leading-none ${
            isFooter ? "text-ink-300" : "text-ink-400"
          }`}
        >
          طيور ولحوم طازجة
        </span>
      </span>
    </Link>
  );
}
