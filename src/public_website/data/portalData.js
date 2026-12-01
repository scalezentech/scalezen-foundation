export const programs = [
  {
    id: "navodaya-prep",
    slug: "navodaya-entrance-preparation",
    title: "Navodaya Entrance Preparation",
    category: "Exam preparation",
    audience: "Students in Classes 5–6",
    classes: ["Class 5", "Class 6"],
    exam: "Navodaya entrance examination",
    medium: ["English", "Marathi"],
    locations: ["Maharashtra", "To be confirmed"],
    syllabus:
      "Reasoning, arithmetic and language skills (indicative topics only; final syllabus must follow the official examination notice).",
    applicationWindow: "To be announced",
    availableSeats: "To be announced",
    format: "Guided learning · Practice assessments",
    description:
      "Structured preparation support for students preparing for Jawahar Navodaya Vidyalaya entrance examinations.",
    longDescription:
      "A proposed learning initiative focused on strengthening foundational concepts, familiarising students with the examination pattern and building confidence through guided practice.",
    eligibility: [
      "Students in the relevant class for the upcoming entrance examination",
      "Families able to provide parent or guardian consent",
      "Students willing to participate in the proposed learning schedule",
    ],
    support: [
      "Concept-based learning material",
      "Practice questions and mock assessments",
      "Study planning and guidance",
    ],
    status: "Preview",
  },
  {
    id: "scholarship-prep",
    slug: "school-scholarship-exam-preparation",
    title: "School Scholarship Exam Preparation",
    category: "Exam preparation",
    audience: "Students in Classes 5–8",
    classes: ["Class 5", "Class 8"],
    exam: "School scholarship examinations",
    medium: ["English", "Marathi"],
    locations: ["Maharashtra", "To be confirmed"],
    syllabus:
      "Subject and topic coverage will be published after the relevant examination and programme are approved.",
    applicationWindow: "To be announced",
    availableSeats: "To be announced",
    format: "Learning support · Assessment practice",
    description:
      "Proposed support to help students prepare for school-level and state scholarship examinations.",
    longDescription:
      "This initiative is intended to make structured scholarship preparation more accessible through topic-wise practice, learning resources and regular progress checks.",
    eligibility: [
      "Students enrolled in the relevant class",
      "Interest in scholarship examination preparation",
      "Parent or guardian consent for applicants under 18",
    ],
    support: [
      "Topic-wise practice material",
      "Revision plans and assessments",
      "Learning progress guidance",
    ],
    status: "Preview",
  },
  {
    id: "digital-learning",
    slug: "digital-learning-support",
    title: "Digital Learning Support",
    category: "Learning access",
    audience: "School students",
    classes: [
      "Class 5",
      "Class 6",
      "Class 7",
      "Class 8",
      "Class 9",
      "Class 10",
    ],
    exam: "General school learning",
    medium: ["English", "Marathi"],
    locations: ["Maharashtra", "Remote access subject to availability"],
    syllabus:
      "Subject coverage and digital resources will be confirmed before launch.",
    applicationWindow: "To be announced",
    availableSeats: "To be announced",
    format: "Digital resources · Self-paced learning",
    description:
      "A proposed collection of accessible digital learning resources for students and families.",
    longDescription:
      "The initiative aims to help learners access useful educational content and build confidence with digital learning tools, subject to programme readiness and resource availability.",
    eligibility: [
      "School students seeking supplementary learning support",
      "Access to a phone, tablet or computer where possible",
      "Parent or guardian consent for minors",
    ],
    support: [
      "Curated learning resources",
      "Digital study guidance",
      "Self-paced practice activities",
    ],
    status: "Preview",
  },
  {
    id: "student-guidance",
    slug: "student-guidance-and-mentorship",
    title: "Student Guidance & Mentorship",
    category: "Student development",
    audience: "Middle and secondary school students",
    classes: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
    exam: "Educational guidance",
    medium: ["English", "Marathi"],
    locations: ["To be confirmed"],
    syllabus:
      "Not applicable; guidance topics and mentor availability will be confirmed before launch.",
    applicationWindow: "To be announced",
    availableSeats: "To be announced",
    format: "Mentorship · Educational guidance",
    description:
      "Proposed guidance to help students understand learning pathways and make informed educational decisions.",
    longDescription:
      "A planned support initiative connecting students with guidance on study habits, educational choices and confidence-building. Mentor availability and eligibility will be published before enrolment opens.",
    eligibility: [
      "Students seeking educational guidance",
      "Parent or guardian consent for minors",
      "Availability for scheduled guidance sessions",
    ],
    support: [
      "Study habit guidance",
      "Educational pathway discussions",
      "Goal-setting support",
    ],
    status: "Preview",
  },
];

