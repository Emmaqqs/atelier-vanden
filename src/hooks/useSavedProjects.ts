"use client";
import { useSyncExternalStore } from "react";
const key = "vanden:inspiration:v1";
const event = "vanden:inspiration-change";
const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener(event, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(event, callback);
  };
};
const snapshot = () => {
  try {
    return localStorage.getItem(key) || "[]";
  } catch {
    return "[]";
  }
};
export function useSavedProjects() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  let saved: string[] = [];
  try {
    const value: unknown = JSON.parse(raw);
    if (Array.isArray(value))
      saved = value.filter((id): id is string => typeof id === "string");
  } catch {
    /* Corrupt storage is treated as an empty collection. */
  }
  const toggle = (id: string) => {
    const next = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(event));
      return true;
    } catch {
      return false;
    }
  };
  return { saved, toggle };
}
