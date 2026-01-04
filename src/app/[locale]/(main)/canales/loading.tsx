export default function Loading() {
  return (
    <main className="min-h-screen bg-black text-white pt-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Hero skeleton */}
        <div className="mb-12 space-y-4 animate-pulse">
          <div className="h-12 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 rounded-xl w-3/4" />
          <div className="h-6 bg-zinc-800 rounded-lg w-1/2" />
          <div className="grid grid-cols-3 gap-4 max-w-2xl mt-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-zinc-800/50 rounded-xl border border-zinc-700" />
            ))}
          </div>
        </div>

        {/* Search skeleton */}
        <div className="mb-8 space-y-4 animate-pulse">
          <div className="h-12 bg-zinc-800 rounded-xl" />
          <div className="flex gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-10 bg-zinc-800 rounded-full w-24" />
            ))}
          </div>
        </div>

        {/* Channels grid skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 animate-pulse">
              <div className="h-32 bg-gradient-to-br from-zinc-800 to-zinc-700" />
              <div className="p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 rounded-full bg-zinc-800 -mt-10" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-4 bg-zinc-800 rounded w-3/4" />
                    <div className="h-3 bg-zinc-800 rounded w-full" />
                  </div>
                </div>
                <div className="flex justify-between pt-3 border-t border-zinc-800">
                  <div className="h-8 bg-zinc-800 rounded w-16" />
                  <div className="h-8 bg-zinc-800 rounded w-16" />
                  <div className="h-8 bg-zinc-800 rounded w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
