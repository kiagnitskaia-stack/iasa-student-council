"use client";
// Акордеон «Показати більше»: ховає блок, доки людина не натисне кнопку.

import { useState } from "react";

export default function ShowMore({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button type="button" className="button button-outline" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        {isOpen ? "Сховати" : "Показати більше"}
      </button>
      {isOpen && <div className="show-more-content">{children}</div>}
    </div>
  );
}
