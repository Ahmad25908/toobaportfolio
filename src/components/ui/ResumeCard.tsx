import { Download, FileText } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeCard() {
  const url = profile.contact.resumeUrl;
  return (
    <div className="theme-transition flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 shadow-card sm:flex-row sm:items-center">
      <span
        aria-hidden="true"
        className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent"
      >
        <FileText className="size-7" />
      </span>
      <div className="flex-1">
        <h3 className="text-lg font-semibold">Resume</h3>
        <p className="mt-1 text-fg-muted">
          {url
            ? "Download my latest resume (PDF)."
            : "My resume is being prepared and will be available here soon."}
        </p>
      </div>
      {url ? (
        <a
          href={url}
          download
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-on-accent shadow-card transition hover:opacity-90"
        >
          <Download aria-hidden="true" className="size-4" />
          Download resume
        </a>
      ) : (
        <span className="inline-flex min-h-11 items-center justify-center rounded-full border border-dashed border-border px-6 text-sm font-medium text-fg-muted">
          Coming soon
        </span>
      )}
    </div>
  );
}
