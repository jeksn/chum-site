const faqs = [
  {
    q: "Is Chum free?",
    a: "Yes. Chum is free, with no account and no subscription. All updates are included, delivered by the in-app updater from GitHub Releases.",
  },
  {
    q: "What macOS versions does Chum support?",
    a: "macOS 13 Ventura or later. It's a native SwiftUI menu-bar app with no Dock icon.",
  },
  {
    q: "How is Chum different from Spotlight?",
    a: "One search bar holds everything: installed apps, window commands, clipboard history, snippets, shortcuts, and math — and it acts on the top result. Window management with 27 built-in commands, a calculator, and a hyper key are all built in, ready out of the box.",
  },
  {
    q: "What permissions does Chum need?",
    a: "Accessibility — window control on macOS requires it, prompted on first launch. Snippet expansion and the hyper key additionally need Input Monitoring, prompted on first enable.",
  },
  {
    q: "Does my data leave my Mac?",
    a: "No. Clipboard history, snippets, notes, and commands are stored in local JSON files. AI Chat is BYOK — requests go straight from your Mac to your chosen provider using your own API key. The only network call the launcher itself makes is a once-a-day currency-rate fetch from the ECB.",
  },
  {
    q: "How do I install or update Chum?",
    a: "Download the DMG from GitHub Releases and drag Chum to Applications. Updates install in-app: check Settings → General → Check for Updates, or search for it in the launcher.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-10 divide-y divide-white/5">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="text-[15px] font-semibold text-zinc-100">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
