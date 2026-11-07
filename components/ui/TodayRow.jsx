"use client";

import { useEffect, useState } from "react";

/**
 * One row of the opening-hours table, highlighted when it is today.
 * "Today" is resolved in an effect so the server and client markup match.
 */
export default function TodayRow({ day, children }) {
  const [todayIndex, setTodayIndex] = useState(null);

  useEffect(() => setTodayIndex(new Date().getDay()), []);

  const isToday = todayIndex === day;

  return (
    <li
      className={`flex justify-between gap-4 py-3 px-3 -mx-3 rounded-lg text-sm transition-colors ${
        isToday ? "bg-brand-100 text-espresso-900" : "text-espresso-900"
      }`}
      aria-current={isToday ? "date" : undefined}
    >
      {children}
    </li>
  );
}
