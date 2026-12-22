"use client";

import { useEffect, useState } from "react";
import { getAuthRole, SESSION_EVENT } from "./session";

// Current session role ("guest" | "customer" | "bartender" | null), kept in
// sync with sign-in / sign-out in this tab and in other tabs.
export const useSessionRole = () => {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const update = () => setRole(getAuthRole());
    update();
    window.addEventListener(SESSION_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(SESSION_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return role;
};

// Only same-site paths are allowed as a post-login destination.
export const safeNextPath = (value, fallback = "/") =>
  typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : fallback;
