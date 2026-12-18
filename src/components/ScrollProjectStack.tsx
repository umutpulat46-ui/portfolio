"use client";

import { useState } from "react";
import type { WorkCase } from "@/content/portfolio";
import { assetUrl } from "@/lib/assetUrl";

interface ScrollProjectStackProps {
  cases: WorkCase[];
  inspectCta: string;
  screensCountLabel: string;
  onOpenCase: (item: WorkCase, initialScreenIndex?: number) => void;
}

function ProjectRow({
  item,
  inspectCta,
  screensCountLabel,
  onOpenCase,
}: {
  item: WorkCase;
  inspectCta: string;
  screensCountLabel: string;
  onOpenCase: (item: WorkCase, initialScreenIndex?: number) => void;
}) {
  const [screenIdx, setScreenIdx] = useState(0);
  const currentScreen = item.screens[screenIdx] ?? item.screens[0];

  const prevScreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScreenIdx((i) => (i - 1 + item.screens.length) % item.screens.length);
  };

  const nextScreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScreenIdx((i) => (i + 1) % item.screens.length);
  };

  return (
    <article className="grid grid-cols-1 items-start gap-8 border-t border-[#E2DFD7] py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      {/* Left 5 columns: Editorial project summary */}
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#827F78]">
          <span className="font-mono font-medium text-[#161615]">{item.num}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono uppercase tracking-wider">
            {item.client} · {item.year}
          </span>
        </div>

        <h3
          onClick={() => onOpenCase(item, screenIdx)}
          className="mt-3 cursor-pointer text-xl font-semibold leading-snug tracking-[-0.02em] text-[#161615] transition-colors hover:text-[#52504C] sm:text-[1.45rem]"
        >
          {item.title}
        </h3>

        <p className="mt-3 text-[15px] leading-[1.7] text-[#52504C]">
          {item.description}
        </p>
        <p className="mt-2.5 text-[14px] leading-[1.68] text-[#6E6C66]">
          {item.detail}
        </p>

        <p className="mt-5 border-t border-[#E2DFD7] pt-3.5 font-mono text-[11.5px] leading-relaxed text-[#6E6C66]">
          {item.stackLine}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenCase(item, screenIdx)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#161615] px-4 py-2 text-[13px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#2E2D2A]"
          >
            <span>{inspectCta}</span>
            <span aria-hidden="true">→</span>
          </button>

          {item.liveUrl && item.liveLabel && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CFCBC0] bg-white px-3.5 py-2 text-[13px] font-medium text-[#161615] transition-colors hover:border-[#161615]"
            >
              <span>{item.liveLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}

          <span className="font-mono text-xs text-[#827F78]">
            {item.screens.length} {screensCountLabel}
          </span>
        </div>
      </div>

      {/* Right 7 columns: Clean editorial screenshot frame */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-md border border-[#DFDCD4] bg-white p-2 shadow-2xs">
          <div
            onClick={() => onOpenCase(item, screenIdx)}
            className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-sm bg-[#EFECE6]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl(currentScreen.src)}
              alt={currentScreen.caption}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
            />

            {item.screens.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevScreen}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md border border-[#E2DFD7] bg-white/90 text-[#161615] shadow-xs backdrop-blur-xs transition-colors hover:bg-[#161615] hover:text-[#F7F6F2]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={nextScreen}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md border border-[#E2DFD7] bg-white/90 text-[#161615] shadow-xs backdrop-blur-xs transition-colors hover:bg-[#161615] hover:text-[#F7F6F2]"
                >
                  ›
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1.5">
            <p className="truncate text-xs text-[#6E6C66]">
              {currentScreen.caption}
            </p>
            <span className="shrink-0 font-mono text-[11px] text-[#827F78]">
              0{screenIdx + 1}/0{item.screens.length}
            </span>
          </div>

          {item.screens.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto border-t border-[#EFECE6] px-1 pt-2.5 pb-1">
              {item.screens.map((scr, idx) => {
                const active = idx === screenIdx;
                return (
                  <button
                    key={scr.src}
                    type="button"
                    onClick={() => setScreenIdx(idx)}
                    aria-label={scr.caption}
                    className={`relative h-11 w-20 shrink-0 overflow-hidden rounded-sm border transition-all ${
                      active
                        ? "border-[#161615] ring-1 ring-[#161615]"
                        : "border-[#E2DFD7] opacity-60 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetUrl(scr.src)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function ScrollProjectStack({
  cases,
  inspectCta,
  screensCountLabel,
  onOpenCase,
}: ScrollProjectStackProps) {
  return (
    <div className="mt-10 border-b border-[#E2DFD7]">
      {cases.map((item) => (
        <ProjectRow
          key={item.id}
          item={item}
          inspectCta={inspectCta}
          screensCountLabel={screensCountLabel}
          onOpenCase={onOpenCase}
        />
      ))}
    </div>
  );
}
