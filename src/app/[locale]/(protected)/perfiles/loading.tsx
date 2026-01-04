export default function PerfilesLoading() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Skeleton */}
        <div className="text-center mb-12">
          <div className="h-16 w-96 mx-auto bg-zinc-800 rounded-2xl animate-pulse mb-4" />
          <div className="h-6 w-64 mx-auto bg-zinc-800 rounded-lg animate-pulse" />
        </div>

        {/* Button Skeleton */}
        <div className="flex justify-center mb-8">
          <div className="h-12 w-48 bg-zinc-900 border border-zinc-800 rounded-xl animate-pulse" />
        </div>

        {/* Profiles Grid Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-4 animate-pulse">
              <div className="aspect-square bg-zinc-900 border border-zinc-800 rounded-2xl" />
              <div className="h-6 bg-zinc-800 rounded mx-auto w-3/4" />
            </div>
          ))}
        </div>

        {/* Continue Button Skeleton */}
        <div className="flex justify-center">
          <div className="h-14 w-40 bg-zinc-900 border border-zinc-800 rounded-xl animate-pulse" />
        </div>
      </div>

      {/* Floating Loading Indicator */}
      <div className="fixed bottom-8 right-8 bg-purple-600 rounded-full p-4 shadow-2xl shadow-purple-500/50 animate-pulse">
        <svg className="w-6 h-6 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </div>
    </div>
  );
}