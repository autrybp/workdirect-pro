import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import useSavedJobs from "../hooks/useSavedJobs";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/jobs", label: "Find Jobs" },
  { to: "/features", label: "Features" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:text-ink"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { saved } = useSavedJobs();
  const { pathname } = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/dashboard" className={linkClass}>
            My Jobs
            {saved.length > 0 && (
              <span className="ml-1.5 rounded-full bg-brand-500 px-1.5 py-0.5 text-[11px] text-white">{saved.length}</span>
            )}
          </NavLink>
          <Link to="/post-job" className="btn-primary">Post a Job</Link>
        </div>

        <button
          className="grid size-10 place-items-center rounded-lg text-ink hover:bg-slate-100 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/dashboard" className={linkClass}>
              My Jobs {saved.length > 0 && `(${saved.length})`}
            </NavLink>
            <Link to="/post-job" className="btn-primary mt-2">Post a Job</Link>
          </div>
        </div>
      )}
    </header>
  );
}
