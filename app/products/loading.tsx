// هيكل تحميل صفحة المنتجات — يمنع الشاشة الفاضية أثناء جلب البيانات
export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-paper">
      <section className="border-b border-line bg-surface">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="h-3 w-40 animate-pulse rounded-[2px] bg-paper-deep" />
          <div className="mt-4 h-9 w-44 animate-pulse rounded-[2px] bg-paper-deep" />
          <div className="mt-3 h-4 w-72 animate-pulse rounded-[2px] bg-paper-deep" />
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="ticket mb-5 p-4 md:p-5">
          <div className="h-11 w-full animate-pulse rounded-[4px] bg-paper-deep" />
          <div className="mt-4 flex gap-2">
            <div className="h-7 w-14 animate-pulse rounded-[3px] bg-paper-deep" />
            <div className="h-7 w-14 animate-pulse rounded-[3px] bg-paper-deep" />
            <div className="h-7 w-24 animate-pulse rounded-[3px] bg-paper-deep" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="ticket overflow-hidden">
              <div className="h-40 animate-pulse bg-paper-deep sm:h-48 md:h-56" />
              <div className="space-y-3 p-3 md:p-4">
                <div className="h-4 w-3/4 animate-pulse rounded-[2px] bg-paper-deep" />
                <div className="h-6 w-20 animate-pulse rounded-[2px] bg-paper-deep" />
                <div className="h-9 w-full animate-pulse rounded-[4px] bg-paper-deep" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
