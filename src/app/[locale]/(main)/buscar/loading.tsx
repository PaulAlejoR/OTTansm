export default function BuscarLoading() {
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Search Header Skeleton */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-zinc-800">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar Skeleton */}
            <div className="h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl animate-pulse" />
            
            {/* Filters Skeleton */}
            <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-10 w-32 bg-zinc-900 border border-zinc-800 rounded-xl animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Results Header Skeleton */}
          <div className="mb-8 space-y-2">
            <div className="h-10 w-96 bg-zinc-800 rounded-lg animate-pulse" />
            <div className="h-5 w-64 bg-zinc-800 rounded animate-pulse" />
          </div>

          {/* Results Grid Skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
                <div className="aspect-video md:aspect-[2/3] bg-zinc-900 border border-zinc-800 rounded-2xl" />
                <div className="space-y-2">
                  <div className="h-6 bg-zinc-800 rounded" />
                  <div className="h-4 bg-zinc-800 rounded w-3/4" />
                  <div className="h-4 bg-zinc-800 rounded w-1/2" />
                  <div className="flex gap-2">
                    <div className="h-6 w-20 bg-zinc-800 rounded-full" />
                    <div className="h-6 w-16 bg-zinc-800 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Loading Indicator */}
      <div className="fixed bottom-8 right-8 bg-purple-600 rounded-full p-4 shadow-2xl shadow-purple-500/50 animate-pulse">
        <svg className="w-6 h-6 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  );
}
