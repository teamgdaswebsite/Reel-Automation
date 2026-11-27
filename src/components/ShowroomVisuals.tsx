"use client";

import React from "react";
import { CheckCircle2, Clock } from "lucide-react";

const STEP_META: Record<string, { label: string; badge: string }> = {
  "01": { label: "Deep Research", badge: "Day 1" },
  "02": { label: "5-Page Build", badge: "48 Hours" },
  "03": { label: "Pre-Post QA", badge: "Every Video" },
  "04": { label: "Post-Live Tracking", badge: "Daily" },
};

/**
 * Crisp deliverable checklist card for each Process step (01–04)
 */
export function ProcessVisual({
  number,
  deliverables,
}: {
  number: string;
  deliverables: string[];
}) {
  const meta = STEP_META[number] ?? { label: "Checklist", badge: "Included" };

  return (
    <div className="w-full bg-[#fafafa] border border-[#e6e6e6] rounded-2xl p-4 text-left space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono font-bold text-[#4686fe] uppercase tracking-wider">
          {meta.label}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#16a34a] bg-[#dcfce7] px-2 py-0.5 rounded-full whitespace-nowrap">
          <Clock className="w-2.5 h-2.5" />
          {meta.badge}
        </span>
      </div>

      <div className="space-y-1.5">
        {deliverables.map((item) => (
          <div
            key={item}
            className="bg-white border border-[#e6e6e6] rounded-xl px-3 py-2 text-[11px] font-medium text-black flex items-center gap-2"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#16a34a] flex-shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
