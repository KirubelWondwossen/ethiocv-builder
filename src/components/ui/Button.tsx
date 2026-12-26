"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

function Button({
  children,
  className = "",
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-full bg-primary-500 px-5 py-2.5 text-base sm:text-lg font-medium
              text-white transition-colors hover:bg-primary-600 cursor-pointer ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
