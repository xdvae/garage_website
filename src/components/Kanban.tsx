"use client";

import { useState } from "react";
import { demoLanes, type OfferCard } from "@/lib/data";

export default function Kanban() {
  const [lanes, setLanes] = useState<Record<string, OfferCard[]>>(demoLanes);
  const [drag, setDrag] = useState<{ id: string; from: string } | null>(null);
  const [over, setOver] = useState<string | null>(null);

  const drop = (to: string) => {
    if (!drag || drag.from === to) return setOver(null);
    setLanes((l) => {
      const card = l[drag.from].find((c) => c.id === drag.id)!;
      return { ...l, [drag.from]: l[drag.from].filter((c) => c.id !== drag.id), [to]: [...l[to], card] };
    });
    setDrag(null);
    setOver(null);
  };

  return (
    <div className="kanban">
      {Object.entries(lanes).map(([name, cards]) => (
        <div
          key={name}
          className="lane"
          style={over === name ? { outline: "2px dashed var(--line-2)", outlineOffset: -4 } : undefined}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(name);
          }}
          onDragLeave={() => setOver((o) => (o === name ? null : o))}
          onDrop={() => drop(name)}
        >
          <h4>{name}<span>{cards.length}</span></h4>
          {cards.map((c) => (
            <div
              key={c.id}
              className="card-k"
              draggable
              style={drag?.id === c.id ? { opacity: 0.4 } : undefined}
              onDragStart={() => setDrag({ id: c.id, from: name })}
              onDragEnd={() => {
                setDrag(null);
                setOver(null);
              }}
            >
              <div className="cimg" style={{ backgroundImage: `url(${c.img})` }} />
              <b>{c.title}</b>
              <span className="muted" style={{ fontSize: 13 }}>{c.note}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
