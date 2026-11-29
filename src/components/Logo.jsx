import { Link } from "react-router-dom";

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="WorkDirect home">
      <span className="grid size-9 place-items-center rounded-full bg-brand-500 text-lg font-bold text-white">W</span>
      <span className={`text-lg font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>WorkDirect</span>
    </Link>
  );
}
