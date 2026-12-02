import {
  fallbackAnswer,
  fallbackFollowUps,
  knowledgeBase,
} from "@/data/chatbot";

export interface ChatReply {
  text: string;
  followUps: string[];
  matched: boolean;
}

/**
 * Provider interface: swap `localProvider` for an API-backed one later
 * without touching the UI.
 */
export interface ChatProvider {
  ask(question: string): Promise<ChatReply>;
}

const STOP = new Set([
  "a", "an", "the", "is", "are", "was", "does", "do", "did", "she", "her", "hers",
  "he", "his", "what", "whats", "can", "i", "of", "to", "in", "and", "or", "any",
  "have", "has", "how", "which", "about", "me", "you", "your", "please", "tell",
  "there", "it", "this", "that", "on", "for", "with", "be", "so", "at", "my",
]);

const normalize = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9+#.\-\s]/g, " ").replace(/\s+/g, " ").trim();

function tokens(text: string): string[] {
  return normalize(text)
    .split(" ")
    .map((t) => t.replace(/^[.\-]+|[.\-]+$/g, ""))
    .filter((t) => t && !STOP.has(t));
}

/** Edit distance counting a swap of two adjacent letters as one typo. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array<number>(b.length).fill(0),
  ]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** Allowed typos grow with word length; short words must match exactly. */
const allowedTypos = (len: number) => (len >= 8 ? 2 : len >= 5 ? 1 : 0);

const MIN_SCORE = 2;
const WEAK = new Set(["greeting", "thanks", "bye"]);

export function findReply(question: string): ChatReply {
  const q = tokens(question);
  const full = ` ${normalize(question)} `;
  if (q.length === 0) {
    return { text: fallbackAnswer, followUps: fallbackFollowUps, matched: false };
  }

  let best: { score: number; entry: (typeof knowledgeBase)[number] | null } = {
    score: 0,
    entry: null,
  };

  for (const entry of knowledgeBase) {
    let score = 0;
    for (const key of entry.keywords) {
      if (key.includes(" ")) {
        if (full.includes(` ${key} `) || full.includes(` ${key}`)) score += 3;
        continue;
      }
      for (const t of q) {
        if (t === key) {
          score += 2;
        } else if (t[0] === key[0]) {
          // typo tolerance (first letter must match to avoid false positives)
          const tol = Math.min(allowedTypos(t.length), allowedTypos(key.length));
          if (tol > 0 && distance(t, key, tol) <= tol) score += 2;
        }
      }
    }
    // Small-talk entries shouldn't beat a real topic in a longer question.
    if (WEAK.has(entry.id) && q.length > 1) score -= 1;
    if (score > best.score) best = { score, entry };
  }

  if (!best.entry || best.score < MIN_SCORE) {
    return { text: fallbackAnswer, followUps: fallbackFollowUps, matched: false };
  }
  return {
    text: best.entry.answer,
    followUps: best.entry.followUps ?? fallbackFollowUps,
    matched: true,
  };
}

export const localProvider: ChatProvider = {
  async ask(question) {
    // small delay so the typing indicator is visible
    await new Promise((r) => setTimeout(r, 600));
    return findReply(question);
  },
};
