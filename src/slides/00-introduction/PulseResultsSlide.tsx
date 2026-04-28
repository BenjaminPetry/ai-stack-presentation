import { useEffect, useState, type CSSProperties } from "react";
import { Slide, useIsLive, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, BrandBox } from "@benjaminpetry/ai-slides-template-netlight";
import "./PulseResultsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-pulse-results",
  purpose: "Show aggregated pulse-check results in real time as participants submit their answers via the coding agent — gives the room a mirror and gives the presenter calibration data before diving into content.",
  background: "This slide is the payoff of the audience setup activity. It surfaces the data that participants just submitted and makes the room feel like a cohort rather than an audience. The live update cycle (every 4 seconds) means the numbers visibly change as latecomers submit — which reinforces the idea that the coding agent actually did something.\n\nThe `/pulse` prompt shown at the top doubles as a reminder for anyone who hasn't submitted yet. The dark dashboard aesthetic deliberately contrasts with the rest of the deck — it signals \"this is live data, not a slide.\"\n\nPolling only starts when this is the active slide (via `useIsLive()`), so there is no background network traffic while navigating through other slides.",
  notes: "*\"Let's see who's in the room.\"*\nDon't read the charts out loud — let people find themselves first. Give it 10–15 seconds of silence.\nThen anchor the room: acknowledge the dominant tool, the range of skill levels, and one emotion that stands out.\nIf emotions are split (excited + cautious) — that's a perfect opening: *\"This is exactly the tension we're here to talk about.\"*\nIf the participant count is low: keep the slide up a bit longer, say *\"a few more responses coming in.\"*\nUse the skill spread to calibrate your pacing for the next section — more novices means more context, more advanced means you can go faster and lean on examples.\nTransition: *\"Great. Now let's talk about why this matters for your work.\"* → move to the introduction section.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


// ── Types ──────────────────────────────────────────────────────────────────

type PulseEntry = {
  name?: string;
  category?: string;
  attitude?: string;
  emotion?: string;
  count: number;
};

type SkillLevels = {
  novice: number;
  developing: number;
  proficient: number;
  advanced: number;
};

type PulseData = {
  participant_count: number;
  updated_at: string;
  tools: PulseEntry[];
  use_cases: PulseEntry[];
  skill_levels: SkillLevels;
  attitudes: PulseEntry[];
  pain_points: PulseEntry[];
  emotions: PulseEntry[];
  valence: { positive: number; negative: number; mixed: number; neutral: number };
};

// ── Polling hook ───────────────────────────────────────────────────────────

const POLL_URL = "https://ai-empathy.bpetry.de/api/pulse/results";
const RESET_URL = "https://ai-empathy.bpetry.de/api/pulse/reset";
const POLL_INTERVAL_MS = 4000;
const SECRET_STORAGE_KEY = "pulse-reset-secret";

async function resetPulse() {
  let secret = localStorage.getItem(SECRET_STORAGE_KEY);
  if (!secret) {
    secret = window.prompt("Enter the reset secret:");
    if (!secret) return;
    localStorage.setItem(SECRET_STORAGE_KEY, secret);
  }
  if (!window.confirm("Delete all pulse data? This cannot be undone.")) return;
  try {
    const res = await fetch(`${RESET_URL}?secret=${encodeURIComponent(secret)}`, { method: "DELETE" });
    if (!res.ok) {
      const msg = await res.text();
      window.alert(`Reset failed: ${msg}`);
    }
  } catch (err) {
    window.alert(`Reset failed: ${String(err)}`);
  }
}

function usePulseData(enabled: boolean) {
  const [data, setData] = useState<PulseData | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    async function poll() {
      try {
        const res = await fetch(POLL_URL);
        if (res.ok && !cancelled) {
          setData((await res.json()) as PulseData);
        }
      } catch {
        // keep showing last known data on network errors
      }
    }

    void poll();
    const id = setInterval(() => void poll(), POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [enabled]);

  return data;
}

// ── Chart components ───────────────────────────────────────────────────────

function getLabel(entry: PulseEntry): string {
  return entry.name ?? entry.category ?? entry.attitude ?? entry.emotion ?? "";
}

