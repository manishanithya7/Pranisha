"use client";

import { useState } from "react";
import { site, type SkillGroupId } from "@/data/site";

export default function SkillsOrbit() {
  const [active, setActive] = useState<SkillGroupId>(site.skills.groups[0].id);
  const group = site.skills.groups.find((item) => item.id === active) ?? site.skills.groups[0];

  return (
    <div className="skills-orbit">
      <div className="skills-orbit__visual" aria-hidden="true">
        <div className="orbit-ring orbit-ring--outer" />
        <div className="orbit-ring orbit-ring--inner" />
        <span className="orbit-core"><span>{site.monogram}</span><i /></span>
        <span className="orbit-node orbit-node--one" />
        <span className="orbit-node orbit-node--two" />
        <span className="orbit-node orbit-node--three" />
      </div>
      <div className="skill-tabs" role="group" aria-label={site.skills.ariaLabel}>
        {site.skills.groups.map((item) => (
          <button
            type="button"
            aria-pressed={active === item.id}
            className={active === item.id ? "skill-tab is-active" : "skill-tab"}
            key={item.id}
            onClick={() => setActive(item.id)}
          >
            {item.label}<span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="skill-panel" aria-live="polite" aria-atomic="true">
        <p>{group.note}</p>
        <ul>{group.items.map((item, index) => <li key={`${group.id}-${index}`}>{item}</li>)}</ul>
      </div>
    </div>
  );
}
