export default function Loading() {
  return (
    <main className="min-h-screen bg-black text-white pt-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Hero skeleton */}
        <div className="mb-12 space-y-4 animate-pulse">
          <div className="h-12 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 rounded-xl w-3/4 animate-shimmer" style={{backgroundSize: '200% 100%'}} />
          <div className="h-6 bg-zinc-800 rounded-lg w-1/2" />
          <div className="grid grid-cols-3 gap-4 max-w-2xl mt-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-zinc-800/50 rounded-xl border border-zinc-700" />
            ))}
          </div>
        </div>

        {/* Filters skeleton */}
        <div className="flex gap-3 mb-8 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 bg-zinc-800 rounded-full w-32" />
          ))}
        </div>

        {/* Streams grid skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 animate-pulse">
              <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-zinc-800 rounded w-3/4" />
                <div className="h-3 bg-zinc-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="fixed bottom-8 right-8 flex items-center gap-3 bg-zinc-900 border border-zinc-700 rounded-full px-6 py-3 shadow-2xl">
          <div className="relative w-5 h-5">
            <div className="absolute inset-0 border-2 border-red-600/30 rounded-full" />
            <div className="absolute inset-0 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
          <span className="text-sm font-medium text-gray-300">Cargando transmisiones...</span>
        </div>
      </div>
    </main>
  );
}
