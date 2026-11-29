import { Link } from "react-router-dom";
import { formatSalary, timeAgo, initials } from "../utils/format";
import useSavedJobs from "../hooks/useSavedJobs";
import SaveButton from "./SaveButton";
import VerifiedBadge from "./VerifiedBadge";

export default function JobCard({ job }) {
  const { isSaved, toggle } = useSavedJobs();

  return (
    <article className="card group relative flex flex-col gap-4 transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 font-bold text-brand-600">
          {initials(job.company.name)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-ink">
            {/* The stretched link makes the whole card clickable */}
            <Link to={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:content-['']">
              {job.title}
            </Link>
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
            <span className="truncate">{job.company.name}</span>
            {job.company.verified && <VerifiedBadge />}
          </p>
        </div>
        <SaveButton saved={isSaved(job.id)} onToggle={() => toggle(job.id)} className="relative z-10" />
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="chip">📍 {job.city}</span>
        <span className="chip">{job.type}</span>
      </div>

      <div className="mt-auto flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">{formatSalary(job.salaryMin, job.salaryMax)}</span>
        <span className="text-slate-400">{timeAgo(job.postedAt)}</span>
      </div>
    </article>
  );
}
