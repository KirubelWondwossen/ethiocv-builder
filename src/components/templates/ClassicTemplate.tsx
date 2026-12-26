"use client";

import type { ReactNode } from "react";
import type { CVData } from "@/schema/cvSchema";
import { EmptyNote } from "@/utils/EmptyNote";
import { isBlank } from "@/utils/isBlank";
import { hasEntries } from "@/utils/hasEntries";
import { joinNonBlank } from "@/utils/joinNonBlank";
import { getFullName } from "@/utils/getFullName";
import { sampleCV } from "./sampleCV";

// Private-sector style CV: prose sections, monochrome with a single emerald
// accent, no photo. Wrapped in @container so it adapts to panel width,
// not viewport width.
//
// Only uses fields common to all templates — no age/placeOfBirth/sex/
// nationality/maritalStatus/dobEC, which are Government-specific and
// simply don't apply to this template's format.
export default function ClassicTemplate({ data = sampleCV }: { data?: CVData }) {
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
  const contactLine = joinNonBlank([
    personal.phone,
    personal.email,
    personal.address,
  ]);

  return (
    <div className="@container w-full">
      <div className="mx-auto max-w-180 bg-white p-4 @sm:p-6 @lg:p-8 text-gray-900 font-sans text-xs @sm:text-sm leading-relaxed">
        <header className="border-b-2 border-emerald-700 pb-3 mb-5">
          <h1 className="text-lg @sm:text-xl @lg:text-2xl font-semibold wrap-break-word">
            {isBlank(fullName) ? (
              <span className="text-gray-400">Your Name</span>
            ) : (
              fullName
            )}
          </h1>
          {contactLine && (
            <p className="text-gray-600 mt-1 wrap-break-word">{contactLine}</p>
          )}
        </header>

        <Section title="Professional objective">
          {isBlank(objective) ? (
            <EmptyNote>Add a short professional summary.</EmptyNote>
          ) : (
            <p>{objective}</p>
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
                <p className="text-gray-600">
                  {ed.institution || "Institution"}, {ed.place || "Place"} —{" "}
                  {ed.yearEC || "Year"}
                </p>
              </div>
            ))
          ) : (
            <EmptyNote>No education added yet.</EmptyNote>
          )}
        </Section>

        <Section title="Experience">
          {hasEntries(experience) ? (
            experience.map((exp, i) => (
              <div key={i} className="mb-3">
                <p className="font-medium">
                  {exp.role || "Role"}, {exp.company || "Company"}
                </p>
                <p className="text-gray-500 text-[11px] @sm:text-xs mb-1">
                  {exp.startDate || "Start"} — {exp.endDate || "End"}
                </p>
                {!isBlank(exp.description) && <p>{exp.description}</p>}
              </div>
            ))
          ) : (
            <EmptyNote>No work experience added yet.</EmptyNote>
          )}
        </Section>

        <Section title="Skills">
          {hasEntries(skills?.technical) || hasEntries(skills?.soft) ? (
            <>
              {hasEntries(skills.technical) && (
                <p className="wrap-break-word">
                  <span className="font-medium">Technical: </span>
                  {skills.technical.join(", ")}
                </p>
              )}
              {hasEntries(skills.soft) && (
                <p className="wrap-break-word">
                  <span className="font-medium">Soft skills: </span>
                  {skills.soft.join(", ")}
                </p>
              )}
            </>
          ) : (
            <EmptyNote>No skills added yet.</EmptyNote>
          )}
        </Section>

        <Section title="Languages">
          {hasEntries(languages) ? (
            <div className="flex flex-col gap-1">
              {languages.map((lang, i) => (
                <p key={i}>
                  <span className="font-medium">
                    {lang.name || "Language"}
                  </span>{" "}
                  — Speaking: {lang.speaking || "—"}, Reading:{" "}
                  {lang.reading || "—"}, Writing: {lang.writing || "—"}
                </p>
              ))}
            </div>
          ) : (
            <EmptyNote>No languages added yet.</EmptyNote>
          )}
        </Section>

        <Section title="References">
          {hasEntries(references) ? (
            references.map((ref, i) => (
              <p key={i} className="wrap-break-word">
                {ref.name || "Name"}, {ref.relationship || "Relationship"} —{" "}
                {ref.contact || "Contact"}
              </p>
            ))
          ) : (
            <EmptyNote>No references added yet.</EmptyNote>
          )}
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-5">
      <h2 className="text-emerald-700 font-semibold uppercase text-[10px] @sm:text-xs tracking-wide mb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}
