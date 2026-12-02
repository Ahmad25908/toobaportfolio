import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Renders a real link when `href` is set, otherwise a clearly-labelled
 * placeholder (never a dead link).
 */
export function ContactLink({
  icon,
  label,
  href,
  display,
  placeholder,
  external = true,
}: {
  icon: ReactNode;
  label: string;
  href: string | null;
  display?: string;
  placeholder: string;
  external?: boolean;
}) {
  const body = (
    <>
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block truncate text-sm text-fg-muted">
          {href ? (display ?? href) : placeholder}
        </span>
      </span>
    </>
  );

  const cls =
    "theme-transition flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-card";

  if (!href) {
    return (
      <div className={`${cls} border-dashed opacity-80`} aria-label={`${label}: not added yet`}>
        {body}
      </div>
    );
  }
  return (
    <a
      href={href}
      className={`${cls} group hover:border-accent`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {body}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
