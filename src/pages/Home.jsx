import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getJobs, getStats } from "../services/jobService";
import { CATEGORIES, CITIES } from "../data/jobs";
import JobCard from "../components/JobCard";
import Spinner from "../components/Spinner";

export default function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [latest, setLatest] = useState(null);
  const stats = getStats();

  useEffect(() => {
    getJobs().then((jobs) => setLatest(jobs.slice(0, 6)));
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (city) params.set("city", city);
    navigate(`/jobs?${params}`);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink">
        <div className="pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full bg-ink-soft" />
        <div className="pointer-events-none absolute -right-10 -bottom-40 size-80 rounded-full bg-[#12332f]" />
        <div className="container-page relative py-20 sm:py-28">
          <p className="eyebrow text-brand-400">Jobs across the MENA region</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-bold text-white sm:text-6xl">
            Find work. Hire talent. <span className="text-brand-400">Directly.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Verified employers, real job listings and one-click contact through WhatsApp or email. No agencies, no middlemen.
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex max-w-3xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex-row">
            <label className="sr-only" htmlFor="hero-q">Job title or skill</label>
            <input
              id="hero-q"
              className="input border-0 focus:ring-0 sm:flex-1"
              placeholder="Job title, skill or company"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <label className="sr-only" htmlFor="hero-city">City</label>
            <select id="hero-city" className="input border-0 focus:ring-0 sm:w-44" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">All cities</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <button className="btn-primary sm:px-8">Search</button>
          </form>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              ["Open jobs", stats.jobs],
              ["Companies", stats.companies],
              ["Cities", stats.cities],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate-400">{label}</dt>
                <dd className="text-3xl font-bold text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16">
        <p className="eyebrow">Browse by category</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">What kind of work are you looking for?</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/jobs?category=${c.id}`}
              className="card flex flex-col items-center gap-2 text-center transition hover:border-brand-400 hover:bg-brand-50"
            >
              <span className="text-3xl" aria-hidden="true">{c.icon}</span>
              <span className="text-sm font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest jobs */}
      <section className="bg-brand-50/60">
        <div className="container-page py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Fresh listings</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Latest jobs</h2>
            </div>
            <Link to="/jobs" className="btn-outline">View all jobs →</Link>
          </div>
          {latest ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          ) : (
            <Spinner />
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-16">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Three steps to your next job</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Search", "Filter by city, category, job type and salary to find roles that fit you."],
            ["Apply in one click", "Send your details straight to the employer. No long forms."],
            ["Talk directly", "Message the employer on WhatsApp or by email and get an answer fast."],
          ].map(([title, text], i) => (
            <li key={title} className="card">
              <span className="grid size-11 place-items-center rounded-full bg-brand-500 font-bold text-white">0{i + 1}</span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Employer call to action */}
      <section className="container-page pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-8 sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Hiring? Post a job in minutes.</h2>
            <p className="mt-2 text-slate-300">Reach job seekers across the region and get contacted directly.</p>
          </div>
          <Link to="/post-job" className="btn-primary shrink-0 px-8 py-3">Post a Job</Link>
        </div>
      </section>
    </>
  );
}
