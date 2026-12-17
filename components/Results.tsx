"use client";

import { useState } from "react";

type Result = {
  label: string;
  note: string;
  metrics: readonly { value: string; label: string }[];
};

export function Results({ results }: { results: readonly Result[] }) {
  const [active, setActive] = useState(Math.min(1, results.length - 1));
  const current = results[active];

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Results</h2>
        {results.length > 1 && (
          <div className="filters" role="group" aria-label="Choose a scenario">
            {results.map((r, i) => (
              <button key={r.label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="metrics" aria-live="polite">
        {current.metrics.map((m) => (
          <div key={m.label}>
            <p className="val">{m.value}</p>
            <p className="lab">{m.label}</p>
          </div>
        ))}
      </div>
      {current.note && <p className="note">{current.note}</p>}
    </div>
  );
}
