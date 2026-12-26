"use client";

import { useEffect, type ComponentType } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import MainContainer from "@/components/layouts/MainContainer";
import { TemplateSelect } from "@/components/layouts/MainLayoutNavbar";
import Logo from "@/components/ui/Logo";
import ClassicTemplate from "@/components/templates/ClassicTemplate";
import GovernmentTemplate from "@/components/templates/GovernmentTemplate";
import DiasporaTemplate from "@/components/templates/DiasporaTemplate";
import useCvStore, { useCvHydrated } from "@/store/useCvStore";
import { cvSchema, type CVData, type TemplateKey } from "@/schema/cvSchema";

const templateComponents: Record<
  TemplateKey,
  ComponentType<{ data?: CVData }>
> = {
  classic: ClassicTemplate,
  government: GovernmentTemplate,
  diaspora: DiasporaTemplate,
};

function DownloadPage() {
  const router = useRouter();
  const hydrated = useCvHydrated();
  const templateKey = useCvStore((state) => state.templateKey);
  const setTemplate = useCvStore((state) => state.setTemplate);
  const data = useCvStore((state) => state.data);

  const isValid = hydrated
    ? cvSchema.safeParse({
        templateKey,
        language: useCvStore.getState().language,
        ...data,
      }).success
    : false;

  useEffect(() => {
    if (!hydrated) return;
    const result = cvSchema.safeParse(useCvStore.getState().getFullData());
    if (!result.success) {
      router.replace("/builder");
    }
  }, [hydrated, router]);

  const Template = templateComponents[templateKey] ?? ClassicTemplate;

  return (
    <MainContainer>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="mx-auto w-full px-4 sm:px-4 lg:px-6 py-2">
          <nav
            aria-label="Main"
            className="relative flex h-13 w-full items-center justify-between gap-3 rounded-full bg-white px-3 sm:px-4 py-0.5 font-sans shadow-sm"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Logo link="/" />
              <span className="hidden sm:block h-5 w-px bg-gray-200 shrink-0" />
              <h2 className="hidden sm:block font-semibold text-gray-800 truncate">
                Review and download
              </h2>
            </div>

            <TemplateSelect templateKey={templateKey} onChange={setTemplate} />
          </nav>
        </div>
      </header>

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Review and download
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Check your CV below or switch templates before downloading.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/builder"
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Back to edit</span>
            </Link>

            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-5 py-2 text-sm font-medium text-white opacity-50 cursor-not-allowed"
            >
              <Download size={16} />
              <span>Download PDF</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                Coming soon
              </span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:p-6 shadow-sm">
          <div className="rounded-lg overflow-hidden shadow-md bg-white">
            {hydrated && isValid ? (
              <Template data={data} />
            ) : (
              <div className="p-10 text-center text-sm text-gray-400">
                Loading preview...
              </div>
            )}
          </div>
        </div>
      </main>
    </MainContainer>
  );
}

export default DownloadPage;
