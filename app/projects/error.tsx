
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  // Use retry as the button handler, mapped to Next.js reset.
  const retry = () => {
    reset();
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Error Loading Project
      </h1>

      <p className="mt-2 text-red-500">
        {error.message}
      </p>

      <button
        onClick={retry}
        className="mt-4 rounded border px-4 py-2 underline"
      >
        Try Again
      </button>
    </main>
  );
}
