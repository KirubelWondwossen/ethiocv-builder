"use client";

import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";

export function NavBtns({
  link,
  children,
  onClick,
}: {
  link: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a
      href={link}
      onClick={onClick}
      className="rounded-full px-3 py-1.5 text-sm md:text-lg text-gray-700 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900"
    >
      {children}
    </a>
  );
}

export function NavBtnsLink({
  link,
  children,
}: {
  link: string;
  children: ReactNode;
}) {
  return (
    <Link
      className="rounded-full px-3 py-1.5 text-sm md:text-lg text-gray-700 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900"
      href={link}
    >
      {children}
    </Link>
  );
}
