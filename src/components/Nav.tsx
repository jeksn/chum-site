import { GITHUB_URL, RELEASES_URL } from "../links";

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/app-icon.png" alt="Chum app icon" className="h-7 w-7 rounded-[7px]" />
          <span className="text-[15px] font-semibold tracking-tight">Chum</span>
        </a>
        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <a href="#features" className="transition hover:text-zinc-100">
            Features
          </a>
          <a href="#windows" className="hidden transition hover:text-zinc-100 sm:inline">
            Window management
          </a>
          <a
            href={GITHUB_URL}
            className="transition hover:text-zinc-100"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={RELEASES_URL}
            className="rounded-lg bg-zinc-100 px-3 py-1.5 font-medium text-zinc-900 transition hover:bg-white"
            target="_blank"
            rel="noreferrer"
          >
            Download
          </a>
        </nav>
      </div>
    </header>
  );
}
