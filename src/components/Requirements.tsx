import { RELEASES_URL } from "../links";

export default function Requirements() {
  return (
    <section className="border-t border-white/5 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-4 rounded-3xl border border-white/5 bg-white/[0.03] p-8 sm:grid-cols-[1fr_auto] sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Requirements</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
              <li>macOS 13 Ventura or later.</li>
              <li>
                Accessibility permission — prompted on first launch; window control on macOS
                requires it.
              </li>
              <li>
                Input Monitoring permission for snippet expansion and the hyper key — prompted on
                first enable.
              </li>
            </ul>
          </div>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-xl bg-zinc-100 px-5 py-3 font-medium text-zinc-900 transition hover:bg-white"
          >
            Download the latest release
          </a>
        </div>
      </div>
    </section>
  );
}
