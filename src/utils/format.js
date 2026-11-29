export function formatSalary(min, max) {
  const f = (n) => `$${Number(n).toLocaleString("en-US")}`;
  return `${f(min)} – ${f(max)} / month`;
}

export function timeAgo(dateString) {
  const days = Math.floor((Date.now() - new Date(dateString).getTime()) / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  return new Date(dateString).toLocaleDateString("en-GB");
}

export function whatsappLink(number, jobTitle) {
  const text = encodeURIComponent(`Hello, I found your "${jobTitle}" job on WorkDirect and I'm interested.`);
  return `https://wa.me/${number}?text=${text}`;
}

export function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
