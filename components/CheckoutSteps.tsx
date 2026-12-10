import Link from "next/link";
import { Check, ShoppingBag, MapPin, CheckCircle2 } from "lucide-react";

const steps = [
  { id: 1, label: "السلة", href: "/cart", icon: ShoppingBag },
  { id: 2, label: "بيانات التوصيل", href: "/checkout", icon: MapPin },
  { id: 3, label: "تأكيد الطلب", href: null, icon: CheckCircle2 },
] as const;

interface CheckoutStepsProps {
  current: 1 | 2 | 3;
}

export default function CheckoutSteps({ current }: CheckoutStepsProps) {
  return (
    <nav aria-label="خطوات الطلب" className="mb-6 md:mb-8">
      <ol className="flex items-center gap-2 md:gap-3">
        {steps.map((step, index) => {
          const isDone = step.id < current;
          const isActive = step.id === current;
          const Icon = step.icon;

          const content = (
            <>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-[3px] border text-xs font-bold transition-colors ${
                  isActive
                    ? "border-brand-700 bg-brand-700 text-white"
                    : isDone
                      ? "border-ink-900 bg-ink-900 text-paper"
                      : "border-line bg-surface text-ink-400"
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </span>
              <span
                className={`text-xs font-bold md:text-sm ${
                  isActive
                    ? "text-ink-900"
                    : isDone
                      ? "text-ink-700"
                      : "text-ink-400"
                }`}
              >
                {step.label}
              </span>
            </>
          );

          const className =
            "flex items-center gap-2 whitespace-nowrap py-1 " +
            (step.href && !isActive
              ? "transition-opacity hover:opacity-80"
              : "cursor-default");

          return (
            <li
              key={step.id}
              className="flex flex-1 items-center gap-2 last:flex-none"
            >
              {step.href && !isActive ? (
                <Link
                  href={step.href}
                  className={className}
                  aria-label={`الرجوع إلى ${step.label}`}
                >
                  {content}
                </Link>
              ) : (
                <span
                  className={className}
                  aria-current={isActive ? "step" : undefined}
                >
                  {content}
                </span>
              )}

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`hidden h-0 flex-1 border-t border-dashed sm:block ${
                    isDone ? "border-ink-400" : "border-line"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
