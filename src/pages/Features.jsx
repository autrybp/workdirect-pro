import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

// Each feature is marked with the phase it ships in, so the roadmap is honest.
const FEATURES = [
  { icon: "🔎", title: "Search and filters", text: "Filter jobs by keyword, city, category, job type and salary. Filters are kept in the URL so searches can be shared.", phase: "Live" },
  { icon: "📄", title: "Detailed job pages", text: "Every listing has its own page with the role, requirements, skills, salary and company info.", phase: "Live" },
  { icon: "⚡", title: "One-click apply", text: "Apply with just your name and email, then track the status of every application.", phase: "Live" },
  { icon: "💬", title: "Direct contact", text: "Message employers instantly on WhatsApp with a pre-filled message, or send an email.", phase: "Live" },
  { icon: "🔖", title: "Saved jobs", text: "Bookmark jobs to come back to later from your personal dashboard.", phase: "Live" },
  { icon: "📝", title: "Post a job", text: "Employers publish a listing in minutes with a validated form.", phase: "Live" },
  { icon: "✅", title: "Verified employers", text: "Verified companies get a badge so seekers know the job is real.", phase: "Live" },
  { icon: "🔐", title: "Accounts and roles", text: "Secure sign up and login for job seekers, employers and admins using JWT.", phase: "Phase 2" },
  { icon: "👤", title: "Candidate profiles", text: "Profiles with skills, experience and a CV upload that employers can browse.", phase: "Phase 2" },
  { icon: "🛡️", title: "Admin dashboard", text: "Approve employers, moderate listings and remove fake posts.", phase: "Phase 2" },
  { icon: "📈", title: "Employer insights", text: "Views and applicant counts for each listing at a glance.", phase: "Phase 2" },
  { icon: "🗄️", title: "PostgreSQL database", text: "All users, companies, jobs and applications stored in a relational database behind an Express REST API.", phase: "Phase 2" },
];

export default function Features() {
  return (
    <>
      <PageHeader eyebrow="Features" title="Everything you need to hire and get hired">
        What WorkDirect does today, and what's coming next.
      </PageHeader>

      <section className="container-page py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card flex flex-col">
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-2xl" aria-hidden="true">{f.icon}</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    f.phase === "Live" ? "bg-mint/15 text-[#007a62]" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {f.phase}
                </span>
              </div>
              <h2 className="mt-4 font-semibold">{f.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-50/60">
        <div className="container-page grid gap-8 py-16 md:grid-cols-2">
          <div className="card">
            <p className="eyebrow">For job seekers</p>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>✓ Browse real, verified jobs near you</li>
              <li>✓ Apply in one click and track your applications</li>
              <li>✓ Talk to employers directly on WhatsApp</li>
            </ul>
            <Link to="/jobs" className="btn-primary mt-6">Find a job</Link>
          </div>
          <div className="card">
            <p className="eyebrow">For employers</p>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>✓ Post a job in minutes</li>
              <li>✓ Get a verified badge to build trust</li>
              <li>✓ See how many people view and apply</li>
            </ul>
            <Link to="/post-job" className="btn-primary mt-6">Post a job</Link>
          </div>
        </div>
      </section>
    </>
  );
}
