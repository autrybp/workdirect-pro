import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../services/jobService";
import { CATEGORIES, CITIES, JOB_TYPES } from "../data/jobs";
import PageHeader from "../components/PageHeader";
import Field from "../components/FormField";

const EMPTY = {
  title: "", companyName: "", city: "", category: "", type: "Full-time",
  salaryMin: "", salaryMax: "", description: "", requirements: "", skills: "",
  whatsapp: "", email: "",
};

function validate(f) {
  const e = {};
  if (f.title.trim().length < 3) e.title = "Job title must be at least 3 characters.";
  if (!f.companyName.trim()) e.companyName = "Company name is required.";
  if (!f.city) e.city = "Choose a city.";
  if (!f.category) e.category = "Choose a category.";
  if (!(Number(f.salaryMin) > 0)) e.salaryMin = "Enter a minimum salary.";
  if (!(Number(f.salaryMax) >= Number(f.salaryMin))) e.salaryMax = "Maximum must be at least the minimum.";
  if (f.description.trim().length < 30) e.description = "Describe the role in at least 30 characters.";
  if (!/^\+?[\d\s-]{8,}$/.test(f.whatsapp)) e.whatsapp = "Enter a WhatsApp number with country code.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email.";
  return e;
}

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setSubmitting(true);
    const job = await createJob(form);
    navigate(`/jobs/${job.id}`);
  }

  return (
    <>
      <PageHeader eyebrow="For employers" title="Post a job">
        Fill in the details below and your listing goes live right away. Verified employers get a badge after review.
      </PageHeader>

      <div className="container-page py-10">
        <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-3xl space-y-8">
          <fieldset className="card grid gap-5 sm:grid-cols-2">
            <legend className="mb-2 px-1 text-lg font-semibold">Job basics</legend>
            <Field id="title" label="Job title" value={form.title} onChange={set("title")} error={errors.title} placeholder="e.g. Junior React Developer" className="sm:col-span-2" />
            <Field id="companyName" label="Company name" value={form.companyName} onChange={set("companyName")} error={errors.companyName} />
            <Field id="city" label="City" as="select" value={form.city} onChange={set("city")} error={errors.city}>
              <option value="">Select a city</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </Field>
            <Field id="category" label="Category" as="select" value={form.category} onChange={set("category")} error={errors.category}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Field>
            <Field id="type" label="Job type" as="select" value={form.type} onChange={set("type")}>
              {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
            </Field>
            <Field id="salaryMin" label="Minimum salary (USD / month)" type="number" min="0" value={form.salaryMin} onChange={set("salaryMin")} error={errors.salaryMin} />
            <Field id="salaryMax" label="Maximum salary (USD / month)" type="number" min="0" value={form.salaryMax} onChange={set("salaryMax")} error={errors.salaryMax} />
          </fieldset>

          <fieldset className="card grid gap-5">
            <legend className="mb-2 px-1 text-lg font-semibold">Details</legend>
            <Field id="description" label="Description" as="textarea" value={form.description} onChange={set("description")} error={errors.description} placeholder="What will this person do day to day?" />
            <Field id="requirements" label="Requirements (one per line)" as="textarea" value={form.requirements} onChange={set("requirements")} placeholder={"2+ years experience\nGood English"} />
            <Field id="skills" label="Skills (comma separated)" value={form.skills} onChange={set("skills")} placeholder="React, JavaScript, Git" />
          </fieldset>

          <fieldset className="card grid gap-5 sm:grid-cols-2">
            <legend className="mb-2 px-1 text-lg font-semibold">How candidates reach you</legend>
            <Field id="whatsapp" label="WhatsApp number" type="tel" value={form.whatsapp} onChange={set("whatsapp")} error={errors.whatsapp} placeholder="+961 70 000 000" />
            <Field id="email" label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="jobs@company.com" />
          </fieldset>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" className="btn-outline" onClick={() => { setForm(EMPTY); setErrors({}); }}>Reset</button>
            <button className="btn-primary px-8" disabled={submitting}>{submitting ? "Publishing…" : "Publish job"}</button>
          </div>
        </form>
      </div>
    </>
  );
}
