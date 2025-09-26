"use client";

import { useState } from "react";
import Link from "next/link";

type Props = {
  id: string;
  name: string;
  avatarUrl?: string;
  specialty: string;
  bio?: string;
  age?: number;
  education?: string;
  traits?: string[];
  yearsTeaching?: number;
};

export default function MentorCard(props: Props) {
  const [loading, setLoading] = useState(false);
  return (
    <li
      className="mentor-card"
      role="button"
      tabIndex={0}
      onClick={async () => {
        if (loading) return;
        setLoading(true);
        try {
          await fetch("/api/select-mentor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mentorId: props.id }),
          });
        } catch {}
        // ensure cookie client-side too
        document.cookie = `mentorId=${encodeURIComponent(props.id)}; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax`;
        window.location.href = "/topics/math";
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          (e.currentTarget as HTMLLIElement).click();
        }
      }}
    >
      <div className="mentor-header">
        <div className="mentor-id">
          <div className="mentor-avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={props.avatarUrl} alt={props.name} />
          </div>
          <div className="mentor-title">
            <div className="mentor-name">{props.name}</div>
            <div className="mentor-specialty">{props.specialty}</div>
          </div>
        </div>
        <span className="stat-chip">{props.yearsTeaching ?? 1}+ il</span>
      </div>

      <div className="mentor-body">
        {props.bio}
        <div style={{ marginTop: 6 }}>
          {props.age ? `Yaş: ${props.age} · ` : ""}{props.education}
        </div>
      </div>

      {props.traits && props.traits.length > 0 && (
        <div className="mentor-traits">
          {props.traits.map((t, i) => (
            <span key={i} className="badge">{t}</span>
          ))}
        </div>
      )}

      <div className="mentor-footer">
        <span className="ghost-link">Click to select and start</span>
        <Link href={`/mentors/${props.id}`} className="ghost-link" onClick={(e) => e.stopPropagation()}>
          Details →
        </Link>
      </div>
    </li>
  );
}




