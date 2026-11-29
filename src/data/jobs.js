// Sample data for Phase 1 (front end only).
// The shape mirrors the PostgreSQL tables planned for Phase 2
// (companies, jobs), so the service layer can switch to the real API later.
// All companies below are fictional.

export const CITIES = ["Beirut", "Dubai", "Riyadh", "Amman", "Cairo", "Doha", "Remote"];

export const CATEGORIES = [
  { id: "software", name: "Software & IT", icon: "💻" },
  { id: "design", name: "Design & Creative", icon: "🎨" },
  { id: "marketing", name: "Marketing & Sales", icon: "📣" },
  { id: "finance", name: "Finance & Accounting", icon: "📊" },
  { id: "hospitality", name: "Hospitality & Retail", icon: "🛎️" },
  { id: "engineering", name: "Engineering", icon: "🛠️" },
];

export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export const COMPANIES = [
  { id: 1, name: "Cedar Labs", city: "Beirut", verified: true, about: "A product studio building mobile and web apps for clients across the Levant." },
  { id: 2, name: "Dunes Logistics", city: "Dubai", verified: true, about: "Regional delivery and warehousing company serving the GCC." },
  { id: 3, name: "Nakheel Finance Group", city: "Riyadh", verified: true, about: "Accounting and advisory services for small and medium businesses." },
  { id: 4, name: "Petra Creative", city: "Amman", verified: true, about: "Branding and content agency working with hospitality and retail brands." },
  { id: 5, name: "Nile Hospitality", city: "Cairo", verified: false, about: "Group of boutique hotels and cafés in Cairo and Alexandria." },
  { id: 6, name: "Pearl Engineering", city: "Doha", verified: true, about: "Civil and MEP engineering consultancy for commercial projects." },
];