export const normalizePublicProgramme = (row) => {
  if (!row) return null;
  const template =
    programs.find((p) => p.slug === row.slug) || {};

  return {
    ...template,
    id: row.id,
    slug: row.slug,
    title: row.name || template.title || "",
    category: row.category || template.category || "Education",
    description: row.description || template.description || "",
    longDescription:
      row.overview || row.description || template.longDescription || "",
    audience: template.audience || "School & Junior College Students",
    classes: template.classes || ["Class 9", "Class 10", "Class 11", "Class 12"],
    exam: template.exam || row.category || "Educational Support",
    medium: template.medium || ["English", "Marathi"],
    locations: template.locations || ["Maharashtra"],
    syllabus:
      template.syllabus ||
      row.overview ||
      "Published syllabus and learning schedule available upon approval.",
    applicationWindow: template.applicationWindow || "Open",
    availableSeats: template.availableSeats || "Subject to capacity",
    format: template.format || "Guided learning · Practice support",
    eligibility: template.eligibility || [
      "Students enrolled in an eligible school or college",
      "Parent or guardian consent for applicants under 18",
    ],
    support: template.support || [
      "Structured learning guidance",
      "Practice and assessment materials",
      "Zero-fee student support",
    ],
    status: row.status === "active" ? "Active" : row.status || "Active",
  };
};

export const resources = [
  {
    id: "study-planner",
    slug: "weekly-study-planner",
    title: "Weekly Study Planner",
    type: "Planning template",
    audience: "Classes 5–10",
    description:
      "A simple weekly structure for organising study time, revision and practice.",
    content: [
      "Write down subjects and upcoming school work.",
      "Set one realistic learning goal for each study session.",
      "Keep short revision blocks throughout the week.",
      "Review progress at the end of the week and adjust the next plan.",
    ],
    tag: "Study skills",
  },
  {
    id: "exam-checklist",
    slug: "exam-preparation-checklist",
    title: "Exam Preparation Checklist",
    type: "Preparation guide",
    audience: "Students and parents",
    description:
      "A practical checklist for preparing calmly and consistently for an examination.",
    content: [
      "Understand the syllabus and examination pattern.",
      "Break topics into smaller learning goals.",
      "Practise questions and review mistakes.",
      "Prepare required materials the day before the examination.",
      "Maintain sleep, breaks and a manageable routine.",
    ],
    tag: "Exam readiness",
  },
  {
    id: "parent-guide",
    slug: "parent-learning-support-guide",
    title: "Parent Learning Support Guide",
    type: "Family guide",
    audience: "Parents and guardians",
    description:
      "Ways families can create a supportive learning environment at home.",
    content: [
      "Create a quiet and consistent study space where possible.",
      "Ask children what they learned instead of focusing only on marks.",
      "Encourage questions and celebrate steady effort.",
      "Speak with teachers when a child needs additional support.",
    ],
    tag: "Family support",
  },
  {
    id: "digital-safety",
    slug: "digital-learning-safety",
    title: "Digital Learning Safety",
    type: "Digital literacy guide",
    audience: "Students and families",
    description:
      "Basic practices for safer and more focused use of digital learning tools.",
    content: [
      "Use trusted websites and learning platforms.",
      "Never share passwords or personal details with strangers.",
      "Ask a parent or trusted adult before downloading files.",
      "Take regular screen breaks and verify information from reliable sources.",
    ],
    tag: "Digital learning",
  },
];

const STORAGE = {
  applications: "szf_demo_applications_v1",
  inquiries: "szf_demo_inquiries_v1",
};

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export const getApplications = () => read(STORAGE.applications);
export const getInquiries = () => read(STORAGE.inquiries);

