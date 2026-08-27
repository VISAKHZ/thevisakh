"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";

const inputClasses =
  "focus-ring w-full bg-surface border border-border px-4 py-3 text-sm text-ink placeholder:text-ink-faint outline-none focus:border-signal transition-colors";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max max-w-xl">
        <SectionHeader eyebrow="Contact" title="Start a Conversation" />

        {submitted ? (
          <div className="mt-10 border border-signal/50 bg-signal/5 p-6 text-sm text-ink-muted">
            This form is UI-only in Phase 1 — no message has actually been sent, since
            no email backend is connected yet. Connect a service such as Resend or
            Formspree to enable real delivery.
          </div>
        ) : (
          <form
            className="mt-10 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-mono text-ink-faint">
                  Name
                </label>
                <input id="name" name="name" required className={inputClasses} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-mono text-ink-faint">
                  Email
                </label>
                <input id="email" name="email" type="email" required className={inputClasses} />
              </div>
            </div>

            <div>
              <label htmlFor="company" className="mb-2 block text-xs font-mono text-ink-faint">
                Company
              </label>
              <input id="company" name="company" className={inputClasses} />
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-xs font-mono text-ink-faint">
                Subject
              </label>
              <input id="subject" name="subject" required className={inputClasses} />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-xs font-mono text-ink-faint">
                Message
              </label>
              <textarea id="message" name="message" required rows={6} className={inputClasses} />
            </div>

            <Button type="submit" variant="primary" className="w-full sm:w-auto">
              Send Message
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
