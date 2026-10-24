export default function HyperKey() {
  return (
    <section id="hyperkey" className="border-t border-white/5 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span
            aria-hidden
            className="inline-block bg-gradient-to-b from-blue-300 to-blue-600 bg-clip-text text-[96px] leading-none font-light text-transparent drop-shadow-[0_0_40px_rgba(96,165,250,0.35)]"
          >
            ✦
          </span>
          <h2 className="mt-8 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            The hyper key
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-zinc-400">
            Caps Lock becomes{" "}
            <span className="font-mono text-base text-zinc-200">⌃⌥⇧⌘</span> — a modifier no other
            app uses — so your hotkeys never conflict.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
            <h3 className="text-[15px] font-semibold text-zinc-100">Conflict-free hotkeys</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Hold Caps Lock while recording a command or shortcut hotkey and it registers as{" "}
              <span className="font-mono text-xs text-zinc-200">⌃⌥⇧⌘+key</span>. Every binding gets
              a four-modifier combo apps never claim.
            </p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
            <h3 className="text-[15px] font-semibold text-zinc-100">
              Shown as <span className="font-mono text-blue-300">✦K</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Hyper combos render as{" "}
              <span className="font-mono text-xs text-zinc-200">✦K</span> in the command list, the
              launcher, and Chum's shortcut recorder.
            </p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
            <h3 className="text-[15px] font-semibold text-zinc-100">No lock, no LED</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Caps Lock is remapped at the driver level, so the lock state and LED stay off and a
              lone tap does nothing. It reverts when the hyper key is disabled or Chum quits.
            </p>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-zinc-500">
          Requires Accessibility and Input Monitoring permissions. Quit other Caps Lock remappers
          (e.g. Hyperkey.app) first — two active remappers on the same key conflict.
        </p>
      </div>
    </section>
  );
}
