import { useEffect, useState } from "react";

const sections = [
  { id: "why", label: "Why" },
  { id: "features", label: "Launcher" },
  { id: "clipboard", label: "Clipboard" },
  { id: "windows", label: "Windows" },
  { id: "snippets", label: "Snippets" },
  { id: "hyperkey", label: "Hyper key" },
  { id: "ai-chat", label: "AI Chat" },
  { id: "extras", label: "More" },
  { id: "faq", label: "FAQ" },
];

export default function SectionNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col gap-4 lg:flex"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className="group flex items-center justify-end gap-3"
          aria-current={active === id ? "true" : undefined}
        >
          <span className="text-xs text-zinc-400 opacity-0 transition group-hover:opacity-100">
            {label}
          </span>
          <span
            className={`h-1.5 w-1.5 rounded-full transition ${
              active === id
                ? "scale-150 bg-blue-400"
                : "bg-zinc-600 group-hover:bg-zinc-400"
            }`}
          />
        </a>
      ))}
    </nav>
  );
}