export const JOBS = [
  {
    id: 1, companyId: 1, title: "Junior React Developer", category: "software", city: "Beirut",
    type: "Full-time", salaryMin: 900, salaryMax: 1400, postedAt: "2026-11-24", views: 412, applicants: 23,
    description: "Join our front-end team to build responsive web apps for clients in the region. You will work with React, Tailwind CSS and REST APIs, and ship features every sprint.",
    requirements: ["Solid HTML, CSS and JavaScript", "1+ year with React (projects count)", "Comfortable with Git and GitHub", "Good English; Arabic is a plus"],
    skills: ["React", "JavaScript", "Tailwind CSS", "Git"],
    whatsapp: "96170000001", email: "jobs@cedarlabs.example",
  },
  {
    id: 2, companyId: 1, title: "Node.js Backend Intern", category: "software", city: "Remote",
    type: "Internship", salaryMin: 300, salaryMax: 500, postedAt: "2026-11-27", views: 198, applicants: 41,
    description: "Three-month paid internship working on Express APIs and PostgreSQL databases with a senior mentor.",
    requirements: ["Basic Node.js and Express", "Understanding of SQL", "Currently studying CS or a related field"],
    skills: ["Node.js", "Express", "PostgreSQL"],
    whatsapp: "96170000001", email: "jobs@cedarlabs.example",
  },
  {
    id: 3, companyId: 2, title: "Operations Coordinator", category: "engineering", city: "Dubai",
    type: "Full-time", salaryMin: 2500, salaryMax: 3500, postedAt: "2026-11-20", views: 305, applicants: 17,
    description: "Coordinate daily delivery routes, drivers and warehouse teams. Track performance and fix bottlenecks fast.",
    requirements: ["2+ years in logistics or operations", "Strong Excel skills", "UAE driving licence preferred"],
    skills: ["Operations", "Excel", "Planning"],
    whatsapp: "971500000002", email: "careers@dunes.example",
  },
  {
    id: 4, companyId: 3, title: "Staff Accountant", category: "finance", city: "Riyadh",
    type: "Full-time", salaryMin: 2200, salaryMax: 3000, postedAt: "2026-11-18", views: 227, applicants: 12,
    description: "Prepare monthly closings, reconcile accounts and support audits for a portfolio of SME clients.",
    requirements: ["Degree in Accounting or Finance", "Knowledge of IFRS", "Experience with accounting software"],
    skills: ["Accounting", "IFRS", "Excel"],
    whatsapp: "966500000003", email: "hr@nakheelfinance.example",
  },
  {
    id: 5, companyId: 4, title: "Graphic Designer", category: "design", city: "Amman",
    type: "Full-time", salaryMin: 700, salaryMax: 1100, postedAt: "2026-11-26", views: 356, applicants: 34,
    description: "Design social media campaigns, menus and brand identities for hospitality clients.",
    requirements: ["Strong portfolio", "Adobe Illustrator and Photoshop", "Arabic and English typography"],
    skills: ["Illustrator", "Photoshop", "Branding"],
    whatsapp: "962790000004", email: "studio@petracreative.example",
  },
  {
    id: 6, companyId: 4, title: "Social Media Specialist", category: "marketing", city: "Amman",
    type: "Part-time", salaryMin: 400, salaryMax: 650, postedAt: "2026-11-22", views: 289, applicants: 29,
    description: "Plan and publish content calendars, write captions in Arabic and English, and report on engagement.",
    requirements: ["Experience managing brand accounts", "Excellent writing in Arabic and English", "Basic Canva skills"],
    skills: ["Content", "Instagram", "Copywriting"],
    whatsapp: "962790000004", email: "studio@petracreative.example",
  },
  {
    id: 7, companyId: 5, title: "Front Desk Agent", category: "hospitality", city: "Cairo",
    type: "Full-time", salaryMin: 350, salaryMax: 500, postedAt: "2026-11-25", views: 174, applicants: 19,
    description: "Welcome guests, manage check-ins and handle reservations at our Zamalek boutique hotel.",
    requirements: ["Fluent English", "Friendly and organised", "Hotel experience is a plus"],
    skills: ["Customer service", "Reservations", "English"],
    whatsapp: "201000000005", email: "jobs@nilehospitality.example",
  },
  {
    id: 8, companyId: 6, title: "Site Engineer (Civil)", category: "engineering", city: "Doha",
    type: "Contract", salaryMin: 3500, salaryMax: 4500, postedAt: "2026-11-15", views: 263, applicants: 8,
    description: "Supervise construction works on a mid-rise commercial project, coordinating with contractors and consultants.",
    requirements: ["BSc in Civil Engineering", "3+ years of site experience", "AutoCAD"],
    skills: ["Civil engineering", "AutoCAD", "Site supervision"],
    whatsapp: "97450000006", email: "recruit@pearleng.example",
  },
  {
    id: 9, companyId: 2, title: "Sales Executive", category: "marketing", city: "Dubai",
    type: "Full-time", salaryMin: 2000, salaryMax: 3200, postedAt: "2026-11-28", views: 141, applicants: 6,
    description: "Win new B2B clients for our same-day delivery service and manage existing accounts.",
    requirements: ["2+ years in B2B sales", "Strong negotiation skills", "Arabic and English"],
    skills: ["Sales", "Negotiation", "CRM"],
    whatsapp: "971500000002", email: "careers@dunes.example",
  },
  {
    id: 10, companyId: 1, title: "UI/UX Designer", category: "design", city: "Beirut",
    type: "Contract", salaryMin: 1000, salaryMax: 1600, postedAt: "2026-11-21", views: 330, applicants: 27,
    description: "Design user flows, wireframes and high-fidelity mockups in Figma for web and mobile products.",
    requirements: ["Portfolio with case studies", "Figma", "Understanding of responsive design"],
    skills: ["Figma", "UX research", "Prototyping"],
    whatsapp: "96170000001", email: "jobs@cedarlabs.example",
  },
];
