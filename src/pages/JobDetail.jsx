import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getJobById, applyToJob, hasApplied } from "../services/jobService";
import { CATEGORIES } from "../data/jobs";
import { formatSalary, timeAgo, whatsappLink, initials } from "../utils/format";
import useSavedJobs from "../hooks/useSavedJobs";
import SaveButton from "../components/SaveButton";
import VerifiedBadge from "../components/VerifiedBadge";
import Spinner from "../components/Spinner";
import Field from "../components/FormField";

// Dynamic page: renders whichever job matches the :id in the URL.
export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(undefined); // undefined = loading, null = not found
  const { isSaved, toggle } = useSavedJobs();

  useEffect(() => {
    setJob(undefined);
    getJobById(id).then(setJob);
  }, [id]);

  if (job === undefined) return <Spinner label="Loading job…" />;

  if (job === null) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold">Job not found</h1>
        <p className="mt-2 text-slate-500">This listing may have been closed or removed.</p>
        <Link to="/jobs" className="btn-primary mt-6">Back to jobs</Link>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === job.category);

  return (
    <div className="container-page py-10">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link to="/jobs" className="hover:text-brand-600">Jobs</Link> <span aria-hidden="true">/</span>{" "}
        <span className="text-ink">{job.title}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
        <article className="space-y-6">
          <header className="card relative flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-50 text-xl font-bold text-brand-600">
              {initials(job.company.name)}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold sm:text-3xl">{job.title}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-slate-600">
                {job.company.name} {job.company.verified && <VerifiedBadge />}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">📍 {job.city}</span>
                <span className="chip">{job.type}</span>
                {category && <span className="chip">{category.icon} {category.name}</span>}
                <span className="chip">🕒 {timeAgo(job.postedAt)}</span>
              </div>
            </div>
            <SaveButton saved={isSaved(job.id)} onToggle={() => toggle(job.id)} className="absolute top-4 right-4 sm:static" />
          </header>

          <section className="card">
            <h2 className="text-lg font-semibold">About the role</h2>
            <p className="mt-2 leading-relaxed text-slate-700">{job.description}</p>

            <h2 className="mt-6 text-lg font-semibold">Requirements</h2>
            <ul className="mt-2 space-y-2">
              {job.requirements.map((r) => (
                <li key={r} className="flex gap-2 text-slate-700">
                  <span className="text-mint" aria-hidden="true">✓</span> {r}
                </li>
              ))}
            </ul>

            <h2 className="mt-6 text-lg font-semibold">Skills</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {job.skills.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </section>

          {job.company.about && (
            <section className="card">
              <h2 className="text-lg font-semibold">About {job.company.name}</h2>
              <p className="mt-2 text-slate-700">{job.company.about}</p>
            </section>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            <p className="text-sm text-slate-500">Salary</p>
            <p className="text-xl font-bold">{formatSalary(job.salaryMin, job.salaryMax)}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center text-sm">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-lg font-bold">{job.views}</p>
                <p className="text-slate-500">views</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-lg font-bold">{job.applicants}</p>
                <p className="text-slate-500">applicants</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <a className="btn-whatsapp" href={whatsappLink(job.whatsapp, job.title)} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
              <a className="btn-outline" href={`mailto:${job.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}>
                Email employer
              </a>
            </div>
          </div>

          <ApplyForm job={job} />
        </aside>
      </div>
    </div>
  );
}

function ApplyForm({ job }) {
  const [applied, setApplied] = useState(() => hasApplied(job.id));
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    await applyToJob(job.id, form);
    setSubmitting(false);
    setApplied(true);
  }

  if (applied) {
    return (
      <div className="card border-mint/40 bg-mint/5 text-center">
        <p className="text-3xl" aria-hidden="true">🎉</p>
        <h2 className="mt-2 font-semibold">Application sent</h2>
        <p className="mt-1 text-sm text-slate-600">Track it from your dashboard.</p>
        <Link to="/dashboard" className="btn-outline mt-4 w-full">Go to My Jobs</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
      <h2 className="font-semibold">Quick apply</h2>
      <Field id="apply-name" label="Full name" value={form.name} onChange={set("name")} error={errors.name} />
      <Field id="apply-email" label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} />
      <Field id="apply-phone" label="Phone (optional)" type="tel" value={form.phone} onChange={set("phone")} />
      <button className="btn-primary w-full" disabled={submitting}>
        {submitting ? "Sending…" : "Apply now"}
      </button>
    </form>
  );
}
