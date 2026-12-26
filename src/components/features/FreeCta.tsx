"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "../ui/Section";
import SectionHeader from "../ui/SectionHeader";

function FreeCta() {
  return (
    <Section className="mt-8 px-6 md:px-12 lg:px-20 justify-center">
      <div className="w-full max-w-2xl mx-auto bg-white border border-gray-200 rounded-3xl shadow-sm p-8 sm:p-10 flex flex-col items-center text-center gap-4">
        <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
          Free, no signup
        </span>
        <SectionHeader>Free, no signup</SectionHeader>
        <p className="text-gray-600 font-sans font-medium text-base sm:text-lg leading-relaxed max-w-lg">
          Build and preview your CV right in your browser without creating an
          account or paying anything.
        </p>
        <Link
          href="/builder"
          className="mt-2 inline-flex gap-1.5 items-center justify-center rounded-full bg-primary-500 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-primary-600"
        >
          <span>Create my CV</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </Section>
  );
}

export default FreeCta;
