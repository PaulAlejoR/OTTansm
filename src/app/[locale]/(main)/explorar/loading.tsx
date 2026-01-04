export default function ExplorarLoading() {
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Hero Skeleton */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* Badge skeleton */}
            <div className="inline-block h-9 w-64 bg-zinc-800 rounded-full animate-pulse" />
            
            {/* Title skeleton */}
            <div className="h-20 w-96 mx-auto bg-zinc-800 rounded-2xl animate-pulse" />
            
            {/* Description skeleton */}
            <div className="h-6 w-full max-w-2xl mx-auto bg-zinc-800 rounded-lg animate-pulse" />

            {/* Search Bar skeleton */}
            <div className="max-w-2xl mx-auto pt-6">
              <div className="h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl animate-pulse" />
            </div>

            {/* Stats skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 animate-pulse">
                  <div className="h-12 w-12 bg-zinc-800 rounded-full mx-auto mb-2" />
                  <div className="h-8 bg-zinc-800 rounded mb-2" />
                  <div className="h-4 bg-zinc-800 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Type Filter skeleton */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 w-40 bg-zinc-900 border border-zinc-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>

      {/* Category Filter skeleton */}
      <div className="container mx-auto px-4 py-4">
        <div className="h-8 w-32 bg-zinc-800 rounded-lg mb-4 animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="h-12 bg-zinc-900 border border-zinc-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>

      {/* Content Grid skeleton */}
      {[...Array(3)].map((_, sectionIndex) => (
        <div key={sectionIndex} className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <div className="h-10 w-48 bg-zinc-800 rounded-lg animate-pulse" />
            <div className="h-6 w-24 bg-zinc-800 rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[...Array(6)].map((_, cardIndex) => (
              <div key={cardIndex} className="space-y-3 animate-pulse">
                <div className="aspect-[2/3] bg-zinc-900 border border-zinc-800 rounded-2xl" />
                <div className="space-y-2">
                  <div className="h-5 bg-zinc-800 rounded" />
                  <div className="h-4 bg-zinc-800 rounded w-3/4" />
                  <div className="flex gap-2">
                    <div className="h-6 w-16 bg-zinc-800 rounded-full" />
                    <div className="h-6 w-16 bg-zinc-800 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Floating Loading Indicator */}
      <div className="fixed bottom-8 right-8 bg-purple-600 rounded-full p-4 shadow-2xl shadow-purple-500/50 animate-pulse">
        <svg className="w-6 h-6 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </div>
    </div>
  );
}
