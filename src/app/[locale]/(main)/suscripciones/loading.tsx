export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white pt-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Hero skeleton */}
        <div className="text-center mb-16 space-y-6 animate-pulse">
          <div className="inline-flex h-9 w-40 bg-zinc-800 rounded-full" />
          <div className="h-14 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 rounded-xl w-3/4 mx-auto" />
          <div className="h-6 bg-zinc-800 rounded-lg w-1/2 mx-auto" />
          <div className="inline-flex h-12 w-64 bg-zinc-800 rounded-full" />
        </div>

        {/* Plans grid skeleton */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-20">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 animate-pulse"
            >
              <div className="p-6 space-y-6">
                {/* Icon */}
                <div className="w-16 h-16 bg-zinc-800 rounded-full mx-auto" />
                
                {/* Title */}
                <div className="space-y-2">
                  <div className="h-6 bg-zinc-800 rounded w-2/3 mx-auto" />
                  <div className="h-4 bg-zinc-800 rounded w-full mx-auto" />
                </div>

                {/* Price */}
                <div className="space-y-2 py-6 border-y border-zinc-800">
                  <div className="h-10 bg-zinc-800 rounded w-1/2 mx-auto" />
                  <div className="h-3 bg-zinc-800 rounded w-1/3 mx-auto" />
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {[...Array(6)].map((_, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-zinc-800 rounded-full flex-shrink-0" />
                      <div className="h-3 bg-zinc-800 rounded flex-1" />
                    </div>
                  ))}
                </div>

                {/* Button */}
                <div className="h-12 bg-zinc-800 rounded-xl" />
              </div>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="fixed bottom-8 right-8 flex items-center gap-3 bg-zinc-900 border border-zinc-700 rounded-full px-6 py-3 shadow-2xl">
          <div className="relative w-5 h-5">
            <div className="absolute inset-0 border-2 border-purple-600/30 rounded-full" />
            <div className="absolute inset-0 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
          </div>
          <span className="text-sm font-medium text-gray-300">Cargando planes...</span>
        </div>
      </div>
    </main>
  );
}
