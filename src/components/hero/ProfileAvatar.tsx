import Image from "next/image";
import { profile } from "@/data/profile";

/** Shows the real photo when `profile.profileImage` is set, else a monogram. */
export function ProfileAvatar() {
  return (
    <div className="relative mx-auto aspect-square w-56 sm:w-72 lg:w-80">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-accent to-accent-2 opacity-25 blur-2xl"
      />
      <div className="theme-transition relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2rem] border border-border bg-surface shadow-card">
        {profile.profileImage ? (
          <Image
            src={profile.profileImage}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 20rem, 18rem"
            className="object-cover"
          />
        ) : (
          <div role="img" aria-label={`${profile.name} profile photo placeholder`} className="text-center">
            <span className="text-gradient text-8xl font-bold">
              {profile.name.charAt(0)}
            </span>
            <p className="mt-2 text-xs text-fg-muted">Photo coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
