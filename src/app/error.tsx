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
    <div className="mx-auto min-h-[55vh] w-[min(1160px,calc(100%-48px))] py-20 max-[720px]:w-[min(calc(100%-34px),560px)]">
      <div className="rounded-[15px] border border-dashed border-line bg-surface px-6 py-13 text-center text-muted [&_h3]:mt-3.5 [&_h3]:mb-1.75 [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-4.5 [&_p]:max-w-90 [&_p]:text-xs [&_p]:leading-[1.6]">
        <AlertCircle size={26} />
        <h3>Something didn’t quite work</h3>
        <p>
          Please try again. If the issue sticks around, come back in a little
          while.
        </p>
        <button
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a]"
          onClick={reset}
        >
          <RotateCcw size={14} /> Try again
        </button>
      </div>
    </div>
  );
}
