// هيكل تحميل صفحة المنتج — بنفس شكل الصفحة النهائية عشان مفيش قفزة
export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-paper">
      <div className="border-b border-line bg-surface px-4 py-3">
        <div className="container mx-auto max-w-5xl">
          <div className="h-4 w-48 animate-pulse rounded-[2px] bg-paper-deep" />
        </div>
      </div>

      <div className="px-4 py-8 md:py-12">
        <div className="container mx-auto max-w-5xl">
          <div className="ticket overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="border-b border-line bg-paper-deep p-5 md:border-b-0 md:border-l md:p-6">
                <div className="aspect-square animate-pulse rounded-[3px] border border-line bg-paper" />
              </div>
              <div className="space-y-5 p-5 md:p-7">
                <div className="h-8 w-2/3 animate-pulse rounded-[2px] bg-paper-deep" />
                <div className="h-4 w-full animate-pulse rounded-[2px] bg-paper-deep" />
                <div className="h-4 w-4/5 animate-pulse rounded-[2px] bg-paper-deep" />
                <div className="h-10 w-32 animate-pulse rounded-[2px] bg-paper-deep" />
                <div className="h-12 w-full animate-pulse rounded-[4px] bg-paper-deep" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
