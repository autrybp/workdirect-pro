import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Field from "../components/FormField";

const EMPTY = { name: "", email: "", topic: "General question", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) found.message = "Message must be at least 10 characters.";
    setErrors(found);
    if (Object.keys(found).length) return;
    // Phase 2: POST /api/contact. For now the message is confirmed on screen only.
    setSent(true);
    setForm(EMPTY);
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd love to hear from you">
        Questions, feedback, or want your company verified? Send us a message.
      </PageHeader>

      <section className="container-page grid gap-8 py-16 lg:grid-cols-[1fr_360px]">
        {sent ? (
          <div className="card flex flex-col items-center justify-center gap-3 py-16 text-center" role="status">
            <p className="text-4xl" aria-hidden="true">✉️</p>
            <h2 className="text-xl font-semibold">Thanks, your message was sent.</h2>
            <p className="text-slate-500">We usually reply within one working day.</p>
            <button className="btn-outline mt-2" onClick={() => setSent(false)}>Send another message</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="card grid gap-5 sm:grid-cols-2">
            <Field id="c-name" label="Name" value={form.name} onChange={set("name")} error={errors.name} />
            <Field id="c-email" label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} />
            <Field id="c-topic" label="Topic" as="select" value={form.topic} onChange={set("topic")} className="sm:col-span-2">
              <option>General question</option>
              <option>Employer verification</option>
              <option>Report a fake listing</option>
              <option>Feedback</option>
            </Field>
            <Field id="c-message" label="Message" as="textarea" value={form.message} onChange={set("message")} error={errors.message} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <button className="btn-primary w-full sm:w-auto sm:px-10">Send message</button>
            </div>
          </form>
        )}

        <aside className="space-y-4">
          {[
            ["💬", "WhatsApp", "+961 70 000 000"],
            ["✉️", "Email", "hello@workdirect.example"],
            ["📍", "Office", "Beirut, Lebanon"],
            ["🕘", "Hours", "Mon – Fri, 9:00 – 17:00"],
          ].map(([icon, label, value]) => (
            <div key={label} className="card flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-xl" aria-hidden="true">{icon}</span>
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="font-medium">{value}</p>
              </div>
            </div>
          ))}
        </aside>
      </section>
    </>
  );
}
