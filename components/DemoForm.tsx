"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { CHALLENGES, LINKS, PLATFORMS } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "company" | "website" | "role" | "channels" | "situation" | "message", string>>;
const CHANNELS = [...PLATFORMS, "Not running ads yet"];

/* Posts to /api/demo-requests. Works without JavaScript too (plain form POST + redirect back). */
export default function DemoForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sentTo, setSentTo] = useState("");

  /* No-JS fallback lands on /demo?sent=1 or ?error=1. */
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (q.get("sent") === "1") setState("done");
    if (q.get("error") === "1") setFormError("Please check your details and try again.");
  }, []);
  useEffect(() => { if (state === "done") doneRef.current?.focus(); }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = { ...Object.fromEntries(fd.entries()), channels: fd.getAll("channels") };
    /* Instant checks for required fields (the server validates everything again). */
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const local: Errors = {};
    if (v("name").length < 2) local.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) local.email = "Please enter a valid work email.";
    if (v("company").length < 2) local.company = "Please enter your company name.";
    if (Object.keys(local).length) {
      setErrors(local);
      setFormError("Please check the highlighted fields.");
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(local)[0]}"]`)?.focus();
      return;
    }
    setState("sending"); setErrors({}); setFormError("");
    try {
      const res = await fetch("/api/demo-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Errors };
      if (res.ok && data.ok) { setSentTo(String(fd.get("email") ?? "")); setState("done"); return; }
      setErrors(data.fields ?? {});
      setFormError(data.error ?? "Something went wrong. Please try again.");
      setState("idle");
      const first = data.fields && Object.keys(data.fields)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } catch {
      setFormError("Network error. Please check your connection and try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="demo-done card" ref={doneRef} tabIndex={-1} role="status">
        <svg className="done-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" fill="none" pathLength={1} />
          <path d="M15 27l7 7 15-16" fill="none" pathLength={1} />
        </svg>
        <h2>Thanks — your demo request is in.</h2>
        <p>{sentTo ? <>We&apos;ll reply to <b>{sentTo}</b> to arrange your 30-minute demo.</> : <>We&apos;ll be in touch to arrange your 30-minute demo.</>}</p>
        <div className="actions">
          <a className="btn btn-ghost" href="/#how">See how Zephra works <Icon name="arrow" /></a>
          <a className="btn btn-ghost" href={LINKS.signup}>Run a free assessment</a>
        </div>
      </div>
    );
  }

  const field = (name: keyof Errors) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-err` : undefined });
  const err = (name: keyof Errors) => errors[name] ? <span className="f-err" id={`${name}-err`}>{errors[name]}</span> : null;

  return (
    <form ref={formRef} className="demo-form card" action="/api/demo-requests" method="post" onSubmit={onSubmit} noValidate>
      <div className="f-row">
        <label className="f"><span>Full name</span><input name="name" autoComplete="name" required maxLength={80} {...field("name")} />{err("name")}</label>
        <label className="f"><span>Work email</span><input name="email" type="email" autoComplete="email" required maxLength={254} {...field("email")} />{err("email")}</label>
      </div>
      <div className="f-row">
        <label className="f"><span>Company</span><input name="company" autoComplete="organization" required maxLength={120} {...field("company")} />{err("company")}</label>
        <label className="f"><span>Website <em>optional</em></span><input name="website" inputMode="url" autoComplete="url" placeholder="example.com" maxLength={200} {...field("website")} />{err("website")}</label>
      </div>
      <label className="f"><span>Your role <em>optional</em></span><input name="role" autoComplete="organization-title" maxLength={80} {...field("role")} />{err("role")}</label>

      <fieldset className="f">
        <legend>Where do you advertise today? <em>optional</em></legend>
        <div className="chips">
          {CHANNELS.map((c) => (
            <label className="chip-check" key={c}><input type="checkbox" name="channels" value={c} /><span>{c}</span></label>
          ))}
        </div>
        {err("channels")}
      </fieldset>

      <fieldset className="f">
        <legend>Which sounds most like you? <em>optional</em></legend>
        <div className="radios">
          {CHALLENGES.map((c) => (
            <label className="radio-card" key={c.title}>
              <input type="radio" name="situation" value={c.title} />
              <span className="tile" aria-hidden="true"><Icon name={c.icon} /></span>
              <span>{c.title}</span>
            </label>
          ))}
        </div>
        {err("situation")}
      </fieldset>

      <label className="f"><span>Anything we should know? <em>optional</em></span><textarea name="message" rows={3} maxLength={1000} {...field("message")} />{err("message")}</label>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <label className="hp-field" aria-hidden="true">Company URL<input name="company_url" tabIndex={-1} autoComplete="off" /></label>

      {formError && <p className="f-alert" role="alert">{formError}</p>}
      <button className="btn btn-primary demo-submit" type="submit" disabled={state === "sending"}>
        {state === "sending" ? <><span className="spinner" aria-hidden="true" />Sending…</> : <>Book my demo <Icon name="arrow" /></>}
      </button>
      <p className="f-note"><Icon name="check" />30-minute demo · No ad-account access required to book</p>
    </form>
  );
}
