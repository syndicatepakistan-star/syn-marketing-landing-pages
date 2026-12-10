import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type SectionKey =
  | "intro"
  | "description"
  | "projects"
  | "learn"
  | "patterns"
  | "setups"
  | "strategy"
  | "body";

type Section = {
  key: SectionKey;
  label: string;
  colorClass: string;
  color: string;
  text: string;
};

const HEADING_META: Record<
  Exclude<SectionKey, "body">,
  { label: string; colorClass: string; color: string; match: RegExp }
> = {
  intro: {
    label: "Programme Introduction",
    colorClass: "text-cyan-300",
    color: "#67e8f9",
    match: /^Programme Introduction$/i,
  },
  description: {
    label: "Programme Description",
    colorClass: "text-fuchsia-300",
    color: "#f0abfc",
    match: /^Programme Description$/i,
  },
  projects: {
    label: "Projects You Will Build",
    colorClass: "text-amber-300",
    color: "#fcd34d",
    match: /^Projects You Will Build$/i,
  },
  learn: {
    label: "What You Will Learn",
    colorClass: "text-emerald-300",
    color: "#6ee7b7",
    match: /^What You Will Learn$/i,
  },
  patterns: {
    label: "Exact Chart Patterns",
    colorClass: "text-amber-300",
    color: "#fcd34d",
    match: /^Exact Chart Patterns$/i,
  },
  setups: {
    label: "Exact Setups",
    colorClass: "text-pink-300",
    color: "#f9a8d4",
    match: /^Exact Setups$/i,
  },
  strategy: {
    label: "Exact Strategy",
    colorClass: "text-violet-300",
    color: "#c4b5fd",
    match: /^Exact Strategy$/i,
  },
};

function parseSections(raw: string): Section[] {
  const lines = raw.replace(/\r\n/g, "\n").trim().split("\n");
  const sections: Section[] = [];
  let current: Section | null = null;

  const flush = () => {
    if (!current) return;
    current.text = current.text.trim();
    if (current.text) sections.push(current);
    current = null;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    const heading = (Object.keys(HEADING_META) as Exclude<SectionKey, "body">[]).find((key) =>
      HEADING_META[key].match.test(trimmed),
    );
    if (heading) {
      flush();
      const meta = HEADING_META[heading];
      current = {
        key: heading,
        label: meta.label,
        colorClass: meta.colorClass,
        color: meta.color,
        text: "",
      };
      continue;
    }
    if (!current) {
      current = {
        key: "body",
        label: "",
        colorClass: "text-white",
        color: "#ffffff",
        text: "",
      };
    }
    current.text += `${line}\n`;
  }
  flush();
  return sections;
}

function Paragraphs({ text, className }: { text: string; className?: string }) {
  const parts = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return (
    <div className={cn("space-y-3", className)}>
      {parts.map((p) => (
        <p key={p.slice(0, 48)} className="whitespace-pre-line font-mono text-base leading-relaxed text-[#c8d5cf]">
          {p}
        </p>
      ))}
    </div>
  );
}

