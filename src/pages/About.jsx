import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const PROBLEMS = [
  ["Scattered listings", "Jobs are spread across social media posts, group chats and word of mouth."],
  ["Fake or expired posts", "With no verification, seekers waste time on jobs that no longer exist."],
  ["Slow communication", "Long application forms and email chains delay hiring for both sides."],
  ["Hidden talent", "Employers have no simple way to browse skilled, available candidates."],
];

const VALUES = [
  ["Direct", "No agencies or middlemen between job seekers and employers."],
  ["Trusted", "Employers are verified and listings are moderated."],
  ["Fast", "Post a job in minutes. Apply in one click."],
  ["Local", "Built around MENA cities, salaries and WhatsApp-first communication."],
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About WorkDirect" title="Hiring in the MENA region, made direct">
        WorkDirect connects job seekers and employers in one trusted place.
      </PageHeader>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">The problem</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Finding a job here is slow, scattered and hard to trust.</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Across the region, many jobs are only shared in WhatsApp groups and social media posts. Seekers can't tell which
            ones are real or still open, and employers struggle to reach the right people quickly.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map(([title, text], i) => (
            <li key={title} className="card">
              <span className="grid size-9 place-items-center rounded-full bg-coral/15 font-bold text-coral">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-50/60">
        <div className="container-page py-16">
          <p className="eyebrow">What we stand for</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Our goals</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([title, text], i) => (
              <div key={title} className="card">
                <span className="grid size-11 place-items-center rounded-full bg-brand-500 font-bold text-white">0{i + 1}</span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="card mx-auto flex max-w-2xl flex-col items-center gap-3 p-8 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-brand-500 text-2xl font-bold text-white">YY</span>
          <h2 className="text-xl font-bold">Yousuf Younes</h2>
          <p className="font-medium text-brand-600">Full-Stack Developer · Design, Front End, Back End and Database</p>
          <p className="text-sm text-slate-500">CSCI426 Advanced Web Programming · Fall 2026</p>
          <Link to="/contact" className="btn-outline mt-3">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
