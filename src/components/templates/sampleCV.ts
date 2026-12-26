import type { CVData } from "@/schema/cvSchema";

export const sampleCV: CVData = {
  personal: {
    firstName: "Abel",
    middleName: "Tesfaye",
    lastName: "Bekele",
    email: "abel.tesfaye@example.com",
    phone: "+251 912 345 678",
    address: "Bole, Addis Ababa, Ethiopia",
    age: 26,
    placeOfBirth: "Bahir Dar",
    dateOfBirth: "2000-05-12",
    dobEC: "04/09/1992 E.C.",
    sex: "Male",
    nationality: "Ethiopian",
    maritalStatus: "Single",
  },

  objective:
    "Motivated and detail-oriented Software Engineer with experience building responsive web applications using React, TypeScript, and Tailwind CSS. Eager to contribute to high-impact engineering teams.",

  education: [
    {
      yearEC: "2012 - 2015 E.C.",
      institution: "Addis Ababa University",
      place: "Addis Ababa, Ethiopia",
      field: "Software Engineering",
      certificate: "Bachelor of Science",
    },
    {
      yearEC: "2016 E.C.",
      institution: "ALX Africa",
      place: "Online",
      field: "Frontend Software Engineering",
      certificate: "Professional Certificate",
    },
  ],

  experience: [
    {
      company: "Tech Solutions PLC",
      role: "Frontend Developer",
      startDate: "Jan 2024",
      endDate: "Jun 2025",
      description:
        "Developed responsive user interfaces using React and Tailwind CSS, collaborated with designers to improve usability, and integrated REST APIs.",
    },
    {
      company: "Freelance",
      role: "Web Developer",
      startDate: "Jul 2025",
      endDate: "Present",
      description:
        "Built portfolio websites and business applications, improved page performance, and maintained client projects using Next.js and TypeScript.",
    },
  ],

  skills: {
    technical: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Git",
    ],
    soft: [
      "Problem Solving",
      "Communication",
      "Teamwork",
      "Time Management",
      "Adaptability",
    ],
  },

  languages: [
    {
      name: "Amharic",
      speaking: "Native",
      reading: "Native",
      writing: "Native",
    },
    {
      name: "English",
      speaking: "Fluent",
      reading: "Fluent",
      writing: "Fluent",
    },
    {
      name: "Afaan Oromo",
      speaking: "Basic",
      reading: "Basic",
      writing: "Basic",
    },
  ],

  references: [
    {
      name: "Samuel Bekele",
      relationship: "Senior Software Engineer",
      contact: "+251 911 111 111",
    },
    {
      name: "Martha Alemu",
      relationship: "University Lecturer",
      contact: "martha.alemu@university.edu",
    },
  ],
};
