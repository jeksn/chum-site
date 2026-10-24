import { GITHUB_URL } from "../links";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <img src="/app-icon.png" alt="" className="h-6 w-6 rounded-[6px]" />
          <span className="text-sm text-zinc-400">
            Chum — a Spotlight replacement for macOS. Free, no account.
          </span>
        </div>
        <div className="flex items-center gap-5 text-sm text-zinc-500">
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="transition hover:text-zinc-200">
            GitHub
          </a>
          <a
            href={`${GITHUB_URL}/releases`}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-zinc-200"
          >
            Releases
          </a>
        </div>
      </div>
    </footer>
  );
}
