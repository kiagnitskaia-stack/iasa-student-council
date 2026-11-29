"use client";
// Показує сьогоднішню дату. Дату беремо вже в браузері, щоб вона була актуальна для відвідувача.

import { useEffect, useState } from "react";

export default function CurrentDate() {
  const [date, setDate] = useState("");

  useEffect(() => {
    setDate(new Date().toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" }));
  }, []);

  return <p className="footer-date">Сьогодні: {date}</p>;
}
