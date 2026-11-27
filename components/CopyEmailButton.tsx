"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const copy = site.copy.emailButton;

  const handleCopy = async () => {
    if (!email.trim()) {
      setMessage(copy.addEmailFirst);
      return;
    }
    try {
      await navigator.clipboard.writeText(email);
      setMessage(copy.copied);
    } catch {
      setMessage(copy.unavailable);
    }
  };

  return (
    <span className="copy-email-wrap">
      <button type="button" className="copy-email" onClick={handleCopy} disabled={!email.trim()} aria-label={email ? copy.copyEnabledAria : copy.copyDisabledAria}>
        {email ? copy.copy : copy.disabled}
      </button>
      <span className="copy-email-toast" role="status" aria-live="polite">{message}</span>
    </span>
  );
}
