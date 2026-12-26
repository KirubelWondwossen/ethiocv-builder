"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import MainContainer from "@/components/layouts/MainContainer";
import MainLayoutNavbar from "@/components/layouts/MainLayoutNavbar";
import UserForm from "@/components/features/UserForm";
import TemplatePreview from "@/components/features/TemplatePreview";

function Builder() {
  const [pos, setPos] = useState(0);
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/download");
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
          <UserForm onSubmit={handleSubmit} pos={pos} setPos={setPos} />
        </div>

        <TemplatePreview />
      </div>
    </MainContainer>
  );
}

export default Builder;
