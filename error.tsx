"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="p-6">
      <h2 className="text-red-600 font-semibold">Error: {error.message}</h2>
      <button
        onClick={() => reset()}
        className="mt-4 px-4 py-2 border rounded"
      >
        Try again
      </button>
    </main>
  );
}
