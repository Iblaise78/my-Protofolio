"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { contactSchema, fieldErrors, type ContactField } from "@/lib/validation";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string; mailto?: boolean };

const fields: { name: ContactField; label: string; type?: string; autoComplete?: string; textarea?: boolean }[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message", textarea: true },
];

export function ContactForm({ email }: { email: string }) {
  const uid = useId();
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [values, setValues] = useState<Record<ContactField, string>>({ name: "", email: "", subject: "", message: "" });

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(values.subject || "Portfolio enquiry")}&body=${encodeURIComponent(values.message)}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...values, company: (new FormData(form).get("company") as string) ?? "" };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const first = fields.find((f) => errs[f.name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as { message?: string; errors?: Partial<Record<ContactField, string>>; fallback?: "mailto" };
      if (res.ok) {
        setStatus({ kind: "success" });
        setValues({ name: "", email: "", subject: "", message: "" });
        return;
      }
      if (body.errors) setErrors(body.errors);
      setStatus({ kind: "error", message: body.message ?? "Something went wrong. Please try again.", mailto: body.fallback === "mailto" || res.status >= 500 });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection, or email me directly.", mailto: true });
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="card p-6 sm:p-8" aria-describedby={`${uid}-status`}>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            value: values[f.name],
            onChange: (ev: { target: { value: string } }) => {
              setValues((v) => ({ ...v, [f.name]: ev.target.value }));
              if (err) setErrors((x) => ({ ...x, [f.name]: undefined }));
            },
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-error` : undefined,
            required: true,
            className: cn(
              "w-full rounded-lg border bg-surface-2 px-4 text-fg placeholder:text-subtle transition-colors duration-(--duration-fast) outline-none focus:border-primary focus:ring-2 focus:ring-primary-soft",
              err ? "border-red-500/70" : "border-line",
            ),
          };
          return (
            <div key={f.name} className={cn((f.textarea || f.name === "subject") && "sm:col-span-2")}>
              <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
                {f.label}
              </label>
              {f.textarea ? (
                <textarea {...common} rows={6} className={cn(common.className, "resize-y py-3")} />
              ) : (
                <input {...common} type={f.type ?? "text"} autoComplete={f.autoComplete} className={cn(common.className, "h-12")} />
              )}
              {err && (
                <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400">
                  <CircleAlert aria-hidden="true" className="size-3.5" /> {err}
                </p>
              )}
            </div>
          );
        })}
        {/* Honeypot: hidden from people, tempting for bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-company`}>Company</label>
          <input id={`${uid}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div id={`${uid}-status`} role="status" aria-live="polite" className="min-h-6 flex-1 text-sm">
          {status.kind === "success" && (
            <p className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <CircleCheck aria-hidden="true" className="size-4" /> Thanks, your message was sent. I&apos;ll get back to you soon.
            </p>
          )}
          {status.kind === "error" && (
            <p className="text-red-600 dark:text-red-400">
              {status.message}
              {status.mailto && (
                <>
                  {" "}
                  <a href={mailtoHref} className="font-medium text-primary underline underline-offset-2">
                    Email me directly
                  </a>
                  .
                </>
              )}
            </p>
          )}
        </div>
        <button type="submit" disabled={status.kind === "sending"} className={buttonClass("primary", "lg")}>
          {status.kind === "sending" ? (
            <>
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="size-4" /> Send message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