function BarChart({
  title,
  entries,
  limit = 5
}: {
  title: string;
  entries: PulseEntry[];
  limit?: number;
}) {
  const items = entries.slice(0, limit);
  const max = items[0]?.count ?? 1;
  return (
    <div className="si-pulse-results__chart">
      <h3 className="si-pulse-results__chart-title">{title}</h3>
      <ul className="si-pulse-results__bars">
        {items.map((entry, i) => (
          <li key={i} className="si-pulse-results__bar-item">
            <span className="si-pulse-results__bar-label">{getLabel(entry)}</span>
            <div className="si-pulse-results__bar-track">
              <div
                className="si-pulse-results__bar-fill"
                style={{ width: `${String(Math.round((entry.count / max) * 100))}%` }}
              />
            </div>
            <span className="si-pulse-results__bar-count">{entry.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillBar({ levels }: { levels: SkillLevels }) {
  const total = levels.novice + levels.developing + levels.proficient + levels.advanced;
  if (total === 0) return null;
  const pct = (n: number) => `${String(Math.round((n / total) * 100))}%`;
  return (
    <div className="si-pulse-results__skill">
      <h3 className="si-pulse-results__chart-title">Skill levels</h3>
      <div className="si-pulse-results__skill-bar">
        {levels.novice > 0 && (
          <div
            className="si-pulse-results__skill-seg si-pulse-results__skill-seg--novice"
            style={{ width: pct(levels.novice) }}
          >
            <span>{levels.novice}</span>
          </div>
        )}
        {levels.developing > 0 && (
          <div
            className="si-pulse-results__skill-seg si-pulse-results__skill-seg--developing"
            style={{ width: pct(levels.developing) }}
          >
            <span>{levels.developing}</span>
          </div>
        )}
        {levels.proficient > 0 && (
          <div
            className="si-pulse-results__skill-seg si-pulse-results__skill-seg--proficient"
            style={{ width: pct(levels.proficient) }}
          >
            <span>{levels.proficient}</span>
          </div>
        )}
        {levels.advanced > 0 && (
          <div
            className="si-pulse-results__skill-seg si-pulse-results__skill-seg--advanced"
            style={{ width: pct(levels.advanced) }}
          >
            <span>{levels.advanced}</span>
          </div>
        )}
      </div>
      <div className="si-pulse-results__skill-legend">
        <span className="si-pulse-results__skill-dot si-pulse-results__skill-dot--novice" />
        Novice
        <span className="si-pulse-results__skill-dot si-pulse-results__skill-dot--developing" />
        Developing
        <span className="si-pulse-results__skill-dot si-pulse-results__skill-dot--proficient" />
        Proficient
        <span className="si-pulse-results__skill-dot si-pulse-results__skill-dot--advanced" />
        Advanced
      </div>
    </div>
  );
}

function UseCaseCloud({ entries }: { entries: PulseEntry[] }) {
  if (entries.length === 0) return null;
  const max = entries[0]?.count ?? 1;
  return (
    <div className="si-pulse-results__cloud">
      <h3 className="si-pulse-results__chart-title">Use cases</h3>
      <div className="si-pulse-results__cloud-tags">
        {entries.map((entry, i) => (
          <span
            key={i}
            className="si-pulse-results__cloud-tag"
            style={{ "--tag-ratio": String(entry.count / max) } as CSSProperties}
          >
            {getLabel(entry)}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Inner content — MUST be a component so hooks run inside SlideIsLiveProvider
//    (Slide returns null; its children are rendered by SlideFrame, which wraps
//    them in SlideIsLiveProvider. Hooks in the outer PulseResultsSlide would
//    be outside the provider and always receive false.) ─────────────────────

function PulseContent() {
  const isLive = useIsLive();
  const data = usePulseData(isLive);

  return (
    <div className="si-pulse-results">
      {data == null || data.participant_count === 0 ? (
        <p className="si-pulse-results__waiting">
          {data == null ? "Waiting for responses…" : "Waiting for participants…"}
        </p>
      ) : (
        <div className="si-pulse-results__results">
          <div className="si-pulse-results__top-row">
            <div className="si-pulse-results__counter">
              <span className="si-pulse-results__count-number">{data.participant_count}</span>
              <span className="si-pulse-results__count-label">participants</span>
            </div>
            <BarChart title="Tools" entries={data.tools} limit={5} />
            <BarChart title="How you feel" entries={data.emotions} limit={5} />
          </div>
          <SkillBar levels={data.skill_levels} />
          <UseCaseCloud entries={data.use_cases} />
        </div>
      )}
    </div>
  );
}

// ── Slide ──────────────────────────────────────────────────────────────────

export function PulseResultsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ContentLayout
        heading="Who's in the room?"
        headingAction={
          <BrandBox color="orange" shade="light" border className="si-pulse-results__prompt" onClick={() => void resetPulse()}>
            <p className="si-pulse-results__prompt-text">
              Type <strong className="si-pulse-results__command">/pulse</strong> in your coding agent to participate
            </p>
          </BrandBox>
        }
      >
        <PulseContent />
      </ContentLayout>
    </Slide>
  );
}
