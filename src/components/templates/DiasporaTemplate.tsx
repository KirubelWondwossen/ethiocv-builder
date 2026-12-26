"use client";

// import { sampleCV } from "./sampleCV";
import type { ReactNode } from "react";
import type { CVData } from "@/schema/cvSchema";
import { EmptyNote } from "@/utils/EmptyNote";
import { isBlank } from "@/utils/isBlank";
import { hasEntries } from "@/utils/hasEntries";
import { joinNonBlank } from "@/utils/joinNonBlank";
import { getFullName } from "@/utils/getFullName";

const sampleCV = {
  personal: {
    fullName: "Samuel Desta",
    email: "samuel.desta@example.com",
    phone: "+1 (206) 555-1234",
    address: "Seattle, Washington, USA",

    age: 27,
    placeOfBirth: "Addis Ababa",
    dateOfBirth: "1999-04-18",
    dobEC: "1991-08-10",
    sex: "Male",
    nationality: "Ethiopian",
    maritalStatus: "Single",
  },

  objective:
    "Full-Stack Software Developer with experience building scalable web applications using React, Node.js, Express, and PostgreSQL. Passionate about delivering high-quality software, collaborating with cross-functional teams, and continuously learning modern technologies.",

  education: [
    {
      institution: "Addis Ababa University",
      certificate: "BSc",
      field: "Computer Science",
      place: "Addis Ababa",
      yearEC: "2013 - 2016 E.C.",
    },
    {
      institution: "freeCodeCamp",
      certificate: "Professional Certificate",
      field: "Full Stack Development",
      place: "Online",
      yearEC: "2024",
    },
  ],

  experience: [
    {
      company: "BlueTech Solutions",
      role: "Frontend Developer",
      startDate: "Jan 2023",
      endDate: "May 2024",
      description:
        "Built responsive React applications, collaborated with UI/UX designers, optimized application performance, and integrated REST APIs.",
    },
    {
      company: "CloudBridge Technologies",
      role: "Full Stack Developer",
      startDate: "Jun 2024",
      endDate: "Present",
      description:
        "Develop backend services using Node.js and PostgreSQL, design RESTful APIs, deploy applications with Docker, and mentor junior developers.",
    },
  ],

  skills: {
    technical: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Git",
      "GitHub",
      "AWS",
    ],
    soft: [
      "Leadership",
      "Communication",
      "Problem Solving",
      "Critical Thinking",
      "Collaboration",
      "Adaptability",
    ],
  },

  languages: [
    {
      name: "English",
      speaking: "Fluent",
      reading: "Fluent",
      writing: "Fluent",
    },
    {
      name: "Amharic",
      speaking: "Native",
      reading: "Native",
      writing: "Native",
    },
    {
      name: "French",
      speaking: "Intermediate",
      reading: "Intermediate",
      writing: "Basic",
    },
  ],

  references: [
    {
      name: "Emily Johnson",
      relationship: "Engineering Manager",
      contact: "emily.johnson@bluetech.com",
    },
    {
      name: "Michael Brown",
      relationship: "Senior Software Engineer",
      contact: "+1 (425) 555-7788",
    },
  ],
} as unknown as CVData;