export const createApplication = (form) => {
  const applications = getApplications();
  const now = new Date();
  const id = `SZF${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${Math.floor(100000 + Math.random() * 900000)}`;
  const application = {
    id,
    ...form,
    submittedAt: now.toISOString(),
    status: "Submitted",
    timeline: [
      {
        title: "Application submitted",
        detail:
          "Your application has been recorded in this browser's demo data.",
        date: now.toISOString(),
        complete: true,
      },
      {
        title: "Initial review",
        detail:
          "This step is shown as a sample workflow. No real review has taken place.",
        date: null,
        complete: false,
      },
      {
        title: "Decision shared",
        detail:
          "A decision would be communicated after an authorised review process.",
        date: null,
        complete: false,
      },
    ],
    demo: true,
  };
  write(STORAGE.applications, [application, ...applications]);
  return application;
};

export const createInquiry = (form, type = "General enquiry") => {
  const inquiries = getInquiries();
  const inquiry = {
    id: `ENQ-${Date.now().toString().slice(-8)}`,
    type,
    ...form,
    submittedAt: new Date().toISOString(),
    demo: true,
  };
  write(STORAGE.inquiries, [inquiry, ...inquiries]);
  return inquiry;
};

export const findApplication = (id, phone = "") => {
  const normalized = id.trim().toUpperCase();
  return (
    getApplications().find(
      (item) =>
        item.id.toUpperCase() === normalized &&
        (!phone ||
          item.parentPhone === phone.trim() ||
          item.studentPhone === phone.trim()),
    ) || null
  );
};

export const demoTrackingIds = [
  {
    id: "SZF2026110001",
    phone: "9876543210",
    name: "Aarav Patil",
    program: "Navodaya Entrance Preparation",
    status: "Under Review",
    step: 1,
  },
  {
    id: "SZF2026110002",
    phone: "9876543211",
    name: "Ananya Sharma",
    program: "School Scholarship Exam Preparation",
    status: "More Information Required",
    step: 2,
  },
  {
    id: "SZF2026110003",
    phone: "9876543212",
    name: "Vihaan Jadhav",
    program: "Digital Learning Support",
    status: "Approved",
    step: 3,
  },
  {
    id: "SZF2026110004",
    phone: "9876543213",
    name: "Ira Deshmukh",
    program: "Student Guidance & Mentorship",
    status: "Waitlisted",
    step: 3,
  },
  {
    id: "SZF2026110005",
    phone: "9876543214",
    name: "Kabir More",
    program: "Navodaya Entrance Preparation",
    status: "Not Approved",
    step: 3,
  },
  {
    id: "SZF2026110006",
    phone: "9876543215",
    name: "Sara Kulkarni",
    program: "Digital Learning Support",
    status: "Access Activated",
    step: 4,
  },
  {
    id: "SZF2026110007",
    phone: "9876543216",
    name: "Reyansh Pawar",
    program: "School Scholarship Exam Preparation",
    status: "Completed",
    step: 5,
  },
];

export const findDemoApplication = (id, phone) => {
  const item = demoTrackingIds.find(
    (entry) =>
      entry.id === id.trim().toUpperCase() && entry.phone === phone.trim(),
  );
  if (!item) return null;
  const date = new Date(Date.now() - 86400000 * 3).toISOString();
  const titles = [
    "Application submitted",
    "Under review",
    "More information requested",
    "Decision shared",
    "Access activated",
    "Programme completed",
  ];
  const details = [
    "Application received successfully in this sample record.",
    "The application has moved to the review stage in this sample workflow.",
    "Additional information has been requested in this illustrative record. No document upload is enabled in the prototype.",
    "A sample outcome has been recorded. This is not a real selection decision.",
    "Sample programme access has been activated. No external platform access is connected in Phase 1.",
    "The sample programme journey has been marked complete.",
  ];
  const timeline = titles.map((title, index) => ({
    title,
    detail: details[index],
    date: index <= item.step ? date : null,
    complete: index <= item.step,
  }));
  return { ...item, timeline, submittedAt: date, demo: true };
};
