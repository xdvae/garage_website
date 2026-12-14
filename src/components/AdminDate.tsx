"use client";

import { useEffect, useState } from "react";

export default function AdminDate() {
  const [text, setText] = useState("Demo dashboard");
  useEffect(() => {
    setText(
      new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + " · Demo dashboard",
    );
  }, []);
  return <p className="muted">{text}</p>;
}
