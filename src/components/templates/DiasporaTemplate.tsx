"use client";

import type { ReactNode } from "react";
import type { CVData } from "@/schema/cvSchema";
import { EmptyNote } from "@/utils/EmptyNote";
import { isBlank } from "@/utils/isBlank";
import { hasEntries } from "@/utils/hasEntries";
import { joinNonBlank } from "@/utils/joinNonBlank";
import { getFullName } from "@/utils/getFullName";
import { sampleCV } from "./sampleCV";

// International/diaspora style CV: two-column sidebar layout on wide
// panels, stacking to a single column on narrow ones (@container-based).
// Uses only the fields common to all templates, same as Classic — no
// Government-only personal fields here.
export default function DiasporaTemplate({
  data = sampleCV,
}: {
  data?: CVData;
}) {
  const {
    personal,
    objective,
    education,
    experience,
    skills,
    languages,
    references,
  } = data;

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
            {hasEntries(skills?.technical) || hasEntries(skills?.soft) ? (
              <div className="space-y-2">
                {hasEntries(skills.technical) && (
                  <div>
                    <p className="text-emerald-200 text-[10px] @sm:text-xs font-medium mb-0.5">
                      Technical
                    </p>
                    {skills.technical.map((s, i) => (
                      <p
                        key={i}
                        className="text-emerald-100 text-[11px] @sm:text-xs mb-0.5 wrap-break-word"
                      >
                        {s}
                      </p>
                    ))}
                  </div>
                )}
                {hasEntries(skills.soft) && (
                  <div>
                    <p className="text-emerald-200 text-[10px] @sm:text-xs font-medium mb-0.5">
                      Soft skills
                    </p>
                    {skills.soft.map((s, i) => (
                      <p
                        key={i}
                        className="text-emerald-100 text-[11px] @sm:text-xs mb-0.5 wrap-break-word"
                      >
                        {s}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-emerald-300 text-[11px] @sm:text-xs italic">
                No skills added yet.
              </p>
            )}
          </SidebarSection>

          <SidebarSection title="Languages">
            {hasEntries(languages) ? (
              <div className="space-y-1.5">
                {languages.map((lang, i) => (
                  <div key={i}>
                    <p className="text-emerald-100 text-[11px] @sm:text-xs font-medium">
                      {lang.name || "Language"}
                    </p>
                    <p className="text-emerald-200 text-[10px] @sm:text-[11px]">
                      Speaking: {lang.speaking || "—"} · Reading:{" "}
                      {lang.reading || "—"} · Writing: {lang.writing || "—"}
                    </p>
                  </div>
                ))}
              </div>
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

          <Section title="References">
            {hasEntries(references) ? (
              references.map((ref, i) => (
                <p key={i} className="mb-1 wrap-break-word">
                  {ref.name || "Name"}, {ref.relationship || "Relationship"} —{" "}
                  {ref.contact || "Contact"}
                </p>
              ))
            ) : (
              <EmptyNote>No references added yet.</EmptyNote>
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
