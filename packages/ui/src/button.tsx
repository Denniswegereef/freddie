import type { ComponentProps } from "react";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & {
  variant?: "primary" | "secondary";
};

export function Button({
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const colors =
    variant === "primary"
      ? "bg-emerald-800 text-white enabled:hover:bg-emerald-900"
      : "border border-stone-300 bg-white text-stone-800 enabled:hover:bg-stone-100";

  return (
    <button
      {...props}
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:opacity-60 ${colors}`}
    />
  );
}
