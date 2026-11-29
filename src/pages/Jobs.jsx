import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getJobs } from "../services/jobService";
import { CATEGORIES, CITIES, JOB_TYPES } from "../data/jobs";
import JobCard from "../components/JobCard";
import PageHeader from "../components/PageHeader";
import Spinner from "../components/Spinner";

const FILTER_KEYS = ["q", "city", "category", "type", "minSalary"];

export default function Jobs() {
  // Filters live in the URL (?city=Beirut&type=Full-time) so results can be shared and bookmarked.
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(FILTER_KEYS.map((k) => [k, params.get(k) ?? ""]));
  const [jobs, setJobs] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const paramString = params.toString();
  useEffect(() => {
    // Previous results stay on screen until the new ones arrive (no flicker while typing).
    let cancelled = false;
    getJobs(Object.fromEntries(new URLSearchParams(paramString))).then((result) => {
      if (!cancelled) setJobs(result);
    });
    return () => {
      cancelled = true;
    };
  }, [paramString]);

  function updateFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const activeCount = FILTER_KEYS.filter((k) => k !== "q" && filters[k]).length;

  return (
    <>
      <PageHeader eyebrow="Find jobs" title="Browse open positions">
        Search verified listings from employers across the MENA region.
      </PageHeader>

      <div className="container-page py-10">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="search">Search jobs</label>
          <input
            id="search"
            type="search"
            className="input sm:flex-1"
            placeholder="Search by title, company or skill…"
            value={filters.q}
            onChange={(e) => updateFilter("q", e.target.value)}
          />
          <button className="btn-outline lg:hidden" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}>
            Filters {activeCount > 0 && <span className="chip">{activeCount}</span>}
          </button>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Filter sidebar (collapsible on mobile) */}
          <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <div className="card space-y-5 lg:sticky lg:top-24">
              <Select label="City" value={filters.city} onChange={(v) => updateFilter("city", v)} options={CITIES} />
              <Select
                label="Category"
                value={filters.category}
                onChange={(v) => updateFilter("category", v)}
                options={CATEGORIES.map((c) => ({ value: c.id, label: c.name }))}
              />
              <Select label="Job type" value={filters.type} onChange={(v) => updateFilter("type", v)} options={JOB_TYPES} />
              <div>
                <label className="label" htmlFor="minSalary">
                  Minimum salary: <span className="text-brand-600">${Number(filters.minSalary || 0).toLocaleString()}</span>
                </label>
                <input
                  id="minSalary"
                  type="range"
                  min="0"
                  max="4000"
                  step="250"
                  value={filters.minSalary || 0}
                  onChange={(e) => updateFilter("minSalary", e.target.value === "0" ? "" : e.target.value)}
                  className="w-full accent-brand-500"
                />
              </div>
              <button className="btn-outline w-full" onClick={() => setParams({}, { replace: true })}>
                Clear all filters
              </button>
            </div>
          </aside>

          <section aria-live="polite">
            {jobs === null ? (
              <Spinner label="Finding jobs…" />
            ) : jobs.length === 0 ? (
              <div className="card py-16 text-center">
                <p className="text-4xl" aria-hidden="true">🔍</p>
                <h2 className="mt-3 font-semibold">No jobs match these filters</h2>
                <p className="mt-1 text-sm text-slate-500">Try a different city or remove some filters.</p>
              </div>
            ) : (
              <>
                <p className="mb-4 text-sm text-slate-500">
                  {jobs.length} job{jobs.length !== 1 && "s"} found
                </p>
                <div className="grid gap-5 md:grid-cols-2">
                  {jobs.map((job) => <JobCard key={job.id} job={job} />)}
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

function Select({ label, value, onChange, options }) {
  const id = `filter-${label.toLowerCase().replace(/\s/g, "-")}`;
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Any</option>
        {options.map((o) =>
          typeof o === "string" ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>
        )}
      </select>
    </div>
  );
}
