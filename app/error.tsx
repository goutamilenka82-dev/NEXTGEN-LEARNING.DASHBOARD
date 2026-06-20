"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-void px-6">
      <div className="max-w-md rounded-bento border border-red-500/30 bg-red-500/5 p-8 text-center">
        <h1 className="font-display text-lg text-white">
          Something went sideways
        </h1>
        <p className="mt-2 text-sm text-red-200/80">{error.message}</p>
        <button
          onClick={reset}
          className="mt-5 rounded-lg bg-void-raised px-4 py-2 text-sm text-comet-cyan ring-1 ring-void-border transition-colors hover:ring-comet-cyan/50"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
