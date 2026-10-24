const providers = ["OpenAI", "Anthropic", "Google", "Mistral", "OpenRouter"];

const points = [
  {
    title: "Bring your own key",
    body: "Pick a provider — OpenAI, Anthropic, Google, Mistral, or OpenRouter — set the model, and store the API key locally on your Mac.",
  },
  {
    title: "Straight from your Mac",
    body: "Requests go directly from your machine to the provider. No middleman, no Chum servers, no account.",
  },
  {
    title: "Discussions, kept local",
    body: "⌘P lists previous discussions, ⌘N starts a new one, and everything is stored on your Mac.",
  },
  {
    title: "Answers you can copy",
    body: "Hover an AI reply for a copy button or copy the whole discussion from the header. Markdown renders in replies.",
  },
];

export default function AIChat() {
  return (
    <section id="ai-chat" className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium tracking-wide text-blue-400 uppercase">AI Chat</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              A chat window in your launcher
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              A minimal BYOK chat that lives in the launcher — no sidebar, no subscription, no
              data going anywhere but from your Mac to the provider.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map((p) => (
                <div key={p.title} className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
                  <h3 className="text-sm font-semibold text-zinc-100">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{p.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {providers.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
              <span className="text-xs font-medium text-zinc-400">AI Chat · Mistral</span>
              <span className="font-mono text-[10px] text-zinc-500">⌘N</span>
            </div>
            <div className="space-y-3 px-4 py-4">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-blue-500/25 px-4 py-2 text-sm text-zinc-100">
                Give me a one-liner to reverse a string in zsh
              </div>
              <div className="mr-auto w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.06] px-4 py-2 text-sm text-zinc-200">
                <code className="font-mono text-xs text-blue-300">echo "abc" | rev</code>
              </div>
              <div className="mr-auto w-fit rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-500">
                Copy
              </div>
            </div>
            <div className="border-t border-white/5 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-500">
                  Ask anything<span className="animate-caret">|</span>
                </span>
                <span className="font-mono text-[10px] text-zinc-500">Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
