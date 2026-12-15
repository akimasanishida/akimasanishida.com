"use client";

import { useEffect } from "react";
import { initReveal } from "@/scripts/reveal";

export default function RevealObserver() {
  useEffect(() => initReveal(), []);
  return null;
}
