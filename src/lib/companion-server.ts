import { cache } from "react";
import { getUserSetting } from "@/lib/auth";
import { cleanCompanion, defaultCompanion, type Companion } from "@/lib/companion";

/** The signed-in person's companion, or the default for the gender they chose at sign-up. */
export const myCompanion = cache(async (): Promise<Companion> => {
  const saved = cleanCompanion(await getUserSetting<unknown>("companion", null));
  if (saved) return saved;
  return defaultCompanion(await getUserSetting<string | null>("gender", null));
});
