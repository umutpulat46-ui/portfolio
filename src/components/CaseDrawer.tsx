"use client";

import { useEffect, useState } from "react";
import type { WorkCase } from "@/content/portfolio";
import { assetUrl } from "@/lib/assetUrl";

interface CaseDrawerProps {
  activeCase: WorkCase | null;
  initialScreenIndex: number;
  allCases: WorkCase[];
  prevLabel: string;
  nextLabel: string;
  closeLabel: string;
  discussCta: string;
  galleryTitle: string;
  onSelectCase: (next: WorkCase) => void;
  onClose: () => void;
}

export function CaseDrawer({
  activeCase,
  initialScreenIndex,
  allCases,
  prevLabel,
  nextLabel,
  closeLabel,
  discussCta,
  galleryTitle,
  onSelectCase,
  onClose,
}: CaseDrawerProps) {
  const [selectedScreen, setSelectedScreen] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    setSelectedScreen(initialScreenIndex);
    setLightboxSrc(null);
  }, [activeCase, initialScreenIndex]);

  useEffect(() => {
    if (!activeCase) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCase, lightboxSrc, onClose]);

  if (!activeCase) return null;

  const currentIndex = allCases.findIndex((c) => c.id === activeCase.id);
  const prevCase =
    allCases[(currentIndex - 1 + allCases.length) % allCases.length];
  const nextCase = allCases[(currentIndex + 1) % allCases.length];
  const activeShot =
    activeCase.screens[selectedScreen] ?? activeCase.screens[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#161615]/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[#DFDCD4] bg-[#F7F6F2] text-[#161615] shadow-2xl animate-[drawerSlideIn_260ms_cubic-bezier(0.22,1,0.36,1)]">
        {/* Sticky top bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium text-[#827F78]">
              {activeCase.num} / 0{allCases.length}
            </span>
            <button
              type="button"
              onClick={() => onSelectCase(prevCase)}
              className="rounded-md border border-[#DFDCD4] bg-white px-2.5 py-1 text-xs font-medium text-[#52504C] transition-colors hover:border-[#161615] hover:text-[#161615]"
            >
              ← {prevLabel}
            </button>
            <button
              type="button"
              onClick={() => onSelectCase(nextCase)}
              className="rounded-md border border-[#DFDCD4] bg-white px-2.5 py-1 text-xs font-medium text-[#52504C] transition-colors hover:border-[#161615] hover:text-[#161615]"
            >
              {nextLabel} →
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CFCBC0] bg-white px-3 py-1.5 text-xs font-medium text-[#161615] transition-colors hover:bg-[#161615] hover:text-[#F7F6F2]"
          >
            <span>{closeLabel}</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Header + Screenshot stage */}
        <div className="border-b border-[#E2DFD7] bg-[#EFECE6]/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6C66]">
            <span className="font-mono uppercase tracking-wider">
              {activeCase.client} · {activeCase.year}
            </span>
            <span className="rounded-sm border border-[#DFDCD4] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#52504C]">
              {activeCase.metricBadge}
            </span>
          </div>

          <h2
            id="case-drawer-title"
            className="mt-2.5 text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#161615] sm:text-[1.75rem]"
          >
            {activeCase.title}
          </h2>

          {/* Main featured screenshot */}
          <div className="mt-5 overflow-hidden rounded-md border border-[#DFDCD4] bg-white p-2 shadow-2xs">
            <button
              type="button"
              onClick={() => setLightboxSrc(assetUrl(activeShot.src))}
              className="block w-full cursor-zoom-in overflow-hidden rounded-sm bg-[#EFECE6]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(activeShot.src)}
                alt={activeShot.caption}
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </button>
            <div className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1 text-xs text-[#6E6C66]">
              <span>{activeShot.caption}</span>
              <span className="shrink-0 font-mono text-[11px] text-[#827F78]">
                0{selectedScreen + 1}/0{activeCase.screens.length}
              </span>
            </div>
          </div>

          {/* All project screens grid */}
          {activeCase.screens.length > 1 && (
            <>
              <p className="mt-4 text-xs font-medium text-[#6E6C66]">
                {galleryTitle}
              </p>
              <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-5">
                {activeCase.screens.map((scr, idx) => (
                  <button
                    key={scr.src}
                    type="button"
                    onClick={() => setSelectedScreen(idx)}
                    className={`overflow-hidden rounded-sm border bg-white transition-all ${
                      idx === selectedScreen
                        ? "border-[#161615] ring-1 ring-[#161615]"
                        : "border-[#DFDCD4] opacity-65 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetUrl(scr.src)}
                      alt={scr.caption}
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Narrative body */}
        <div className="flex-1 space-y-8 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 border-b border-[#E2DFD7] pb-6 sm:grid-cols-3">
            {activeCase.outcomes.map((o) => (
              <div
                key={o.label}
                className="rounded-md border border-[#E2DFD7] bg-white p-4"
              >
                <p className="text-base font-semibold tracking-tight text-[#161615] sm:text-lg">
                  {o.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#6E6C66]">
                  {o.label}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#827F78]">
              {activeCase.problemTitle}
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.75] text-[#52504C]">
              {activeCase.problemBody}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#827F78]">
              {activeCase.stepsTitle}
            </h3>
            <ol className="mt-3 divide-y divide-[#E2DFD7] rounded-md border border-[#E2DFD7] bg-white">
              {activeCase.architectureSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3.5 p-4">
                  <span className="mt-0.5 shrink-0 font-mono text-xs font-medium text-[#827F78]">
                    0{i + 1}
                  </span>
                  <span className="text-[14.5px] leading-[1.68] text-[#161615]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-md border border-[#E2DFD7] bg-[#EFECE6]/70 p-5">
            <p className="font-mono text-[12px] text-[#52504C]">
              {activeCase.stackLine}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-md bg-[#161615] px-4 py-2.5 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#2E2D2A]"
              >
                <span>{discussCta} →</span>
              </a>
              {activeCase.liveUrl && activeCase.liveLabel && (
                <a
                  href={activeCase.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CFCBC0] bg-white px-4 py-2.5 text-sm font-medium text-[#161615] transition-colors hover:border-[#161615]"
                >
                  <span>{activeCase.liveLabel} ↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-60 flex cursor-zoom-out items-center justify-center bg-[#161615]/90 p-4 sm:p-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxSrc}
            alt={activeShot.caption}
            className="max-h-[90vh] max-w-[94vw] rounded-sm border border-white/15 object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
