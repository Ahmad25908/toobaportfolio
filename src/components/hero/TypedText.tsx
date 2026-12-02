"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Types and erases each phrase in turn. Screen readers get the full list once;
 * reduced-motion users get a static first phrase.
 */
export function TypedText({ phrases }: { phrases: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const phrase = phrases[index];
    let delay = deleting ? 35 : 70;
    if (!deleting && count === phrase.length) delay = 1400;
    if (deleting && count === 0) delay = 350;

    const t = setTimeout(() => {
      if (!deleting && count === phrase.length) setDeleting(true);
      else if (deleting && count === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setCount((c) => c + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [count, deleting, index, phrases, reduce]);

  const text = reduce ? phrases[0] : phrases[index].slice(0, count);

  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="text-gradient">
        {text}
        {!reduce && (
          <span className="ml-0.5 inline-block w-px animate-pulse bg-accent align-middle text-transparent">
            |
          </span>
        )}
      </span>
    </>
  );
}
