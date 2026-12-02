"use client";

import dynamic from "next/dynamic";

// Lazy-loaded so the chatbot adds nothing to the initial page load.
const ChatWidget = dynamic(
  () => import("./ChatWidget").then((m) => m.ChatWidget),
  { ssr: false },
);

export function ChatLoader() {
  return <ChatWidget />;
}
