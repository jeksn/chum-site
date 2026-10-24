const commands = [
  { name: "Left Half", rows: "halves" },
  { name: "Right Half", rows: "halves" },
  { name: "Top Left", rows: "quarters" },
  { name: "Bottom Right", rows: "quarters" },
  { name: "First Third", rows: "thirds" },
  { name: "Center Sixth", rows: "sixths" },
  { name: "Maximize", rows: "maximize" },
];

const features = [
  {
    title: "27 built-in commands",
    body: "Halves, corner quarters, column fourths, thirds, sixths, Maximize / Maximize Height / Maximize Width, Reasonable Size — all editable, hideable, deletable, and restorable.",
  },
  {
    title: "Custom commands",
    body: "Size in % of the display or absolute points, a two-axis anchor (pin left/center/right and top/center/bottom independently), and X/Y offsets with negative values.",
  },
  {
    title: "Global hotkeys",
    body: "A recorded hotkey per command, plus action hotkeys: Center, Move Left/Right/Up/Down, and Next Display, which moves the focused window over preserving its relative position and size.",
  },
  {
    title: "Next Window hotkey",
    body: "Cycle through the front app's windows via Accessibility — independent of the system \"Move focus to next window\" shortcut.",
  },
  {
    title: "Restore",
    body: "Undo the last window change, per window.",
  },
  {
    title: "Menu bar pinning & edge gap",
    body: "Choose exactly which commands and shortcuts appear in the menu bar, and keep windows off the screen edges with Small, Medium, Large, or Extra Large gap presets.",
  },
];

export default function WindowManagement() {
  return (
    <section id="windows" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium tracking-wide text-blue-400 uppercase">
          Window management
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          The same launcher runs your window layouts
        </h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Trigger commands from the launcher, a global hotkey, the menu bar, or the chum:// URL
          scheme from scripts, shells, and other apps.
        </p>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid grid-cols-2 gap-2">
            {commands.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-white/20"
              >
                <div className="flex h-16 items-center justify-center rounded-lg bg-zinc-800">
                  <div
                    className={`h-10 rounded-[4px] bg-blue-500/70 ${
                      c.rows === "halves"
                        ? c.name.startsWith("Left")
                          ? "w-[48%] self-start ml-[2%]"
                          : "w-[48%] self-end mr-[2%]"
                        : c.rows === "quarters"
                          ? "w-[48%] " +
                            (c.name.includes("Top") ? "self-start mt-[2%]" : "self-end mb-[2%]") +
                            (c.name.includes("Left") ? " ml-[2%]" : " mr-[2%]")
                          : c.rows === "thirds"
                            ? "w-[30%]"
                            : c.rows === "sixths"
                              ? "h-6 w-[30%]"
                              : "w-[92%]"
                    }`}
                  />
                </div>
                <p className="mt-2 text-center text-xs text-zinc-400">{c.name}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
                <h3 className="text-sm font-semibold text-zinc-100">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