// International/diaspora style CV: two-column sidebar layout on wide
// panels, stacking to a single column on narrow ones (@container-based,
// so it responds to the actual panel width from react-resizable-panels).
// International/diaspora style CV: two-column sidebar layout on wide
// panels, stacking to a single column on narrow ones. Uses only the
// fields common to all templates, same as Classic — no Government-only
// personal fields here.
export default function DiasporaTemplate({ data = sampleCV }: { data?: CVData }) {
  const { personal, objective, education, experience, skills, languages } =
    data;

  const fullName = getFullName(personal);

  return (
    <div className="@container w-full">
      <div className="mx-auto max-w-180 bg-white text-gray-900 font-sans text-xs @sm:text-sm leading-relaxed grid grid-cols-1 @md:grid-cols-3">
        <aside className="@md:col-span-1 bg-emerald-800 text-white p-5 @sm:p-6">
          <div className="w-12 h-12 @sm:w-14 @sm:h-14 rounded-full bg-emerald-600 mb-4" />
          <h1 className="text-base @sm:text-lg font-semibold leading-tight mb-4 wrap-break-word">
            {isBlank(fullName) ? (
              <span className="text-emerald-300">Your Name</span>
            ) : (
              fullName
            )}
          </h1>

          <SidebarSection title="Contact">
            {personal.phone && (
              <p className="text-emerald-100 text-[11px] @sm:text-xs break-all">
                {personal.phone}
              </p>
            )}
            {personal.email && (
              <p className="text-emerald-100 text-[11px] @sm:text-xs break-all">
                {personal.email}
              </p>
            )}
            {personal.address && (
              <p className="text-emerald-100 text-[11px] @sm:text-xs wrap-break-word">
                {personal.address}
              </p>
            )}
            {joinNonBlank([
              personal.phone,
              personal.email,
              personal.address,
            ]) === "" && (
              <p className="text-emerald-300 text-[11px] @sm:text-xs italic">
                Add your contact info.
              </p>
            )}
          </SidebarSection>

          <SidebarSection title="Skills">
            {hasEntries(skills?.technical) ? (
              skills.technical.map((s, i) => (
                <p
                  key={i}
                  className="text-emerald-100 text-[11px] @sm:text-xs mb-0.5 wrap-break-word"
                >
                  {s}
                </p>
              ))
            ) : (
              <p className="text-emerald-300 text-[11px] @sm:text-xs italic">
                No skills added yet.
              </p>
            )}
          </SidebarSection>

          <SidebarSection title="Languages">
            {hasEntries(languages) ? (
              languages.map((lang, i) => (
                <p
                  key={i}
                  className="text-emerald-100 text-[11px] @sm:text-xs mb-0.5"
                >
                  {lang.name || "Language"} — {lang.speaking || "Level"}
                </p>
              ))
            ) : (
              <p className="text-emerald-300 text-[11px] @sm:text-xs italic">
                No languages added yet.
              </p>
            )}
          </SidebarSection>
        </aside>

        <main className="@md:col-span-2 p-5 @sm:p-6">
          <Section title="Summary">
            {isBlank(objective) ? (
              <EmptyNote>Add a short professional summary.</EmptyNote>
            ) : (
              <p>{objective}</p>
            )}
          </Section>

          <Section title="Experience">
            {hasEntries(experience) ? (
              experience.map((exp, i) => (
                <div key={i} className="mb-3">
                  <p className="font-medium">{exp.role || "Role"}</p>
                  <p className="text-gray-500 text-[11px] @sm:text-xs mb-1 wrap-break-word">
                    {exp.company || "Company"} · {exp.startDate || "Start"} —{" "}
                    {exp.endDate || "End"}
                  </p>
                  {!isBlank(exp.description) && (
                    <ul className="list-disc list-inside text-gray-700">
                      <li>{exp.description}</li>
                    </ul>
                  )}
                </div>
              ))
            ) : (
              <EmptyNote>No work experience added yet.</EmptyNote>
            )}
          </Section>

          <Section title="Education">
            {hasEntries(education) ? (
              education.map((ed, i) => (
                <div key={i} className="mb-2">
                  <p className="font-medium">
                    {ed.certificate || "Certificate"},{" "}
                    {ed.field || "Field of study"}
                  </p>
                  <p className="text-gray-500 text-[11px] @sm:text-xs wrap-break-word">
                    {ed.institution || "Institution"} · {ed.yearEC || "Year"}
                  </p>
                </div>
              ))
            ) : (
              <EmptyNote>No education added yet.</EmptyNote>
            )}
          </Section>
        </main>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-4">
      <h2 className="text-emerald-800 font-semibold text-[10px] @sm:text-xs uppercase tracking-wide mb-2 border-b border-emerald-200 pb-1">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-5">
      <h3 className="text-emerald-200 font-semibold text-[10px] @sm:text-xs uppercase tracking-wide mb-1.5">
        {title}
      </h3>
      {children}
    </div>
  );
}
