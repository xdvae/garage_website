"use client";

import { useEffect, useRef, useState } from "react";
import { ProgressiveBlur } from "./icons";

const cars = [
  { c: "red", swatch: "#c8322b", label: "Red", img: "photo-1782221175816-2610988c06f5", alt: "Red and cream vintage pickup trucks" },
  { c: "blue", swatch: "#8fc3dc", label: "Blue", img: "photo-1782221294386-153f7dc9d02d", alt: "A light blue vintage Chevrolet truck" },
  { c: "orange", swatch: "#ff7a1a", label: "Orange", img: "photo-1758224388408-b060b4e0f2cb", alt: "An orange pickup truck on a highway" },
  { c: "white", swatch: "#f4f4f1", label: "White", img: "photo-1758219944144-e46b57806416", alt: "A white lifted pickup truck on a road" },
  { c: "black", swatch: "#16181d", label: "Black", img: "photo-1613214150132-9606e332d68e", alt: "A black car in black and white" },
];

export default function ColourSwitcher() {
  const [i, setI] = useState(0);
  const auto = useRef(true);

  useEffect(() => {
    const t = setInterval(() => {
      if (auto.current) setI((x) => (x + 1) % cars.length);
    }, 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="tile switch c4 fade-up d4">
      <div className="pic">
        {cars.map((car, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={car.c}
            className={k === i ? "on" : undefined}
            src={`https://images.unsplash.com/${car.img}?auto=format&fit=crop&w=1000&q=75`}
            alt={car.alt}
            loading={k === 0 ? "eager" : "lazy"}
          />
        ))}
        <ProgressiveBlur light style={{ height: "35%" }} />
      </div>
      <div className="ctrl">
        <h3>Every U.S. make. Every colour.</h3>
        <div className="swatches" role="radiogroup" aria-label="Pick a truck colour">
          {cars.map((car, k) => (
            <button
              key={car.c}
              type="button"
              className={`sw${k === i ? " on" : ""}`}
              style={{ background: car.swatch }}
              role="radio"
              aria-checked={k === i}
              aria-label={car.label}
              onClick={() => {
                auto.current = false;
                setI(k);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
