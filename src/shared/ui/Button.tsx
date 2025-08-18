import React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "ghost";
};
export default function Button({ className = "", variant = "solid", ...rest }: Props) {
  const base =
    "inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:ring";
  const solid =
    "bg-gray-900 text-white hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200";
  const ghost =
    "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800";
  return (
    <button
      className={`${base} ${variant === "solid" ? solid : ghost} ${className}`}
      {...rest}
    />
  );
}
