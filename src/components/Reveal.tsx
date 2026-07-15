'use client';

import { useEffect, useRef } from 'react';

export default function Reveal({
  children,
  as = 'div',
  className = '',
  id,
}: {
  children: React.ReactNode;
  as?: 'div' | 'section';
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement | HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as 'section';
  return (
    <Tag
      ref={ref as any}
      id={id}
      className={`reveal ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
