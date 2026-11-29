// Data access layer.
// In Phase 1 these functions read the sample data and the browser's localStorage.
// In Phase 2 each one becomes an Axios call to the Express + PostgreSQL API
// (e.g. getJobs -> GET /api/jobs), and the pages that use them stay the same.

import { JOBS, COMPANIES } from "../data/jobs";

const POSTED_KEY = "workdirect.postedJobs";
const APPLIED_KEY = "workdirect.applications";

// Simulates network latency so loading states behave like a real API.
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch {
    return [];
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function withCompany(job) {
  const company = COMPANIES.find((c) => c.id === job.companyId) ?? job.company;
  return { ...job, company };
}

function allJobs() {
  return [...readStorage(POSTED_KEY), ...JOBS].map(withCompany);
}

/** Returns jobs matching the given filters, newest first. */
export async function getJobs({ q = "", city = "", category = "", type = "", minSalary = 0 } = {}) {
  await delay();
  const query = q.trim().toLowerCase();
  return allJobs()
    .filter((job) => {
      const text = `${job.title} ${job.company.name} ${job.skills.join(" ")}`.toLowerCase();
      return (
        (!query || text.includes(query)) &&
        (!city || job.city === city) &&
        (!category || job.category === category) &&
        (!type || job.type === type) &&
        job.salaryMax >= Number(minSalary || 0)
      );
    })
    .sort((a, b) => b.postedAt.localeCompare(a.postedAt));
}

/** Returns one job by id, or null if it does not exist. */
export async function getJobById(id) {
  await delay();
  return allJobs().find((job) => job.id === Number(id)) ?? null;
}

/** Headline numbers for the home page. */
export function getStats() {
  const jobs = allJobs();
  return {
    jobs: jobs.length,
    companies: new Set(jobs.map((j) => j.company.name)).size,
    cities: new Set(jobs.map((j) => j.city)).size,
  };
}

/** Saves a job posted from the "Post a Job" form. */
export async function createJob(form) {
  await delay();
  const posted = readStorage(POSTED_KEY);
  const job = {
    id: Date.now(),
    companyId: null,
    company: { id: null, name: form.companyName, city: form.city, verified: false, about: "" },
    title: form.title,
    category: form.category,
    city: form.city,
    type: form.type,
    salaryMin: Number(form.salaryMin),
    salaryMax: Number(form.salaryMax),
    postedAt: new Date().toISOString().slice(0, 10),
    views: 0,
    applicants: 0,
    description: form.description,
    requirements: form.requirements.split("\n").map((r) => r.trim()).filter(Boolean),
    skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
    whatsapp: form.whatsapp.replace(/\D/g, ""),
    email: form.email,
  };
  writeStorage(POSTED_KEY, [job, ...posted]);
  return job;
}

/** Records an application to a job. */
export async function applyToJob(jobId, applicant) {
  await delay();
  const applications = readStorage(APPLIED_KEY);
  const application = {
    id: Date.now(),
    jobId: Number(jobId),
    ...applicant,
    status: "Submitted",
    appliedAt: new Date().toISOString().slice(0, 10),
  };
  writeStorage(APPLIED_KEY, [application, ...applications]);
  return application;
}

/** Applications made from this browser, each joined with its job. */
export async function getApplications() {
  await delay();
  const jobs = allJobs();
  return readStorage(APPLIED_KEY)
    .map((a) => ({ ...a, job: jobs.find((j) => j.id === a.jobId) }))
    .filter((a) => a.job);
}

export function hasApplied(jobId) {
  return readStorage(APPLIED_KEY).some((a) => a.jobId === Number(jobId));
}
