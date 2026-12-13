"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import SectionHeading from "@/components/ui/SectionHeading";
import { ARCHIVE_OUTCOMES, type ArchiveProgramme } from "@/lib/archive";
import { img } from "@/lib/images";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Filterable programme archive. Layout animation moves surviving rows rather
 * than re-mounting the list, so a filter change reads as a sort.
 */
export default function ProgrammeArchive({
  programmes,
  index,
}: {
  programmes: ArchiveProgramme[];
  index: string;
}) {
  const verticals = useMemo(
    () => ["All", ...new Set(programmes.map((p) => p.vertical))],
    [programmes],
  );
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(programmes[0]?.title ?? null);

  const shown =
    filter === "All" ? programmes : programmes.filter((p) => p.vertical === filter);

  return (
    <section id="archive" className="scroll-mt-24 border-t border-line bg-white py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              index={index}
              eyebrow="The programme archive"
              title="Our ground record, year by year."
              sub={`${programmes.length} skilling programmes delivered, 2020–2026.`}
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="serif text-[1.2rem] italic leading-snug text-brand-700">
              No composite stories, no stock photos and no inflated figures: real
              sites, specific trades and ground photography from every cohort.
            </p>
          </Reveal>
        </div>

        {/* verified outcomes */}
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHIVE_OUTCOMES.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08}>
              <div className="border-t border-line pt-6">
                <p className="numeral text-[2.5rem] text-brand">
                  <Counter to={m.value} suffix={m.suffix} group />
                </p>
                <p className="mt-3 text-[0.95rem] text-ink">{m.label}</p>
                <p className="max-w-[26ch] text-sm text-ink-50">{m.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* filters */}
        <div className="mt-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by vertical">
              {verticals.map((v) => {
                const active = filter === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setFilter(v)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-2 text-[0.8125rem] transition-colors duration-300 ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-ink-70 hover:border-ink/30 hover:text-ink"
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </Reveal>
          <p className="eyebrow tabular-nums text-ink-50">
            {shown.length} {shown.length === 1 ? "programme" : "programmes"}
          </p>
        </div>

        <motion.ul layout className="mt-6 border-t border-line">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p) => {
              const isOpen = expanded === p.title;
              return (
                <motion.li
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="border-b border-line"
                >
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : p.title)}
                    aria-expanded={isOpen}
                    className="group grid w-full gap-x-6 gap-y-2 py-7 text-left md:grid-cols-[6.5rem_1fr_12rem_auto] md:items-baseline"
                  >
                    <span className="eyebrow tabular-nums text-brand">{p.year}</span>

                    <span
                      className={`display text-[1.25rem] leading-[1.2] transition-colors duration-300 md:text-[1.45rem] ${
                        isOpen ? "text-ink" : "text-ink-70 group-hover:text-ink"
                      }`}
                    >
                      {p.title}
                    </span>

                    <span className="text-[0.95rem] text-ink-50">{p.partner}</span>

                    <span className="hidden justify-self-end md:block">
                      <span className="relative block h-3.5 w-3.5">
                        <span className="absolute left-0 top-1/2 block h-[1.5px] w-full -translate-y-1/2 bg-brand" />
                        <motion.span
                          className="absolute left-1/2 top-0 block h-full w-[1.5px] -translate-x-1/2 bg-brand"
                          animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                          transition={{ duration: 0.4, ease: EASE }}
                        />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-10 md:grid-cols-[6.5rem_1fr] md:gap-x-6">
                          <div className="hidden md:block" />
                          <div>
                            <dl className="flex flex-wrap gap-x-10 gap-y-4">
                              {[
                                ["Vertical", p.vertical],
                                ["Location", p.place],
                                ["Trades", p.trades.join(" · ")],
                              ].map(([k, v]) => (
                                <div key={k}>
                                  <dt className="eyebrow text-ink-50">{k}</dt>
                                  <dd className="mt-1.5 text-[0.95rem] text-ink">{v}</dd>
                                </div>
                              ))}
                            </dl>

                            <div
                              className={`mt-7 grid gap-3 ${
                                p.photos.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                              }`}
                            >
                              {p.photos.map((ph) => (
                                <div
                                  key={ph}
                                  className="relative aspect-[4/3] w-full overflow-hidden bg-sky-100"
                                >
                                  <Image
                                    src={img(ph)}
                                    alt={`${p.title}, ${p.partner}`}
                                    fill
                                    sizes="(min-width: 640px) 28vw, 100vw"
                                    className="object-cover"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
