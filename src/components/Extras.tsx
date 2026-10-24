const extras = [
  {
    title: "App, URL & Folder shortcuts",
    body: "Bind global hotkeys to launch an app, open a URL, or open a folder or file — and pin them to the menu bar. Any installed app can be added right from the launcher with ⌘K.",
  },
  {
    title: "chum:// URL scheme",
    body: "Apply commands from scripts, shells, or other apps — chum://apply?name=Left%20Half, or a one-off command with position, size, and offsets.",
  },
  {
    title: "Export / Import",
    body: "Back up and restore all commands and shortcuts to a JSON file.",
  },
  {
    title: "Launch at login & in-app updates",
    body: "Start with your Mac, and get new releases from GitHub via the built-in updater.",
  },
  {
    title: "Panel appearance",
    body: "Dark mode uses a darker, Spotlight-like panel material; \"Slight transparency\" keeps a subtle 85% translucency, off renders it fully opaque.",
  },
  {
    title: "Made for the Mac",
    body: "A borderless, non-activating panel that floats across all spaces. Windows move through the macOS Accessibility API — the same engine Rectangle and Loop rely on.",
  },
];

export default function Extras() {
  return (
    <section id="extras" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          And the rest
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extras.map((e) => (
            <div
              key={e.title}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-white/10"
            >
              <h3 className="text-[15px] font-semibold text-zinc-100">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{e.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
