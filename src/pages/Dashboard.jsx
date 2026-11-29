import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJobs, getApplications } from "../services/jobService";
import useSavedJobs from "../hooks/useSavedJobs";
import JobCard from "../components/JobCard";
import PageHeader from "../components/PageHeader";
import Spinner from "../components/Spinner";

export default function Dashboard() {
  const { saved } = useSavedJobs();
  const [tab, setTab] = useState("saved");
  const [allJobs, setAllJobs] = useState(null);
  const [applications, setApplications] = useState(null);

  useEffect(() => {
    getJobs().then(setAllJobs);
    getApplications().then(setApplications);
  }, []);

  const savedJobs = allJobs?.filter((j) => saved.includes(j.id)) ?? null;

  const tabClass = (name) =>
    `cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition ${
      tab === name ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"
    }`;

  return (
    <>
      <PageHeader eyebrow="Job seeker" title="My Jobs">
        Your saved listings and applications, stored in this browser.
      </PageHeader>

      <div className="container-page py-10">
        <div role="tablist" className="inline-flex gap-1 rounded-xl bg-slate-100 p-1">
          <button role="tab" aria-selected={tab === "saved"} className={tabClass("saved")} onClick={() => setTab("saved")}>
            Saved ({saved.length})
          </button>
          <button role="tab" aria-selected={tab === "applied"} className={tabClass("applied")} onClick={() => setTab("applied")}>
            Applications ({applications?.length ?? 0})
          </button>
        </div>

        <div className="mt-8">
          {tab === "saved" &&
            (savedJobs === null ? (
              <Spinner />
            ) : savedJobs.length === 0 ? (
              <Empty text="You haven't saved any jobs yet. Tap the bookmark icon on a job to save it." />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedJobs.map((job) => <JobCard key={job.id} job={job} />)}
              </div>
            ))}

          {tab === "applied" &&
            (applications === null ? (
              <Spinner />
            ) : applications.length === 0 ? (
              <Empty text="You haven't applied to any jobs yet." />
            ) : (
              <div className="card overflow-x-auto p-0">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-medium">Job</th>
                      <th className="px-5 py-3 font-medium">Company</th>
                      <th className="px-5 py-3 font-medium">Applied</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((a) => (
                      <tr key={a.id} className="border-b border-slate-100 last:border-0">
                        <td className="px-5 py-4 font-medium">
                          <Link to={`/jobs/${a.job.id}`} className="hover:text-brand-600">{a.job.title}</Link>
                        </td>
                        <td className="px-5 py-4 text-slate-600">{a.job.company.name}</td>
                        <td className="px-5 py-4 text-slate-600">{a.appliedAt}</td>
                        <td className="px-5 py-4"><span className="chip">{a.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

function Empty({ text }) {
  return (
    <div className="card py-14 text-center">
      <p className="text-slate-500">{text}</p>
      <Link to="/jobs" className="btn-primary mt-5">Browse jobs</Link>
    </div>
  );
}
