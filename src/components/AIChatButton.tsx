"use client";

import React, { useRef, useState } from "react";
import AIChatModal from "./AIChatModal";

export default function AIChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClose = () => {
    setIsOpen(false);
    requestAnimationFrame(() => buttonRef.current?.focus());
  };

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-50 inline-flex h-10 items-center gap-2 rounded-full border border-gray-300 bg-surface-elevated px-4 text-sm font-medium text-content shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors hover:border-gray-900 dark:border-gray-700 dark:hover:border-gray-300"
        aria-label="Ask the AI assistant about Luis"
      >
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
        Ask about Luis
      </button>

      {isOpen && <AIChatModal onClose={handleClose} />}
    </>
  );
}
