"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { defaultStage, findCourses, stages } from "@/lib/courseFinder";
import { Icon } from "./Icon";

/** Homepage hero widget: pick what you have completed, see courses you can typically apply for. */
export function CourseFinder() {
  const id = useId();
  const [stage, setStage] = useState(defaultStage);
  const { total, fields, picks } = findCourses(stage);

  return (
    <section className="hp-finder" aria-labelledby={`${id}-title`}>
      <p className="hp-finder-tag"><Icon name="graduation" size={16} />For students and parents</p>
      <h2 id={`${id}-title`}>Which courses can you apply for?</h2>

      <div className="hp-stages" role="group" aria-label="What have you completed?">
        {stages.map((s) => (
          <button key={s.id} type="button" className="hp-stage" aria-pressed={s.id === stage} onClick={() => setStage(s.id)}>
            {s.label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        <p className="hp-finder-count">
          <strong>{total} {total === 1 ? "course" : "courses"}</strong> in {fields} {fields === 1 ? "field" : "fields"}. A few of them:
        </p>
        <ul className="hp-finder-list">
          {picks.map((c) => (
            <li key={`${c.group}-${c.name}`}>
              <Link href={`/courses#${c.group}`}>
                <span className="hp-lvl" data-level={c.level}>{c.level}</span>
                <span className="hp-finder-name">
                  <strong>{c.name}</strong>
                  <small>{c.full}</small>
                </span>
                <span className="hp-finder-time">{c.duration.replace(/\s*\(.*\)/, "")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="hp-finder-foot">
        <Link href="/courses" className="btn btn-secondary">Browse all courses</Link>
        <p>Eligibility shown is typical. A counsellor confirms what applies to you.</p>
      </div>
    </section>
  );
}
