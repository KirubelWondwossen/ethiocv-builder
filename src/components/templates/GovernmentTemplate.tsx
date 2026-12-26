"use client";

import type { ReactNode } from "react";
import type { CVData } from "@/schema/cvSchema";
import { EmptyNote } from "@/utils/EmptyNote";
import { isBlank } from "@/utils/isBlank";
import { hasEntries } from "@/utils/hasEntries";
import { getFullName } from "@/utils/getFullName";
import { sampleCV } from "./sampleCV";

// Civil service style CV: numbered sections and bordered tables.
// @container-based so the info grid collapses to one column and tables
// scroll horizontally at narrow panel widths.
//
// This is the one template that uses the Government-only fields (age,
// placeOfBirth, dobEC, sex, nationality, maritalStatus). Blank optional
// fields are filtered out of the info grid rather than shown empty.
export default function GovernmentTemplate({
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

  const allInfoRows: Array<[string, string | number | undefined]> = [
    ["Full name", getFullName(personal)],
    ["Age", personal.age],
    ["Sex", personal.sex],
    ["Place of birth", personal.placeOfBirth],
    ["Date of birth (E.C.)", personal.dobEC],
    ["Nationality", personal.nationality],
    ["Marital status", personal.maritalStatus],
    ["Phone", personal.phone],
  ];
  const infoRows = allInfoRows.filter(([, value]) => !isBlank(value));

  return (
    <div className="@container w-full">
      <div className="mx-auto max-w-180 bg-white p-4 @sm:p-6 @lg:p-8 text-gray-900 font-sans text-xs @sm:text-sm leading-relaxed">
        <h1 className="text-center text-base @sm:text-lg font-semibold uppercase tracking-wide mb-6">
          Curriculum Vitae
        </h1>

        <Field n="1" label="Personal information">
          {infoRows.length > 0 ? (
            <InfoGrid rows={infoRows} />
          ) : (
            <EmptyNote>Fill in your personal information.</EmptyNote>
          )}
        </Field>

        <Field n="2" label="Objective">
          {isBlank(objective) ? (
            <EmptyNote>Add a short professional summary.</EmptyNote>
          ) : (
            <p>{objective}</p>
          )}
        </Field>

        <Field n="3" label="Educational background">
          {hasEntries(education) ? (
            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-120 @lg:min-w-0 text-[11px] @sm:text-xs border border-gray-400 border-collapse mt-2">
                <thead>
                  <tr className="bg-emerald-50">
                    <Th>Year (E.C.)</Th>
                    <Th>Institution</Th>
                    <Th>Place</Th>
                    <Th>Field of study</Th>
                    <Th>Certificate</Th>
                  </tr>
                </thead>
                <tbody>
                  {education.map((ed, i) => (
                    <tr key={i}>
                      <Td>{ed.yearEC}</Td>
                      <Td>{ed.institution}</Td>
                      <Td>{ed.place}</Td>
                      <Td>{ed.field}</Td>
                      <Td>{ed.certificate}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyNote>No education added yet.</EmptyNote>
          )}
        </Field>

        <Field n="4" label="Qualifications">
          {hasEntries(education) ? (
            <ul className="list-disc list-inside space-y-0.5">
              {education.map((ed, i) => (
                <li key={i}>
                  {ed.certificate || "Certificate"} in{" "}
                  {ed.field || "field of study"}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyNote>Add education to see your qualifications.</EmptyNote>
          )}
        </Field>

        <Field n="5" label="Work experience">
          {hasEntries(experience) ? (
            <div className="space-y-2.5 mt-1">
              {experience.map((exp, i) => (
                <div key={i}>
                  <p className="font-medium">
                    {exp.role || "Role"}, {exp.company || "Company"}
                  </p>
                  <p className="text-gray-500 text-[11px] @sm:text-xs">
                    {exp.startDate || "Start"} — {exp.endDate || "End"}
                  </p>
                  {!isBlank(exp.description) && <p>{exp.description}</p>}
                </div>
              ))}
            </div>
          ) : (
            <EmptyNote>No work experience added yet.</EmptyNote>
          )}
        </Field>

        <Field n="6" label="Language skills">
          {hasEntries(languages) ? (
            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-90 @lg:min-w-0 text-[11px] @sm:text-xs border border-gray-400 border-collapse mt-2">
                <thead>
                  <tr className="bg-emerald-50">
                    <Th>Language</Th>
                    <Th>Speaking</Th>
                    <Th>Reading</Th>
                    <Th>Writing</Th>
                  </tr>
                </thead>
                <tbody>
                  {languages.map((lang, i) => (
                    <tr key={i}>
                      <Td>{lang.name}</Td>
                      <Td>{lang.speaking}</Td>
                      <Td>{lang.reading}</Td>
                      <Td>{lang.writing}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyNote>No languages added yet.</EmptyNote>
          )}
        </Field>

        <Field n="7" label="Skills">
          {hasEntries(skills?.technical) || hasEntries(skills?.soft) ? (
            <p className="wrap-break-word">
              {[...(skills.technical ?? []), ...(skills.soft ?? [])].join(", ")}
            </p>
          ) : (
            <EmptyNote>No skills added yet.</EmptyNote>
          )}
        </Field>

        <Field n="8" label="References">
          {hasEntries(references) ? (
            <div className="space-y-1">
              {references.map((ref, i) => (
                <p key={i} className="wrap-break-word">
                  {ref.name || "Name"}, {ref.relationship || "Relationship"} —{" "}
                  {ref.contact || "Contact"}
                </p>
              ))}
            </div>
          ) : (
            <EmptyNote>No references added yet.</EmptyNote>
          )}
        </Field>
      </div>
    </div>
  );
}

function Field({
  n,
  label,
  children,
}: {
  n: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-5">
      <h2 className="font-semibold text-xs @sm:text-sm mb-1">
        {n}. {label}
      </h2>
      {children}
    </section>
  );
}

function InfoGrid({
  rows,
}: {
  rows: Array<[string, string | number | undefined]>;
}) {
  return (
    <div className="grid grid-cols-1 @sm:grid-cols-2 gap-x-6 gap-y-1 mt-1">
      {rows.map(([label, value], i) => (
        <p key={i} className="wrap-break-word">
          <span className="text-gray-600">{label}: </span>
          <span className="font-medium">{value}</span>
        </p>
      ))}
    </div>
  );
}

function Th({ children }: { children: ReactNode }) {
  return (
    <th className="border border-gray-400 px-2 py-1 text-left whitespace-nowrap">
      {children}
    </th>
  );
}
function Td({ children }: { children: ReactNode }) {
  return <td className="border border-gray-400 px-2 py-1">{children}</td>;
}
