const features = [
  {
    title: "App launching",
    body: "Search and launch any installed app with real app icons. Apps you've bound to a shortcut show their hotkey, and ⌘K on a row adds it as a shortcut on the spot.",
  },
  {
    title: "Calculator",
    body: "Type math (2^10*2), unit conversions (5 km to miles, 72 f), or currency (10 usd to eur) — the result appears above all other results, and Return copies it. ECB daily rates, cached on disk, works offline.",
  },
  {
    title: "Clipboard history",
    body: "Every copy is captured (100 by default). Search matches the full content of each item, and selecting pastes straight into the frontmost app. A dedicated hotkey opens the launcher on the Clipboard tab.",
  },
  {
    title: "Snippets",
    body: "The Snippets tab lists your snippets; select one to copy the resolved text, template variables filled in.",
  },
  {
    title: "Scratchpad",
    body: "A quick-notes pad that persists across opens and relaunches. ⌘N starts a fresh note, ⌘P lists all notes, and a dedicated hotkey opens the launcher straight on it.",
  },
  {
    title: "Tools view",
    body: "↓, Tab, or the list button opens the unified view: every tool as a compact row with ⌘-number badges (Cmd+1..5 opens them from anywhere), then your favorites and recent activity.",
  },
  {
    title: "Text Transformer",
    body: "Select text in any app, open the tool, and pick a case transformation — UPPERCASE, camelCase, snake_case, and seven more — with a live preview. Return replaces the selection. Your clipboard is borrowed for a moment and restored; nothing lands in history.",
  },
  {
    title: "AI Chat",
    body: "A minimal BYOK chat: pick a provider (OpenAI, Anthropic, Google, Mistral, OpenRouter), store the API key locally on your Mac, and chat from the launcher. Requests go straight from your Mac to the provider.",
  },
  {
    title: "Color Picker",
    body: "Pick a color from anywhere on screen, keep a saved palette, and copy it as hex, RGB, or HSL right from the launcher.",
  },
];

export default function LauncherFeatures() {
  return (
    <section id="features" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium tracking-wide text-blue-400 uppercase">The launcher</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Press the hotkey and type
        </h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Results appear grouped by section as you type. Return picks the top result, ↑↓ walk the
          list, Esc closes, and ⌘, opens Settings from anywhere in the launcher.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-white/10"
            >
              <h3 className="text-[15px] font-semibold text-zinc-100">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
