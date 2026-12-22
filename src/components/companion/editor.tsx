"use client";

import { useRef, useState, useTransition } from "react";
import { Avatar } from "./avatar";
import { saveCompanion } from "@/app/(hq)/companion-actions";
import {
  EXPRESSIONS, HAIR_COLORS, HAIR_STYLES, OUTFIT_COLORS, OUTFITS, PRESETS, SKIN_TONES,
  type Companion, type Expression,
} from "@/lib/companion";

type Tab = "look" | "hair" | "clothes" | "photo";

/** Shrinks a picture to a small square JPEG in the browser, so only a tiny copy is saved. */
async function shrinkPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const side = Math.min(img.width, img.height);
    c.getContext("2d")!.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
    return c.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Swatches({ list, value, onPick, label }: { list: readonly { id: string; label: string; color: string }[]; value: string; onPick: (id: string) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {list.map((x) => (
        <button
          key={x.id}
          type="button"
          role="radio"
          aria-checked={value === x.id}
          aria-label={x.label}
          title={x.label}
          onClick={() => onPick(x.id)}
          className={`h-9 w-9 rounded-full border-2 transition hover:scale-110 ${value === x.id ? "border-[var(--accent)] ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--surface)]" : "border-white/60"}`}
          style={{ background: x.color }}
        />
      ))}
    </div>
  );
}

function Toggle({ on, label, onChange }: { on: boolean; label: string; onChange: (v: boolean) => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={() => onChange(!on)} className={`btn btn-sm !normal-case !tracking-normal ${on ? "btn-primary" : ""}`}>
      {on ? "✓ " : ""}{label}
    </button>
  );
}

export function CompanionEditor({ initial, onSaved, onCancel }: { initial: Companion; onSaved?: (look: Companion) => void; onCancel?: () => void }) {
  const [look, setLook] = useState<Companion>(initial);
  const [tab, setTab] = useState<Tab>("look");
  const [expr, setExpr] = useState<Expression>("smiling");
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const set = (patch: Partial<Companion>) => { setLook((l) => ({ ...l, ...patch })); setMsg(null); };
  const drawn = { ...look, usePhoto: false };

  function save() {
    start(async () => {
      const r = await saveCompanion(look);
      if (r.ok) { setMsg("Saved."); onSaved?.(look); } else setMsg(r.error ?? "Couldn't save.");
    });
  }

  async function onFile(f: File | undefined) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setMsg("Please choose a picture file."); return; }
    try { set({ photo: await shrinkPhoto(f), usePhoto: true }); } catch { setMsg("That picture couldn't be read."); }
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "look", label: "Face" }, { id: "hair", label: "Hair" }, { id: "clothes", label: "Clothes" }, { id: "photo", label: "Photo" },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,240px)_1fr]">
      <div className="text-center">
        <div className="mx-auto w-48 rounded-[28px] bg-[image:var(--aurora)] p-2 md:w-full">
          <Avatar look={look} expression={expr} size="100%" />
        </div>
        <label className="mt-3 block text-left">
          <span className="label">Name</span>
          <input className="input" value={look.name} maxLength={24} onChange={(e) => set({ name: e.target.value })} />
        </label>
        <div className="mt-3 flex flex-wrap justify-center gap-1" aria-label="Try an expression">
          {EXPRESSIONS.map((e) => (
            <button key={e} type="button" onClick={() => setExpr(e)} className={`rounded-full px-2 py-0.5 text-xs capitalize ${expr === e ? "bg-[var(--btn-bg)] text-[var(--btn-fg)]" : "bg-[var(--accent-soft)]"}`}>{e}</button>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <p className="label">Start from a companion</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => set({ ...p.look, photo: look.photo, usePhoto: false })}
              className="w-16 overflow-hidden rounded-full border-2 border-[var(--line)] bg-[image:var(--aurora)] transition hover:scale-105"
              aria-label={`Use ${p.label}`}
              title={p.label}
            >
              <Avatar look={p.look} crop="head" size="100%" animate={false} />
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-1 border-b border-[var(--line)]" role="tablist">
          {tabs.map((t) => (
            <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`-mb-px border-b-2 px-3 py-2 text-sm font-semibold ${tab === t.id ? "border-[var(--accent)] text-[var(--accent)]" : "border-transparent muted"}`}>{t.label}</button>
          ))}
        </div>

        <div className="mt-4 space-y-4">
          {tab === "look" && (
            <>
              <div>
                <p className="label">Companion</p>
                <div className="flex gap-2">
                  <Toggle on={look.gender === "female"} label="Female" onChange={() => set({ gender: "female" })} />
                  <Toggle on={look.gender === "male"} label="Male" onChange={() => set({ gender: "male" })} />
                </div>
              </div>
              <div><p className="label">Skin tone</p><Swatches label="Skin tone" list={SKIN_TONES} value={look.skin} onPick={(skin) => set({ skin })} /></div>
              <div>
                <p className="label">Accessories</p>
                <div className="flex flex-wrap gap-2">
                  <Toggle on={look.glasses} label="Glasses" onChange={(glasses) => set({ glasses })} />
                  <Toggle on={look.earrings} label="Earrings" onChange={(earrings) => set({ earrings })} />
                  <Toggle on={look.bow} label="Hair bow" onChange={(bow) => set({ bow })} />
                </div>
              </div>
            </>
          )}
          {tab === "hair" && (
            <>
              <div>
                <p className="label">Hairstyle</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                  {HAIR_STYLES.map((h) => (
                    <button key={h.id} type="button" onClick={() => set({ hairStyle: h.id })} aria-pressed={look.hairStyle === h.id} title={h.label}
                      className={`rounded-2xl border-2 p-1 text-[0.65rem] leading-tight transition hover:scale-105 ${look.hairStyle === h.id ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--line)]"}`}>
                      <Avatar look={{ ...drawn, hairStyle: h.id, bow: false, glasses: false }} crop="head" size="100%" animate={false} />
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>
              <div><p className="label">Hair colour</p><Swatches label="Hair colour" list={HAIR_COLORS} value={look.hairColor} onPick={(hairColor) => set({ hairColor })} /></div>
            </>
          )}
          {tab === "clothes" && (
            <>
              <div>
                <p className="label">Clothing</p>
                <div className="flex flex-wrap gap-2">
                  {OUTFITS.map((o) => <Toggle key={o.id} on={look.outfit === o.id} label={o.label} onChange={() => set({ outfit: o.id })} />)}
                </div>
              </div>
              <div><p className="label">Colour</p><Swatches label="Clothing colour" list={OUTFIT_COLORS} value={look.outfitColor} onPick={(outfitColor) => set({ outfitColor })} /></div>
            </>
          )}
          {tab === "photo" && (
            <div className="space-y-3 text-sm">
              <p className="muted">Use a picture of your own as your companion&apos;s face. Only a small copy is saved to your account, and only you can see it.</p>
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-sm" onClick={() => fileRef.current?.click()}>Upload a picture</button>
                {look.photo && <Toggle on={!!look.usePhoto} label="Use my picture" onChange={(usePhoto) => set({ usePhoto })} />}
                {look.photo && <button type="button" className="btn btn-sm" onClick={() => set({ photo: null, usePhoto: false })}>Remove picture</button>}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save my companion"}</button>
          {onCancel && <button type="button" className="btn" onClick={onCancel}>Back</button>}
          {msg && <span className="text-sm" role="status">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
