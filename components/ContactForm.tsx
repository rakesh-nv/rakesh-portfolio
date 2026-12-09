"use client";

import { FormEvent, useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { social, isSet } from "../data/social";

type FormState = "idle" | "sent" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

function validate(data: FormData): string | null {
  if (!data.name.trim()) return "Please enter your name.";
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Please enter a valid email address.";
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    return "Message should be at least 10 characters.";
  }
  return null;
}

/**
 * Validates the message, then opens the visitor's email app with it pre-filled.
 * No backend is needed; swap the mailto for an API call if one is added later.
 */
export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const canEmail = isSet(social.email);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: FormData = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const err = validate(data);
    if (err) {
      setErrorMsg(err);
      setState("error");
      return;
    }

    if (!canEmail) {
      setErrorMsg("Email isn't configured yet. Please reach out through one of the links.");
      setState("error");
      return;
    }

    const subject = `Portfolio enquiry from ${data.name.trim()}`;
    const body = `${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
    window.location.href = `mailto:${social.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div className="contact-form contact-form--done" role="status">
        <CheckCircle size={40} strokeWidth={1.6} className="accent" />
        <h3>Your email app should now be open.</h3>
        <p>
          Just press send. If nothing opened, write to{" "}
          <a href={`mailto:${social.email}`}>{social.email}</a> directly.
        </p>
        <button className="btn btn--ghost" type="button" onClick={() => setState("idle")}>
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <label>
        Name
        <input name="name" required placeholder="Your name" autoComplete="name" />
      </label>

      <label>
        Email
        <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
      </label>

      <label>
        Message
        <textarea name="message" required rows={5} placeholder="Tell me about your project or idea…" />
      </label>

      {state === "error" && (
        <p className="form-note error" role="alert">
          <AlertCircle size={15} aria-hidden="true" />
          {errorMsg}
        </p>
      )}

      <button className="btn btn--accent" type="submit">
        Send message <Send size={16} />
      </button>
    </form>
  );
}
