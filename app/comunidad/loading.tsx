export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1810] via-[#0d0c08] to-[#1a1810]">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#f2cd4e] to-transparent" />
      
      <div className="mx-auto max-w-screen-xl px-4 py-12">
        {/* Header skeleton */}
        <div className="text-center mb-12">
          <div className="h-10 w-64 mx-auto animate-pulse rounded bg-gray-800 mb-4" />
          <div className="h-5 w-96 mx-auto animate-pulse rounded bg-gray-800" />
        </div>

        {/* Gallery grid skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array(12)
            .fill(0)
            .map((_, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-xl bg-gray-800 animate-pulse"
              >
                {/* Overlay skeleton */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0" />
                
                {/* Info skeleton */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="h-4 w-24 animate-pulse rounded bg-gray-700 mb-2" />
                  <div className="h-3 w-16 animate-pulse rounded bg-gray-700" />
                </div>
              </div>
            ))}
        </div>

        {/* Load more button skeleton */}
        <div className="flex justify-center mt-12">
          <div className="h-12 w-40 animate-pulse rounded-full bg-gray-800" />
        </div>
      </div>
    </div>
  );
}
