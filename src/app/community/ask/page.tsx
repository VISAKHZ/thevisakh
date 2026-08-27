"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";

const inputClasses =
  "focus-ring w-full bg-surface border border-border px-4 py-3 text-sm text-ink placeholder:text-ink-faint outline-none focus:border-signal transition-colors";

export default function AskQuestionPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max max-w-2xl">
        <SectionHeader eyebrow="Controls Community" title="Ask a Controls Question" />

        <div className="mt-6 border-l-2 border-amber/70 pl-4 text-sm text-ink-muted">
          Please do not upload confidential client, project or personally identifiable
          information.
        </div>

        {submitted ? (
          <div className="mt-10 border border-signal/50 bg-signal/5 p-6 text-sm text-ink-muted">
            This is a demo form for Phase 1 — no data has been submitted or stored.
            In Phase 2, this will post a real question to the Controls Community.
          </div>
        ) : (
          <form
            className="mt-10 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label htmlFor="title" className="mb-2 block text-xs font-mono text-ink-faint">
                Title
              </label>
              <input id="title" name="title" required className={inputClasses} placeholder="e.g. BACnet MS/TP devices randomly going offline" />
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-xs font-mono text-ink-faint">
                Detailed description
              </label>
              <textarea id="description" name="description" required rows={6} className={inputClasses} placeholder="Describe the symptom, what you've already checked, and what you're trying to rule out." />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="category" className="mb-2 block text-xs font-mono text-ink-faint">
                  Category
                </label>
                <select id="category" name="category" className={inputClasses}>
                  <option>BMS / BAS</option>
                  <option>HVAC Controls</option>
                  <option>Energy Performance</option>
                  <option>Smart Buildings</option>
                  <option>System Integration</option>
                  <option>Commissioning</option>
                </select>
              </div>
              <div>
                <label htmlFor="protocol" className="mb-2 block text-xs font-mono text-ink-faint">
                  Protocol
                </label>
                <select id="protocol" name="protocol" className={inputClasses}>
                  <option>BACnet MS/TP</option>
                  <option>BACnet/IP</option>
                  <option>Modbus RTU</option>
                  <option>Modbus TCP</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="manufacturer" className="mb-2 block text-xs font-mono text-ink-faint">
                  Manufacturer
                </label>
                <input id="manufacturer" name="manufacturer" className={inputClasses} placeholder="e.g. Trane, Siemens, Honeywell" />
              </div>
              <div>
                <label htmlFor="controller" className="mb-2 block text-xs font-mono text-ink-faint">
                  Controller
                </label>
                <input id="controller" name="controller" className={inputClasses} placeholder="e.g. UC600, Symbio 500" />
              </div>
            </div>

            <div>
              <label htmlFor="tags" className="mb-2 block text-xs font-mono text-ink-faint">
                Tags
              </label>
              <input id="tags" name="tags" className={inputClasses} placeholder="Comma-separated, e.g. BACnet, Troubleshooting" />
            </div>

            <div>
              <label htmlFor="attachments" className="mb-2 block text-xs font-mono text-ink-faint">
                Attachments
              </label>
              <input id="attachments" name="attachments" type="file" className={`${inputClasses} py-2.5`} disabled />
              <p className="mt-2 text-xs text-ink-faint">File attachments are enabled in a future phase.</p>
            </div>

            <Button type="submit" variant="primary" className="w-full sm:w-auto">
              Post Question
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
