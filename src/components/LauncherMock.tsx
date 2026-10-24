const results = [
  { section: "Window Commands", name: "Left Half", hint: "✦←" },
  { section: "Window Commands", name: "Right Half", hint: "✦→" },
  { section: "Window Commands", name: "Top Half", hint: "✦↑" },
  { section: "Window Commands", name: "Bottom Half", hint: "✦↓" },
];

export default function LauncherMock() {
  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-xl">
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
        <span className="text-lg text-zinc-100">
          half<span className="animate-caret">|</span>
        </span>
      </div>
      <div className="px-2 py-2">
        {results.map((r, i) => (
          <div key={r.name}>
            {i === 0 && (
              <div className="px-3 pt-1 pb-1 text-[11px] font-medium tracking-wide text-zinc-500 uppercase">
                {r.section}
              </div>
            )}
            <div
              className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                i === 0 ? "bg-blue-500/25" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-5 w-5 rounded-[5px] border ${
                    i % 2 === 0
                      ? "border-l-2 border-white/50 bg-white/10"
                      : "border-r-2 border-white/50 bg-white/10"
                  }`}
                />
                <span className="text-sm text-zinc-100">{r.name}</span>
              </div>
              <span className="rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-xs text-zinc-400">
                {r.hint}
              </span>
            </div>
          </div>
        ))}
        <div className="mt-1 flex items-center justify-between rounded-lg px-3 py-2">
          <div className="flex items-center gap-3">
            <div className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-white/10 text-[10px] text-zinc-300">
              =
            </div>
            <span className="text-sm text-zinc-400">sqrt(841)</span>
          </div>
          <span className="font-mono text-xs text-zinc-500">29</span>
        </div>
      </div>
    </div>
  );
}
