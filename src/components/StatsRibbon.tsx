import React from "react";

const STATS = [
  {
    value: "22+ pathways",
    label: "Immigration, study, work, business and family",
  },
  {
    value: "RCIC-led",
    label: "Every file guided by a licensed consultant",
  },
  {
    value: "Asia-focused",
    label: "Built for applicants moving from Asia to Canada",
  },
  {
    value: "Free assessment",
    label: "Know your best route before you commit",
  },
];

export default function StatsRibbon() {
  return (
    <div className="suncore-w">
      <div className="suncore-stats">
        {STATS.map((stat, idx) => (
          <div key={idx} className="suncore-st suncore-rv">
            <b>{stat.value}</b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
