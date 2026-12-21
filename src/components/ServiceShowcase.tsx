"use client";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Service } from "@/data/services";
import { Icon } from "./Icon";
import { Mockup } from "./Mockup";

export type ShowcaseItem = Pick<Service, "slug" | "name" | "homeTitle" | "short" | "category" | "icon" | "visual" | "summary" | "deliverables">;

/** Pick a service on the left; its illustration, summary and deliverables appear on the right. */
export function ServiceShowcase({ items }: { items: ShowcaseItem[] }) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items[index]!;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + items.length) % items.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="hp-show">
      <div className="hp-show-tabs" role="tablist" aria-label="Services for institutions" onKeyDown={onKeyDown}>
        {items.map((s, i) => (
          <button
            key={s.slug}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === index}
            aria-controls={`${id}-panel`}
            tabIndex={i === index ? 0 : -1}
            className="hp-tab"
            onClick={() => setIndex(i)}
          >
            <span className="icon-chip"><Icon name={s.icon} /></span>
            <span>
              <strong>{s.homeTitle ?? s.name}</strong>
              <small>{s.category}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="hp-show-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`}>
        <div className="hp-show-stage" key={current.slug}>
          <div className="hp-show-body">
            <h3>{current.name}</h3>
            <p>{current.summary}</p>
            <ul className="hp-show-list">
              {current.deliverables.slice(0, 6).map((d) => (
                <li key={d}><Icon name="check" size={16} />{d}</li>
              ))}
            </ul>
            <Link href={`/services/${current.slug}`} className="link-arrow">Explore {current.name.toLowerCase()} <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="hp-show-art">
            <Mockup kind={current.visual} label={`${current.name} illustration`} />
          </div>
        </div>
      </div>
    </div>
  );
}
