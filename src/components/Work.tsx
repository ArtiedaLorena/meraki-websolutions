"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/site";
import { Reveal } from "./Reveal";

const count = projects.length;

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Trabajo anterior" : "Trabajo siguiente"}
      className={`absolute top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full btn-gradient text-lg text-white sm:h-12 sm:w-12 ${
        isPrev ? "left-0 sm:left-1" : "right-0 sm:right-1"
      }`}
    >
      {isPrev ? "←" : "→"}
    </button>
  );
}

export function Work() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const prev = (active - 1 + count) % count;
  const next = (active + 1) % count;

  return (
    <section id="proyectos" className="overflow-x-hidden bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-turquoise uppercase">
            Trabajos realizados
          </p>
          <h2 className="mt-3 font-display max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Proyectos que hablan por nosotros
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55">
            Así se ve cada proyecto en escritorio y en el teléfono
          </p>
        </Reveal>

        <div className="relative isolate mx-auto mt-8 max-w-5xl sm:mt-10">
          <div className="relative">
            <div className="pointer-events-none mx-auto flex max-w-[900px] items-end justify-center px-12 pb-6 sm:max-w-[940px] sm:px-14">
              <div className="min-w-0 flex-[1_1_68%] overflow-hidden rounded-[1.1rem] border border-white/10 bg-[#0b1220] shadow-[0_28px_70px_rgba(0,0,0,0.4)]">
                <div className="flex items-center gap-1.5 bg-[#070b14] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]" aria-hidden />
                  <span className="h-2 w-2 rounded-full bg-[#febc2e]" aria-hidden />
                  <span className="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden />
                  <span className="ml-2 truncate text-[10px] text-white/40">{project.host}</span>
                  <span className="ml-auto text-[10px] font-semibold tracking-[0.14em] text-white/30 uppercase">
                    PC
                  </span>
                </div>
                <div className="relative aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={`${project.imageAlt} en computadora`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 70vw, 560px"
                    priority={active === 0}
                  />
                </div>
              </div>

              <figure className="relative z-20 -ml-7 w-[136px] shrink-0 translate-y-5 sm:-ml-9 sm:w-[164px] sm:translate-y-6 lg:w-[176px]">
                <div className="relative rounded-[2.1rem] bg-[#111827] p-[8px] pt-[22px] shadow-[0_22px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/20">
                  <span
                    className="absolute left-1/2 top-[7px] z-10 h-[12px] w-[56px] -translate-x-1/2 rounded-full bg-black"
                    aria-hidden
                  />
                  <div className="overflow-hidden rounded-[1.65rem] bg-white">
                    <Image
                      src={project.imageMobile}
                      alt={`${project.imageAlt} en celular`}
                      width={1170}
                      height={2532}
                      className="block h-auto w-full"
                      sizes="176px"
                      priority={active === 0}
                      unoptimized
                    />
                  </div>
                </div>
              </figure>
            </div>

            <ArrowButton direction="prev" onClick={() => setActive(prev)} />
            <ArrowButton direction="next" onClick={() => setActive(next)} />
          </div>

          <div className="mt-6 flex items-center justify-center gap-2" aria-label="Proyectos">
            {projects.map((item, index) => (
              <button
                key={`${item.host}-dot`}
                type="button"
                aria-label={item.title}
                aria-current={index === active ? "true" : undefined}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === active
                    ? "w-7 bg-turquoise"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <div className="mx-auto mt-6 max-w-2xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-sky uppercase">
              {project.tag}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{project.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
