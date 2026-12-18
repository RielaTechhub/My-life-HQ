"use client";

import { useEffect, useState } from "react";
import { notify } from "./pwa";

type Perm = NotificationPermission | "unsupported";

export function DeviceSettings() {
  const [perm, setPerm] = useState<Perm>("default");
  const [standalone, setStandalone] = useState(false);
  const [ios, setIos] = useState(false);
  const [installEvt, setInstallEvt] = useState<(Event & { prompt: () => Promise<void> }) | null>(null);

  useEffect(() => {
    const id = setTimeout(() => {
      setPerm("Notification" in window ? Notification.permission : "unsupported");
      setStandalone(window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && (navigator as { standalone?: boolean }).standalone === true));
      setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    }, 0);
    const onPrompt = (e: Event) => { e.preventDefault(); setInstallEvt(e as Event & { prompt: () => Promise<void> }); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => { clearTimeout(id); window.removeEventListener("beforeinstallprompt", onPrompt); };
  }, []);

  const enable = async () => {
    const p = await Notification.requestPermission();
    setPerm(p);
    if (p === "granted") notify("Notifications are on", "You'll get an alert when a focus session ends.");
  };

  return (
    <>
      <section className="card">
        <h2 className="h2">Phone app</h2>
        {standalone ? (
          <p className="mt-1 text-sm">You&apos;re using My Life HQ as an installed app. ✓</p>
        ) : installEvt ? (
          <>
            <p className="mt-1 text-sm muted">Add My Life HQ to your home screen so it opens like a normal app.</p>
            <button className="btn btn-primary mt-3" onClick={() => installEvt.prompt()}>Install app</button>
          </>
        ) : ios ? (
          <p className="mt-1 text-sm muted">On iPhone: open this site in <b>Safari</b>, tap the <b>Share</b> button, then <b>Add to Home Screen</b>.</p>
        ) : (
          <p className="mt-1 text-sm muted">On Android (Chrome): open the <b>⋮</b> menu and tap <b>Install app</b> or <b>Add to Home screen</b>. On a computer, use the install icon in the address bar.</p>
        )}
      </section>
      <section className="card">
        <h2 className="h2">Notifications</h2>
        {perm === "unsupported" ? (
          <p className="mt-1 text-sm muted">This browser doesn&apos;t support notifications. On iPhone, install the app to your home screen first, then open it from there.</p>
        ) : perm === "granted" ? (
          <>
            <p className="mt-1 text-sm">Notifications are on. You&apos;ll get an alert when a focus session ends.</p>
            <button className="btn btn-sm mt-3" onClick={() => notify("Test notification", "This is how alerts from My Life HQ look.")}>Send a test</button>
          </>
        ) : perm === "denied" ? (
          <p className="mt-1 text-sm muted">Notifications are blocked. Allow them for this site in your browser or phone settings.</p>
        ) : (
          <>
            <p className="mt-1 text-sm muted">Get an alert when a focus session ends, even if you switch to another app.</p>
            <button className="btn btn-primary mt-3" onClick={enable}>Turn on notifications</button>
          </>
        )}
      </section>
    </>
  );
}
