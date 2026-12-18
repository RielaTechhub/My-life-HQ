"use client";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    document.cookie = `lhq_theme=${next}; path=/; max-age=31536000; samesite=lax`;
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className={`relative inline-flex h-8 w-14 items-center rounded-full border border-[var(--line)] bg-[var(--surface-solid)] px-1 transition ${className}`}
    >
      <span className="absolute left-1.5 text-xs" aria-hidden>☀</span>
      <span className="absolute right-1.5 text-xs" aria-hidden>☾</span>
      <span className="relative z-[1] h-6 w-6 rounded-full bg-[image:var(--grad)] shadow-md transition-transform duration-300 dark:translate-x-6" />
    </button>
  );
}
