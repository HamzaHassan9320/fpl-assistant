"use client";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error boundary caught:", error);
  }, [error]);

  return (
    <div className="p-4">
      <h2 className="text-red-600 text-xl font-bold">Something went wrong!</h2>
      <p className="mt-2 text-sm">{error.message}</p>
      <button
        onClick={() => reset()}
        className="mt-4 px-4 py-2 rounded bg-blue-600 text-white"
      >
        Try again
      </button>
    </div>
  );
}
