
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Error Loading Project
      </h1>

      <p className="mt-2 text-red-500">
        {error.message}
      </p>

      <button
        onClick={reset}
        className="mt-4 rounded border px-4 py-2 underline"
      >
        Try Again
      </button>
    </main>
  );
}
