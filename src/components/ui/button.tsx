import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet";
  size?: "default" | "small";
};
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className = "", variant = "primary", size = "default", ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={`button button-${variant}${size === "small" ? " button-small" : ""} ${className}`.trim()}
        {...props}
      />
    );
  },
);
