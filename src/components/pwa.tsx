"use client";

import { useEffect } from "react";

/** Registers the service worker so the app can be installed on a phone. */
export function RegisterServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}

/** Shows a system notification (if the owner has allowed them). */
export async function notify(title: string, body: string, url = "/") {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification(title, { body, icon: "/icon-192.png", badge: "/icon-192.png", data: { url } });
    else new Notification(title, { body, icon: "/icon-192.png" });
  } catch {}
}
