const items = [
  { text: "let visibleFrame = NSScreen.main?.visibleFrame", pinned: true },
  { text: "https://developer.apple.com/documentation/appkit", pinned: false },
  { text: "The rendezvous is at 7, don't be late", pinned: false },
  { text: "jeksn@mac.com", pinned: false },
];

const points = [
  {
    title: "Every copy, captured",
    body: "Text, images, and file URLs land in the history (100 items by default), with a configurable auto-clear interval.",
  },
  {
    title: "Search matches the full content",
    body: "Not just the first line — the entire content of each item is searchable.",
  },
  {
    title: "Select to paste",
    body: "Picking an item pastes straight into the frontmost app. A dedicated hotkey opens the launcher on the Clipboard tab.",
  },
  {
    title: "Pinned items",
    body: "Pin what you reach for often — pinned items never expire.",
  },
];

export default function Clipboard() {
  return (
    <section id="clipboard" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-xl">
              <div className="flex items-center gap-3 border-b border-white/5 px-5 py-4">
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
                <span className="text-sm text-zinc-100">
                  <span className="animate-caret">|</span>
                </span>
              </div>
              <div className="px-2 py-2">
                {items.map((item, i) => (
                  <div key={item.text} className="flex items-center gap-3 rounded-lg px-3 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-zinc-200">{item.text}</p>
                    </div>
                    {item.pinned && (
                      <svg
                        className="h-3.5 w-3.5 shrink-0 text-blue-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 6l2-2 8 10 4-1-7 7 1-4L4 8z" transform="translate(1)" />
                      </svg>
                    )}
                    {!item.pinned && (
                      <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                        {["2m", "14m", "1h", "3h"][i]} ago
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-sm font-medium tracking-wide text-blue-400 uppercase">
              Clipboard history
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              On from the first launch
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              Every copy you make is remembered and searchable. Open the Clipboard tab with its
              dedicated hotkey, filter the full history, and paste straight into whatever you're
              working on.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map((p) => (
                <div key={p.title} className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
                  <h3 className="text-sm font-semibold text-zinc-100">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
