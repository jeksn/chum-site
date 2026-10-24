const points = [
  {
    title: "One search bar, everything in it",
    body: "Apps, window commands, your clipboard history, snippets, shortcuts, and math. No separate tools to learn.",
  },
  {
    title: "Sane defaults",
    body: "27 ready-made window commands, clipboard history with pinned items, and a calculator that just answers. Nothing to configure before it's useful.",
  },
  {
    title: "Window management built in",
    body: "The same launcher runs your window layouts, with global hotkeys, a menu bar menu, and a chum:// URL scheme for scripts.",
  },
  {
    title: "System-wide text snippets",
    body: "Type a keyword anywhere and it expands. The launcher also searches your snippets and copies them.",
  },
  {
    title: "A hyper key",
    body: "Caps Lock becomes ⌃⌥⇧⌘ — a modifier no other app uses — so your hotkeys never conflict.",
  },
  {
    title: "Native and lightweight",
    body: "SwiftUI menu-bar app. No Dock icon, no account, free.",
  },
];

export default function WhySpotlight() {
  return (
    <section id="why" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Why it over Spotlight
        </h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Spotlight finds files. Chum runs your Mac: launching, window layouts, clipboard,
          snippets, and math from a single place — a full set of commands ready the moment it's
          installed.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-white/10"
            >
              <h3 className="text-[15px] font-semibold text-zinc-100">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
