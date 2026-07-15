'use client';

import { useEffect, useState } from 'react';

export default function BootScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="boot-screen" aria-hidden="true">
      <div className="loader-text">INITIALIZING TRISH.EXE</div>
      <div className="bar">
        <div />
      </div>
    </div>
  );
}
