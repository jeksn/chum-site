import { useState } from "react";

/**
 * Renders the default launcher view. Drop a real screenshot at
 * public/launcher.png and it is shown automatically; otherwise a CSS
 * mock of the launcher (a bare search bar — results only appear once you
 * type) is rendered as a placeholder.
 */
export default function LauncherMock() {
  const [screenshotFailed, setScreenshotFailed] = useState(false);

  if (!screenshotFailed) {
    return (
      <img
        src="/launcher.png"
        alt="Chum launcher"
        className="mx-auto w-full rounded-2xl border border-white/10 shadow-2xl shadow-black/60"
        onError={() => setScreenshotFailed(true)}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-5 py-4">
        <svg
          className="h-5 w-5 shrink-0 text-zinc-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="text-lg text-zinc-100">
          <span className="animate-caret">|</span>
        </span>
      </div>
    </div>
  );
}
