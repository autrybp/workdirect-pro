export default function VerifiedBadge() {
  return (
    <span title="Verified employer" className="inline-flex shrink-0 items-center text-mint">
      <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4z" clipRule="evenodd" />
      </svg>
      <span className="sr-only">Verified employer</span>
    </span>
  );
}
