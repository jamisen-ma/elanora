"use client";

import { useEffect, useState } from "react";

// "Order today, estimated to ship Dec 28 – Feb 8": the production time turned into dates.
// Ship dates only (transit time isn't stated anywhere). Worked out in the browser, so a
// prerendered page never shows the build day's dates.

const day = (weeks: number) => {
  const d = new Date();
  d.setDate(d.getDate() + weeks * 7);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export default function ShipEstimate({ weeks: [from, to] }: { weeks: readonly [number, number] }) {
  const [range, setRange] = useState("");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- today's date is only known on the client
  useEffect(() => setRange(`${day(from)} – ${day(to)}`), [from, to]);

  return (
    <p className="mt-2 text-[14px] leading-[1.6] text-[#1d1d1f]/70">
      {range && (
        <>
          Order today, estimated to ship <span className="font-medium text-[#1d1d1f]">{range}</span>.{" "}
        </>
      )}
      Made to order in {from}–{to} weeks.
    </p>
  );
}
