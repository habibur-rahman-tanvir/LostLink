import { forwardRef, type ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet";
  size?: "default" | "small";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className = "", variant = "primary", size = "default", ...props },
    ref,
  ) {
    const baseClass =
      "inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px";
    const variantClass = {
      primary: "border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]",
      secondary: "bg-surface text-ink",
      quiet: "border-transparent bg-transparent text-muted",
    }[variant];
    const sizeClass = size === "small" ? "min-h-9 px-3 text-xs" : "";

    return (
      <button
        ref={ref}
        className={twMerge(baseClass, variantClass, sizeClass, className)}
        {...props}
      />
    );
  },
);
