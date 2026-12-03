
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
    console.error(error);
  }, [error]);

  return (
    <main className="error-page">
      <span className="error-icon">🍳</span>
      <h1>Something went wrong!</h1>
      <p>
        Our kitchen ran into an unexpected problem.
        Please try again.
      </p>

      <button onClick={() => reset()} className="home-button">
        Try Again
      </button>
    </main>
  );
}
