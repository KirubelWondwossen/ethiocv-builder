"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import Logo from "../ui/Logo";

const productLinks = [
  { text: "Home", href: "/" },
  { text: "Builder", href: "/builder" },
  { text: "Templates", href: "#templates" },
  { text: "How it works", href: "#how-it-works" },
];

function Footer() {
  return (
    <footer className="w-full border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12">
        <div className="flex flex-col gap-4 pb-8">
          <Logo />
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-sm">
            Build professional CVs in English and Amharic with beautifully
            designed templates made for Ethiopian job seekers.
          </p>
        </div>

        <div className="border-t border-gray-200" />

        <div className="py-8">
          <h4 className="font-semibold text-sm text-gray-800 mb-3">Product</h4>
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
            {productLinks.map((link) => (
              <li key={link.text}>
                <Link
                  href={link.href}
                  className="text-sm text-gray-600 hover:text-primary-500 transition-colors duration-200"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-gray-200" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-sm text-gray-500 text-center sm:text-left">
          <span>© 2026 EthioCV Builder</span>

          <span className="flex items-center gap-1.5">
            Built with{" "}
            <Heart size={14} className="text-primary-500 fill-primary-500" /> in
            Ethiopia
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
