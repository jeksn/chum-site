const variables = [
  { syntax: "{{clipboard}}", result: "Current clipboard text" },
  { syntax: "{{date}}", result: "Today's date (yyyy-MM-dd)" },
  { syntax: "{{date -1}}", result: "Yesterday" },
  { syntax: "{{date +7}}", result: "One week ahead" },
  { syntax: "{{date:MMMM d, yyyy}}", result: "Custom date format" },
  { syntax: "{{time}}", result: "Current time (HH:mm:ss)" },
];

export default function Snippets() {
  return (
    <section id="snippets" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium tracking-wide text-blue-400 uppercase">Snippets</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Type a keyword anywhere. It expands.
        </h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          System-wide text expansion: the keyword is selected and the expansion pasted over it in
          one shot. Your clipboard is borrowed for a moment and restored right after — it never
          lands in the clipboard history. Managed in Settings → Snippets; requires Input Monitoring
          permission, prompted on first enable.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
            <h3 className="text-[15px] font-semibold text-zinc-100">Template variables</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Insert dynamic content with{" "}
              <code className="font-mono text-xs text-zinc-300">{"{{variable}}"}</code> syntax.
              Date formats use standard ICU patterns; unknown variables pass through as-is.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03]">
            <table className="w-full text-sm">
              <tbody>
                {variables.map((v, i) => (
                  <tr key={v.syntax} className={i > 0 ? "border-t border-white/5" : ""}>
                    <td className="px-5 py-2.5 font-mono text-xs text-zinc-200">{v.syntax}</td>
                    <td className="px-5 py-2.5 text-zinc-400">{v.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-white/5 bg-white/[0.03] p-6">
          <h3 className="text-[15px] font-semibold text-zinc-100">The hyper key</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Caps Lock becomes ⌃⌥⇧⌘ — hold it as a modifier and bind conflict-free hotkeys to your
            commands and shortcuts. Combos render as <span className="font-mono text-xs">✦K</span>{" "}
            in the command list and the launcher, and you can record them directly by holding Caps
            Lock. While enabled, Caps Lock is remapped at the driver level, so the lock state and
            LED stay off; it reverts when the hyper key is disabled or Chum quits.
          </p>
        </div>
      </div>
    </section>
  );
}
