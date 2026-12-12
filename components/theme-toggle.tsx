"use client";

/** Both labels are rendered and CSS shows the right one, so there is no hydration flash. */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The theme still changes for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="label min-h-11 cursor-pointer border border-rule bg-paper px-3 hover:border-ink"
    >
      <span className="dark:hidden">Dark mode</span>
      <span className="hidden dark:inline">Light mode</span>
    </button>
  );
}
