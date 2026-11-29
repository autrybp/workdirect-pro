import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-400">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            A direct job marketplace for the MENA region. Verified employers, real jobs, and contact in one click.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Job seekers</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/jobs">Browse jobs</Link></li>
            <li><Link className="hover:text-white" to="/dashboard">Saved jobs</Link></li>
            <li><Link className="hover:text-white" to="/features">How it works</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/post-job">Post a job</Link></li>
            <li><Link className="hover:text-white" to="/about">About us</Link></li>
            <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs">
          © {new Date().getFullYear()} WorkDirect · CSCI426 Advanced Web Programming project. Sample companies and jobs are fictional.
        </p>
      </div>
    </footer>
  );
}
