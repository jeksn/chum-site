import LauncherMock from "./LauncherMock";
import { GITHUB_URL, RELEASES_URL } from "../links";

export default function Hero() {
  return (
    <section id="top" className="px-6 pt-32 pb-20 sm:pt-40">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <img
            src="/app-icon.png"
            alt="Chum app icon"
            className="mx-auto mb-10 h-28 w-28 rounded-[26px] shadow-2xl shadow-black/60 ring-1 ring-white/10"
          />
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            One hotkey. Everything.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-zinc-400">
            Chum is a Spotlight replacement for macOS. Press one hotkey and type — it searches
            installed apps, window commands, clipboard history, snippets, and quick calculations
            all at once, and acts on the top result.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-xl bg-zinc-100 px-5 py-3 text-center font-medium text-zinc-900 transition hover:bg-white sm:w-auto"
            >
              Download for macOS
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-xl border border-white/15 px-5 py-3 text-center font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/5 sm:w-auto"
            >
              View source
            </a>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            macOS 13 Ventura or later · Free · In-app updates
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-xl">
          <LauncherMock />
        </div>
      </div>
    </section>
  );
}
