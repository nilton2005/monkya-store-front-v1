export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1810] via-[#0d0c08] to-[#1a1810]">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#f2cd4e] to-transparent" />
      <div className="mx-auto max-w-screen-xl px-4 py-8 md:py-12">
        {/* Header skeleton */}
        <div className="mb-8 md:mb-12">
          <div className="h-5 w-32 animate-pulse rounded bg-gray-800 mb-4" />
          <div className="flex items-center gap-4">
            <div className="h-8 w-24 animate-pulse rounded bg-gray-800" />
            <div>
              <div className="h-8 w-48 animate-pulse rounded bg-gray-800 mb-2" />
              <div className="h-4 w-64 animate-pulse rounded bg-gray-800" />
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Form skeleton */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="bg-[#1a1810] rounded-2xl border border-gray-800 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-800 animate-pulse" />
                <div className="h-6 w-48 animate-pulse rounded bg-gray-800" />
              </div>
              <div className="space-y-5">
                <div>
                  <div className="h-4 w-32 animate-pulse rounded bg-gray-800 mb-2" />
                  <div className="h-12 w-full animate-pulse rounded-xl bg-gray-800" />
                </div>
                <div>
                  <div className="h-4 w-40 animate-pulse rounded bg-gray-800 mb-2" />
                  <div className="h-12 w-full animate-pulse rounded-xl bg-gray-800" />
                </div>
              </div>
            </div>
          </div>

          {/* Cart summary skeleton */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-[#1a1810] rounded-2xl border border-gray-800 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-800 animate-pulse" />
                <div className="h-6 w-24 animate-pulse rounded bg-gray-800" />
              </div>
              {/* Product items skeleton */}
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-3 rounded-xl bg-gray-900/30 border border-gray-800/50"
                  >
                    <div className="h-20 w-20 flex-shrink-0 rounded-lg bg-gray-800 animate-pulse" />
                    <div className="flex-1">
                      <div className="h-4 w-32 animate-pulse rounded bg-gray-800 mb-2" />
                      <div className="h-3 w-20 animate-pulse rounded bg-gray-800 mb-3" />
                      <div className="h-4 w-16 animate-pulse rounded bg-gray-800" />
                    </div>
                  </div>
                ))}
              </div>
              {/* Button skeleton */}
              <div className="mt-6 h-14 w-full animate-pulse rounded-xl bg-gray-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
