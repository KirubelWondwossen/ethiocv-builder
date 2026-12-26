"use client";

import type { ReactNode } from "react";
import type { CVData } from "@/schema/cvSchema";
import { EmptyNote } from "@/utils/EmptyNote";
import { isBlank } from "@/utils/isBlank";
import { hasEntries } from "@/utils/hasEntries";
import { getFullName } from "@/utils/getFullName";

// import { sampleCV } from "./sampleCV";
const sampleCV = {
  personal: {
    fullName: "Meseret Bekele",
    email: "meseret.bekele@example.com",
    phone: "+251 911 234 567",
    address: "Hawassa, Ethiopia",
    age: 29,
    placeOfBirth: "Debre Markos",
    dateOfBirth: "1997-08-15",
    dobEC: "1989-12-07",
    sex: "Female",
    nationality: "Ethiopian",
    maritalStatus: "Single",
  },

  objective:
    "To obtain a civil service position where I can apply my education, administrative skills, and commitment to public service for the benefit of the organization and the community.",

  education: [
    {
      institution: "Addis Ababa University",
      certificate: "BSc",
      field: "Information Systems",
      place: "Addis Ababa",
      yearEC: "2009 - 2012 E.C.",
    },
    {
      institution: "Ethiopian Civil Service University",
      certificate: "Diploma",
      field: "Public Administration",
      place: "Addis Ababa",
      yearEC: "2013 E.C.",
    },
  ],

  experience: [
    {
      company: "Ministry of Innovation and Technology",
      role: "ICT Officer",
      startDate: "2021",
      endDate: "Present",
      description:
        "Provide technical support, maintain office systems, and prepare digital reports for government departments.",
    },
  ],

  skills: {
    technical: [
      "Microsoft Office",
      "Database Management",
      "Computer Maintenance",
      "Internet & Email",
      "Data Entry",
    ],
    soft: [
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Leadership",
      "Time Management",
    ],
  },

  languages: [
    {
      name: "Amharic",
      speaking: "Excellent",
      reading: "Excellent",
      writing: "Excellent",
    },
    {
      name: "English",
      speaking: "Very Good",
      reading: "Very Good",
      writing: "Good",
    },
    {
      name: "Afaan Oromo",
      speaking: "Good",
      reading: "Fair",
      writing: "Fair",
    },
  ],

  references: [
    {
      name: "Alemayehu Tadesse",
      relationship: "Department Head",
      contact: "+251 911 987 654",
    },
  ],
} as unknown as CVData;

// Civil service style CV: numbered personal-info fields and a bordered
// education table. @container-based so the info grid collapses to one
// column and tables scroll horizontally at narrow panel widths.
//
// This is the one template that uses the Government-only fields (age,
// placeOfBirth, dobEC, sex, nationality, maritalStatus) — Classic and
// Diaspora simply never read them. Blank optional fields are filtered
// out of the info grid rather than shown as "Age: " with nothing after it.
export default function GovernmentTemplate({ data = sampleCV }: { data?: CVData }) {
  const { personal, education, skills, languages } = data;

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

        <Field n="2" label="Educational background">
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

        <Field n="3" label="Qualifications">
          {hasEntries(education) ? (
            <p>
              {education[0].certificate || "Certificate"} in{" "}
              {education[0].field || "field of study"}
            </p>
          ) : (
            <EmptyNote>Add education to see your qualifications.</EmptyNote>
          )}
        </Field>

        <Field n="4" label="Language skills">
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

        <Field n="5" label="Skills">
          {hasEntries(skills?.technical) || hasEntries(skills?.soft) ? (
            <p className="wrap-break-word">
              {[...(skills.technical ?? []), ...(skills.soft ?? [])].join(", ")}
            </p>
          ) : (
            <EmptyNote>No skills added yet.</EmptyNote>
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
