"use server";

import { revalidatePath } from "next/cache";
import { setUserSetting } from "@/lib/auth";
import { cleanCompanion } from "@/lib/companion";

/** Saves the person's companion look to their own account. */
export async function saveCompanion(look: unknown): Promise<{ ok: boolean; error?: string }> {
  const clean = cleanCompanion(look);
  if (!clean) return { ok: false, error: "That look couldn't be saved." };
  if (look && typeof look === "object" && (look as { photo?: unknown }).photo && !clean.photo) {
    return { ok: false, error: "That photo is too large or not a picture. Try a smaller JPG or PNG." };
  }
  await setUserSetting("companion", clean);
  revalidatePath("/", "layout");
  return { ok: true };
}

export type Onboarding = { welcomed: boolean; tourDone: boolean; step: number };

/** Remembers how far the person got with the welcome and the tour. */
export async function saveOnboarding(raw: Partial<Onboarding>) {
  const value: Onboarding = {
    welcomed: raw.welcomed === true,
    tourDone: raw.tourDone === true,
    step: Number.isInteger(raw.step) && (raw.step as number) >= 0 && (raw.step as number) < 50 ? (raw.step as number) : 0,
  };
  await setUserSetting("onboarding", value);
}
