"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { practiceAreas } from "@/data/practice-areas";
import { disclaimers } from "@/data/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "area" | "message" | "consent", string>>;

const field =
  "w-full rounded-none border-0 border-b border-charcoal/50 bg-transparent pb-3.5 pt-3 text-[17px] text-charcoal outline-none transition-colors placeholder:text-ink/60 focus:border-b-2 focus:border-charcoal";
const label = "mb-2.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-deep";

export function ContactForm({ topic }: { topic?: string }) {
  const preselected = topic ? (practiceAreas.find((a) => a.title.toLowerCase().includes(topic.toLowerCase()))?.title ?? "") : "";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "Please enter a valid email address.";
    if (!data.area) next.area = "Please select a practice area.";
    if (!data.message?.trim()) next.message = "Please tell us briefly how we can help.";
    if (!data.consent) next.consent = "Please acknowledge the notice to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="dark-surface bg-charcoal p-8 text-ivory md:p-14">
        <p className="text-xs font-bold uppercase tracking-eyebrow text-champagne">Inquiry received</p>
        <h2 className="mt-4 text-display-lg font-medium">Thank you. <em className="italic text-champagne">We will be in touch.</em></h2>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/80">
          Your inquiry has been sent. Receipt of it does not create an attorney-client relationship. We respond during business hours, Monday to Friday.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {/* Honeypot: hidden from people, filled by bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px]" />

      <div>
        <label htmlFor="name" className={label}>Full name</label>
        <input id="name" name="name" type="text" autoComplete="name" className={field} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
        {errors.name && <p id="name-err" className="mt-2 text-sm text-red-800">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className={label}>Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
        {errors.email && <p id="email-err" className="mt-2 text-sm text-red-800">{errors.email}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="area" className={label}>Practice area</label>
        <select id="area" name="area" defaultValue={preselected} className={field} aria-invalid={!!errors.area}>
          <option value="" disabled>Select a practice area</option>
          {practiceAreas.map((a) => <option key={a.slug} value={a.title}>{a.title}</option>)}
          <option value="Other / not sure">Other / not sure</option>
        </select>
        {errors.area && <p className="mt-2 text-sm text-red-800">{errors.area}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>How can we help?</label>
        <textarea id="message" name="message" rows={4} className={cn(field, "resize-y")} placeholder="A brief, general description of your matter" aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-2 text-sm text-red-800">{errors.message}</p>}
      </div>

      <div className="border border-charcoal/25 bg-soft p-6 text-[13px] leading-[1.7] sm:col-span-2">
        <p><strong>Privacy notice.</strong> {disclaimers.form} Information you submit will be used to respond to your inquiry. See the Privacy Policy. [Final notice subject to attorney review.]</p>
        <label className="mt-4 flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" value="yes" className="mt-1 h-5 w-5 accent-charcoal" aria-invalid={!!errors.consent} />
          <span>I understand that submitting this form does not create an attorney-client relationship and that I should not include confidential information.</span>
        </label>
        {errors.consent && <p className="mt-2 text-sm text-red-800">{errors.consent}</p>}
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit" disabled={status === "submitting"}
          className="inline-flex min-h-[56px] items-center gap-3 border border-charcoal bg-charcoal px-8 text-xs font-bold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send inquiry"} <ArrowRight size={16} aria-hidden />
        </button>
        {status === "error" && <p role="alert" className="mt-4 text-sm text-red-800">Something went wrong. Please try again, or email the firm directly.</p>}
      </div>
    </form>
  );
}
