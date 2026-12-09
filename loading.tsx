export default function Loading() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top Headlines</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border rounded p-4 animate-pulse">
            <div className="h-48 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded mt-3 w-3/4" />
            <div className="h-3 bg-gray-200 rounded mt-2 w-1/2" />
          </div>
        ))}
      </div>
    </main>
  );
}
