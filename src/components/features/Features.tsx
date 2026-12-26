"use client";

import {
  Eye,
  FileDown,
  FileText,
  Languages,
  LayoutTemplate,
  ShieldCheck,
} from "lucide-react";
import Section from "../ui/Section";
import SectionHeader from "../ui/SectionHeader";

const features = [
  {
    id: 1,
    title: "Free, no signup",
    icon: FileText,
    description:
      "Create a CV using a simple step-by-step form for free—no account or design experience required.",
  },
  {
    id: 2,
    title: "Live preview",
    icon: Eye,
    description:
      "See your CV update instantly as you type and preview the layout in real time.",
  },
  {
    id: 3,
    title: "Three templates",
    icon: LayoutTemplate,
    description:
      "Choose from three templates tailored for Ethiopian job seekers: Classic, Government, and Diaspora.",
  },
  {
    id: 4,
    title: "Amharic output",
    badge: "Coming soon",
    icon: Languages,
    description:
      "Amharic CV output with Ethiopic font support is coming soon. English is available now.",
  },
  {
    id: 5,
    title: "PDF download",
    badge: "Coming soon",
    icon: FileDown,
    description:
      "In-browser PDF download is coming soon. You can fill, switch templates, and review your full CV today.",
  },
  {
    id: 6,
    title: "Your data stays in your browser",
    icon: ShieldCheck,
    description:
      "Your data stays in your browser. Nothing you enter is sent to or stored on a server.",
  },
];

function Features() {
  return (
    <Section sectionId="features" className="mt-8 px-6 md:px-12 lg:px-20">
      <div className="w-full flex flex-col items-center text-center">
        <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
          Features
        </span>

        <SectionHeader className="text-gray-800 font-bold text-2xl sm:text-3xl mt-3 mb-3 max-w-2xl">
          Everything you need to create a professional CV
        </SectionHeader>

        <h3 className="text-gray-600 font-sans font-medium text-base sm:text-xl leading-relaxed max-w-xl mb-10 sm:mb-12">
          Designed for Ethiopian job seekers with live preview, three templates,
          and free access with no signup.
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full">
          {features.map((el) => (
            <Card
              key={el.id}
              title={el.title}
              badge={el.badge}
              description={el.description}
              icon={el.icon}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Features;

function Card({
  title,
  badge,
  description,
  icon: Icon,
}: {
  title: string;
  badge?: string;
  description: string;
  icon: (typeof features)[number]["icon"];
}) {
  return (
    <div className="p-5 sm:p-6 bg-white border border-gray-200 flex flex-col rounded-2xl items-start gap-3 text-left transition-all duration-200 hover:border-primary-300 hover:shadow-md">
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary-100">
          <Icon size={22} className="text-primary-600" />
        </div>
        {badge && (
          <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>
      <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
