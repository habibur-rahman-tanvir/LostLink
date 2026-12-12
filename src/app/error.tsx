"use client";
import { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
export default function ErrorPage({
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
    <div className="container" style={{ padding: "80px 0", minHeight: "55vh" }}>
      <div className="empty-state">
        <AlertCircle size={26} />
        <h3>Something didn’t quite work</h3>
        <p>
          Please try again. If the issue sticks around, come back in a little
          while.
        </p>
        <button className="button button-primary" onClick={reset}>
          <RotateCcw size={14} /> Try again
        </button>
      </div>
    </div>
  );
}
