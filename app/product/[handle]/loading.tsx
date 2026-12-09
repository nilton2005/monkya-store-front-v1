export default function Loading() {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8">
      {/* Breadcrumb skeleton */}
      <div className="mb-8 flex items-center gap-2">
        <div className="h-4 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        <span className="text-neutral-400">/</span>
        <div className="h-4 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:gap-16">
        {/* Product images skeleton */}
        <div className="w-full md:w-1/2">
          {/* Main image */}
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
          {/* Thumbnails */}
          <div className="mt-4 flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-20 w-20 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800"
              />
            ))}
          </div>
        </div>

        {/* Product info skeleton */}
        <div className="w-full md:w-1/2">
          {/* Title */}
          <div className="h-10 w-3/4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800 mb-4" />
          
          {/* Price */}
          <div className="h-8 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800 mb-6" />
          
          {/* Description */}
          <div className="space-y-2 mb-8">
            <div className="h-4 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-4 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
          
          {/* Variants */}
          <div className="mb-6">
            <div className="h-4 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800 mb-3" />
            <div className="flex gap-2 flex-wrap">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-10 w-14 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800"
                />
              ))}
            </div>
          </div>
          
          {/* Color variants */}
          <div className="mb-8">
            <div className="h-4 w-12 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800 mb-3" />
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-8 w-8 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800"
                />
              ))}
            </div>
          </div>
          
          {/* Add to cart button */}
          <div className="h-14 w-full animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
        </div>
      </div>

      {/* Related products skeleton */}
      <div className="mt-16">
        <div className="h-8 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800 mb-6" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-square w-full animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
