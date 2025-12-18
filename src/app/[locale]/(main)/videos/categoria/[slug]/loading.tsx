export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header skeleton */}
        <div className="mb-8 animate-pulse">
          <div className="mb-4 h-6 w-48 rounded bg-gray-200"></div>
          <div className="mb-2 h-10 w-64 rounded bg-gray-200"></div>
          <div className="h-6 w-96 rounded bg-gray-200"></div>
        </div>

        {/* Filtros skeleton */}
        <div className="mb-6 flex gap-4">
          <div className="h-10 w-40 animate-pulse rounded-lg bg-gray-200"></div>
          <div className="h-10 w-40 animate-pulse rounded-lg bg-gray-200"></div>
        </div>

        {/* Grid skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="overflow-hidden rounded-lg bg-white shadow-md">
              <div className="h-48 animate-pulse bg-gray-200"></div>
              <div className="p-4">
                <div className="mb-2 h-5 animate-pulse rounded bg-gray-200"></div>
                <div className="mb-2 h-5 w-3/4 animate-pulse rounded bg-gray-200"></div>
                <div className="flex justify-between">
                  <div className="h-4 w-16 animate-pulse rounded bg-gray-200"></div>
                  <div className="h-4 w-20 animate-pulse rounded bg-gray-200"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
