"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Sparkles } from "lucide-react";
import MainContainer from "@/components/layouts/MainContainer";
import MainLayoutNavbar from "@/components/layouts/MainLayoutNavbar";
import UserForm from "@/components/features/UserForm";
import TemplatePreview from "@/components/features/TemplatePreview";
import { sampleCV } from "@/components/templates/sampleCV";
import useCvStore from "@/store/useCvStore";

function Builder() {
  const [pos, setPos] = useState(0);
  const router = useRouter();
  const setData = useCvStore((state) => state.setData);
  const reset = useCvStore((state) => state.reset);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/download");
  };

  const handleFillSample = () => {
    setData(sampleCV);
  };

  const handleStartOver = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all CV fields and start over?",
      )
    ) {
      reset();
      setPos(0);
    }
  };

  return (
    <MainContainer>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="mx-auto w-full px-4 sm:px-4 lg:px-6 py-2">
          <MainLayoutNavbar />
        </div>
      </header>

      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row gap-8 md:gap-10 px-6 md:px-12 lg:px-20 py-8 md:py-12">
        <div className="flex flex-col items-start gap-2 w-full flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <button
              type="button"
              onClick={handleFillSample}
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Sparkles size={14} className="text-primary-600" />
              <span>Fill with sample data</span>
            </button>
            <button
              type="button"
              onClick={handleStartOver}
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-medium text-gray-600 hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Start over</span>
            </button>
          </div>

          <UserForm onSubmit={handleSubmit} pos={pos} setPos={setPos} />
        </div>

        <TemplatePreview />
      </div>
    </MainContainer>
  );
}

export default Builder;
