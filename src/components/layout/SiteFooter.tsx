import Link from "next/link";
import { Container } from "./Container";
import { navItems } from "@/data/site";
import { profile } from "@/data/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-transition mt-12 border-t border-border bg-bg-elevated">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-bold">
            {profile.name}
            <span className="text-gradient">.dev</span>
          </p>
          <p className="mt-1 max-w-sm text-sm text-fg-muted">
            {profile.headline}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-fg-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-border">
        <Container className="py-4 text-xs text-fg-muted">
          © {year} {profile.name}. Built with Next.js.
        </Container>
      </div>
    </footer>
  );
}
