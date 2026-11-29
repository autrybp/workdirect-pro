export default function SaveButton({ saved, onToggle, className = "" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved jobs" : "Save job"}
      title={saved ? "Saved" : "Save job"}
      className={`grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg transition hover:bg-brand-50 ${
        saved ? "text-brand-500" : "text-slate-400"
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
