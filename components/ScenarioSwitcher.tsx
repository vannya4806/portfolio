"use client";

import { useState } from "react";

type Scenario = {
  label: string;
  note: string;
  metrics: readonly { value: string; label: string }[];
};

export function ScenarioSwitcher({ scenarios }: { scenarios: readonly Scenario[] }) {
  const [active, setActive] = useState(Math.min(1, scenarios.length - 1));
  const current = scenarios[active];

  return (
    <div className="panel">
      <div className="seg" role="group" aria-label="Choose a scenario">
        {scenarios.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="metrics" aria-live="polite">
        {current.metrics.map((m) => (
          <div key={m.label}>
            <p className="stat-value">{m.value}</p>
            <p className="stat-label">{m.label}</p>
          </div>
        ))}
      </div>
      {current.note && (
        <p className="mono faint" style={{ margin: "20px 0 0", fontSize: 12 }}>
          {current.note}
        </p>
      )}
    </div>
  );
}
