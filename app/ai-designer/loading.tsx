export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1810] via-[#0d0c08] to-[#1a1810]">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#f2cd4e] to-transparent" />
      
      <div className="flex flex-col lg:flex-row h-[calc(100vh-4px)]">
        {/* Left panel - Tools skeleton */}
        <div className="w-full lg:w-80 bg-[#1a1810] border-r border-gray-800 p-4">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-8 w-8 rounded-lg bg-gray-800 animate-pulse" />
            <div className="h-6 w-32 animate-pulse rounded bg-gray-800" />
          </div>
          
          {/* Prompt input skeleton */}
          <div className="mb-6">
            <div className="h-4 w-24 animate-pulse rounded bg-gray-800 mb-2" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-gray-800" />
          </div>
          
          {/* Style selectors skeleton */}
          <div className="space-y-4 mb-6">
            <div className="h-4 w-20 animate-pulse rounded bg-gray-800" />
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-16 w-full animate-pulse rounded-lg bg-gray-800" />
              ))}
            </div>
          </div>
          
          {/* Generate button skeleton */}
          <div className="h-12 w-full animate-pulse rounded-xl bg-[#f2cd4e]/20" />
        </div>
        
        {/* Center - Canvas skeleton */}
        <div className="flex-1 flex items-center justify-center p-8 bg-[#0d0c08]">
          <div className="relative">
            {/* T-shirt mockup skeleton */}
            <div className="w-80 h-96 rounded-2xl bg-gray-800 animate-pulse flex items-center justify-center">
              <div className="w-32 h-32 rounded-lg bg-gray-700 animate-pulse" />
            </div>
          </div>
        </div>
        
        {/* Right panel - Configuration skeleton */}
        <div className="w-full lg:w-72 bg-[#1a1810] border-l border-gray-800 p-4">
          <div className="h-6 w-40 animate-pulse rounded bg-gray-800 mb-6" />
          
          {/* Product options skeleton */}
          <div className="space-y-4">
            <div>
              <div className="h-4 w-16 animate-pulse rounded bg-gray-800 mb-2" />
              <div className="flex gap-2">
                {[1, 2].map((i) => (
                  <div key={i} className="h-10 flex-1 animate-pulse rounded-lg bg-gray-800" />
                ))}
              </div>
            </div>
            <div>
              <div className="h-4 w-16 animate-pulse rounded bg-gray-800 mb-2" />
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 animate-pulse rounded-full bg-gray-800" />
                ))}
              </div>
            </div>
            <div>
              <div className="h-4 w-12 animate-pulse rounded bg-gray-800 mb-2" />
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-8 w-10 animate-pulse rounded-lg bg-gray-800" />
                ))}
              </div>
            </div>
          </div>
          
          {/* Price skeleton */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <div className="flex justify-between items-center">
              <div className="h-4 w-12 animate-pulse rounded bg-gray-800" />
              <div className="h-6 w-20 animate-pulse rounded bg-[#f2cd4e]/20" />
            </div>
          </div>
          
          {/* Add to cart button skeleton */}
          <div className="mt-4 h-12 w-full animate-pulse rounded-full bg-[#f2cd4e]/20" />
        </div>
      </div>
    </div>
  );
}