function ItemList({ items }: { items: readonly string[] }) {
  return (
    <ol className="mt-1 space-y-2.5">
      {items.map((raw, i) => {
        const cleaned = raw.replace(/^[-•*]\s*/, "").replace(/^\d+\.\s*/, "").trim();
        const colon = cleaned.indexOf(":");
        const title =
          colon > 0 && colon < 80 ? cleaned.slice(0, colon).trim() : cleaned;
        const body =
          colon > 0 && colon < 80 ? cleaned.slice(colon + 1).trim() : "";
        return (
          <li
            key={`${i}-${title.slice(0, 32)}`}
            className="font-mono text-[13px] leading-relaxed text-[#c8d5cf] sm:text-sm"
          >
            <span className="mr-1.5 font-black tabular-nums text-[#f5c814]">{i + 1}.</span>
            <span className="font-bold text-white/90">{title}</span>
            {body ? <span className="text-[#c8d5cf]"> — {body}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

/** Drop phase banners / blank lines so bullet count matches stats. */
function projectLinesFromText(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((line) => !/^Phase\s+\d+/i.test(line))
    .map((line) => line.replace(/^[-•*]\s*/, "").replace(/^\d+\.\s*/, ""));
}

type Props = {
  teaser: string;
  fullDescription: string;
  /** Canonical project / inclusion titles (same list used in stats + projects strip). */
  projects?: readonly string[];
  /** Pack-specific heading for the projects/inclusions list. */
  projectsHeading?: string;
  className?: string;
};

function SectionHeading({
  label,
  colorClass,
  color,
}: {
  label: string;
  colorClass: string;
  color: string;
}) {
  return (
    <h3
      className={cn(
        "border-b border-current/30 pb-2 text-left font-mono text-[15px] font-bold uppercase tracking-[0.12em] sm:text-[16px]",
        colorClass,
      )}
      style={{ color }}
    >
      {label}
    </h3>
  );
}

/**
 * Hero pack blurb: Programme Introduction + first paragraph + See more → full details + See less.
 * Shared by every PackLanding route.
 */
export function PackHeroDescription({
  teaser,
  fullDescription,
  projects,
  projectsHeading,
  className,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sections = useMemo(() => parseSections(fullDescription), [fullDescription]);
  const hasStructured = sections.some((s) => s.key !== "body");
  const canExpand = fullDescription.trim().length > teaser.trim().length + 40;
  const introMeta = HEADING_META.intro;
  const projectsMeta = HEADING_META.projects;
  const projectLabel = (projectsHeading?.trim() || projectsMeta.label).toUpperCase();
  const hasProjectsSection = sections.some((s) => s.key === "projects");
  const projectList = projects && projects.length > 0 ? [...projects] : null;
  // Trading uses patterns/setups/strategy instead of Projects — show one canonical list.
  const replaceStrategyLists = Boolean(projectList && !hasProjectsSection);

  const collapseToHero = () => {
    setExpanded(false);
    window.requestAnimationFrame(() => {
      const hero =
        document.getElementById("pack-hero") ??
        document.getElementById("proof") ??
        document.getElementById("top");
      hero?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const renderProjectsBlock = (list: string[]) => (
    <section key="projects" className="scroll-mt-4">
      <SectionHeading label={projectLabel} colorClass={projectsMeta.colorClass} color={projectsMeta.color} />
      <div className="mt-3 sm:mt-4">
        <ItemList items={list} />
      </div>
    </section>
  );

  if (!canExpand) {
    return (
      <div className={cn("mt-4", className)}>
        <SectionHeading
          label={introMeta.label}
          colorClass={introMeta.colorClass}
          color={introMeta.color}
        />
        <p className="mt-3 font-mono text-base leading-relaxed text-[#c8d5cf] sm:mt-4">{teaser}</p>
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("mt-4", className)}>
      {!expanded ? (
        <div>
          <SectionHeading
            label={introMeta.label}
            colorClass={introMeta.colorClass}
            color={introMeta.color}
          />
          <p className="mt-3 font-mono text-base leading-relaxed text-[#c8d5cf] sm:mt-4">
            {teaser.trimEnd()}{" "}
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline font-mono text-[11px] font-black uppercase tracking-[0.16em] text-cyan-300 transition hover:text-cyan-100 sm:text-[12px]"
            >
              See more
            </button>
          </p>
        </div>
      ) : (
        <>
          {hasStructured ? (
            <div className="flex flex-col gap-6 sm:gap-8">
              {sections.map((section) => {
                if (section.key === "projects") {
                  const list = projectList ?? projectLinesFromText(section.text);
                  if (!list.length) return null;
                  return renderProjectsBlock(list);
                }

                if (
                  replaceStrategyLists &&
                  (section.key === "patterns" ||
                    section.key === "setups" ||
                    section.key === "strategy")
                ) {
                  return null;
                }

                if (!section.text) return null;
                if (section.key === "body") {
                  return <Paragraphs key="body" text={section.text} />;
                }
                const isList = section.key === "learn";
                return (
                  <section key={section.key} className="scroll-mt-4">
                    <SectionHeading
                      label={section.label}
                      colorClass={section.colorClass}
                      color={section.color}
                    />
                    <div className="mt-3 sm:mt-4">
                      {isList ? (
                        <ItemList items={projectLinesFromText(section.text)} />
                      ) : (
                        <Paragraphs text={section.text} />
                      )}
                    </div>
                  </section>
                );
              })}
              {replaceStrategyLists && projectList
                ? renderProjectsBlock(projectList)
                : null}
            </div>
          ) : (
            <>
              <Paragraphs text={fullDescription} />
              {projectList ? renderProjectsBlock(projectList) : null}
            </>
          )}
          <button
            type="button"
            onClick={collapseToHero}
            className="mt-4 font-mono text-[11px] font-black uppercase tracking-[0.16em] text-cyan-300 transition hover:text-cyan-100 sm:text-[12px]"
          >
            See less
          </button>
        </>
      )}
    </div>
  );
}
