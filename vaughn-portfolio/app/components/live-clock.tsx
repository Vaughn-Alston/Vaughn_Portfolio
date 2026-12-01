
"use client";

import { useEffect, useState } from "react";

const clockFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export default function LiveClock({ initialTime }: { initialTime: number | null }) {
  const [timestamp, setTimestamp] = useState(initialTime);

  useEffect(() => {
    function tick() {
      const now = Date.now();
      setTimestamp(now);
      timer = window.setTimeout(tick, 1000 - (now % 1000));
    }

    let timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const [hour, minute, second, period] =
    timestamp === null ? [] : clockFormat.format(timestamp).split(/[:\s]+/);

  return (
    <section className="clock-card" aria-label="Vaughn's local time">
      <div className="clock-result">
        <div>
          <span className="clock-label">Los Angeles, California</span>
          <p className="clock-time" aria-live="off">
            <span>{hour ?? "--"}</span>
            <span className="clock-colon">:</span>
            <span>{minute ?? "--"}</span>
            <span className="clock-seconds">:{second ?? "--"}</span>
            <span className="clock-period">{period}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
