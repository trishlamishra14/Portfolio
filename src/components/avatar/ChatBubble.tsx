'use client';

import { useEffect, useRef, useState } from 'react';

const MESSAGES = [
  "Hey 👋 I'm Trish. Welcome — recruiter-friendly tour ahead.",
  "Scroll — I'll walk you through the production AI work ✨",
  'LLM agents, RAG, document AI — three domains 🧠',
  'Two systems live in a US healthcare environment 🏥',
  "Open to AI / GenAI Engineer roles. Let's talk 🚀",
];

export default function ChatBubble() {
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const el = ref.current;
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateX(-30%) translateY(-6px) scale(0.95)';
      setTimeout(() => {
        setIdx((i) => (i + 1) % MESSAGES.length);
        if (el) {
          el.style.opacity = '1';
          el.style.transform = 'translateX(-30%) translateY(0) scale(1)';
        }
      }, 350);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={ref} className="chat-bubble" role="status" aria-live="polite">
      {MESSAGES[idx]}
    </div>
  );
}
