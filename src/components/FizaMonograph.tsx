"use client";

import React, { useState } from "react";
import {
  ADVISORY_PILLARS,
  CAREER_CHAPTERS,
  GLOBAL_RECOGNITION,
  PUBLISHED_ARCHIVE,
  VERBATIM_VOICES,
} from "@/data/monograph";

export function FizaMonograph() {
  const [openId, setOpenId] = useState<string>("ora-global");
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  const activeVoice = VERBATIM_VOICES[quoteIdx] ?? VERBATIM_VOICES[0];

  return (
    <div className="min-h-screen bg-[#fcfbf8] text-[#161513]">
      {/* WARM SUNLIT NAVIGATION */}
      <header className="sticky top-0 z-30 border-b border-[#ebe5da] bg-[#fcfbf8]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1260px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            className="text-[15px] font-medium tracking-[-0.015em] text-[#161513] transition-opacity hover:opacity-65"
          >
            Fiza Farhan
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
            {[
              { label: "Ethos", href: "#ethos" },
              { label: "Mandate", href: "#mandate" },
              { label: "Journey", href: "#journey" },
              { label: "Writing", href: "#writing" },
              { label: "Office", href: "#office" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-normal text-[#615b52] transition-colors hover:text-[#161513]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* COVER SPREAD — FROM PROBLEMS TO POSSIBILITIES */}
        <section className="mx-auto max-w-[1260px] px-6 pb-20 pt-14 sm:px-10 lg:px-14 lg:pb-24 lg:pt-18">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:min-h-[580px] lg:py-4">
              <div>
                <p className="text-[13px] font-normal text-[#8f6724]">
                  From Problems to Possibilities · Lahore · London · Geneva
                </p>

                <h1 className="mt-7 font-solar text-[56px] font-normal leading-[1.02] tracking-[-0.025em] text-[#161513] sm:text-[72px] lg:text-[84px]">
                  Fiza
                  <br />
                  Farhan
                </h1>

                <p className="mt-9 max-w-[475px] text-[17px] font-light leading-[1.72] text-[#3f3b35]">
                  Founder and Chief Executive of ORA Global Development
                  Advisors, Member of the UN Secretary-General’s High-Level
                  Panel on Women’s Economic Empowerment, and two-time Forbes 30
                  Under 30 social entrepreneur.
                </p>
              </div>

              <div className="mt-14 border-t border-[#e5dfd3] pt-7 lg:mt-0">
                <div className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[13px] text-[#161513]">
                  <a
                    href="#ethos"
                    className="inline-flex items-center gap-2 border-b border-[#161513] pb-1 transition-opacity hover:opacity-65"
                  >
                    <span>Read profile</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#writing"
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#615b52] transition-colors hover:border-[#161513] hover:text-[#161513]"
                  >
                    <span>Op-eds &amp; archive</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://ora-gda.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-[#615b52] transition-colors hover:border-[#161513] hover:text-[#161513]"
                  >
                    <span>ORA Global</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:col-start-8">
              <div className="overflow-hidden bg-[#f1ebe0]">
                <img
                  src="/images/solar-plinth.jpg"
                  alt="Warm golden-hour light falling across a sculpted sandstone plinth holding a draped natural ivory scarf, a dark bronze geometric object, and a blank cotton-paper book"
                  className="aspect-[3/4] w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[12px] text-[#756e64]">
                <span>Solar light, grassroots enterprise &amp; diplomacy</span>
                <span>Folio I</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* GLOBAL RECOGNITION BAND */}
        <section
          aria-label="Global recognition and press"
          className="border-y border-[#e7e0d4] bg-[#f5f0e7]"
        >
          <div className="mx-auto flex max-w-[1260px] flex-col gap-5 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
            <span className="shrink-0 text-[12px] text-[#726a5e]">
              Recognized &amp; published
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {GLOBAL_RECOGNITION.map((name) => (
                <span
                  key={name}
                  className="font-solar text-[18px] font-normal text-[#2b2722]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ETHOS & NARRATIVE BIOGRAPHY */}
        <section
          id="ethos"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-solar text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#161513] sm:text-[46px]">
                  Problems to
                  <br />
                  Possibilities
                </h2>
                <p className="mt-5 max-w-[260px] text-[14px] font-light leading-[1.72] text-[#665f55]">
                  Bridging off-grid rural villages and international policy
                  tables through financially self-sustaining social enterprise.
                </p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:col-start-6">
              <p className="font-solar text-[23px] font-normal leading-[1.54] tracking-[-0.01em] text-[#161513] sm:text-[25px]">
                Social entrepreneurship, in Fiza Farhan’s vocabulary, is never
                charity disguised as business—it is the disciplined work of
                turning structural gaps into enterprises owned by the people
                closest to the problem.
              </p>

              <div className="space-y-6 text-[16px] font-light leading-[1.82] text-[#3e3a34]">
                <p>
                  Educated at the Lahore University of Management Sciences
                  (LUMS) and Warwick Business School in the United Kingdom, she
                  co-founded{" "}
                  <strong className="font-medium text-[#161513]">
                    Buksh Foundation
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[#161513]">
                    Buksh Energy
                  </strong>{" "}
                  in 2009 at a moment when conventional microfinance models were
                  faltering—insisting from day one on sustainable enterprises
                  rather than short-term client counts.
                </p>

                <p>
                  Through the flagship{" "}
                  <strong className="font-medium text-[#161513]">
                    Lighting a Million Lives
                  </strong>{" "}
                  initiative, she identified off-grid energy poverty as the
                  defining barrier to rural livelihoods, training village women
                  — celebrated as <em>Roshna Bibis</em> — to operate community
                  solar charging stations. That work earned her placement on{" "}
                  <em>Forbes</em> 30 Under 30 twice (2015 and 2016) and
                  recognition by the World Energy Council.
                </p>

                <p>
                  In 2016, she was appointed to the{" "}
                  <strong className="font-medium text-[#161513]">
                    UN Secretary-General’s High-Level Panel on Women’s Economic
                    Empowerment
                  </strong>
                  , carrying lived grassroots lessons directly into global
                  development policy. Today, as Founder and Chief Executive of{" "}
                  <strong className="font-medium text-[#161513]">
                    ORA Global Development Advisors
                  </strong>
                  , she advises governments, multilateral agencies, and private
                  capital on multi-sectorial partnerships, climate-smart
                  agriculture, and skilling young entrepreneurs for Pakistan’s
                  evolving green economy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MONOCHROME SOLAR LIGHT & DIPLOMACY DIPTYCH */}
        <section className="bg-[#f4efe7] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              <figure>
                <div className="overflow-hidden bg-[#e8e1d5]">
                  <img
                    src="/images/sunbeam-colonnade.jpg"
                    alt="Monochrome photograph of late-afternoon sunbeams illuminating a carved South Asian sandstone colonnade and stone courtyard"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#ded6c8] pt-3.5 text-[12.5px] leading-relaxed text-[#60594f]">
                  <span className="font-medium text-[#161513]">
                    Plate I — Light &amp; Ownership
                  </span>
                  <span>
                    From rural solar micro-grids and Roshna Bibis to resilient
                    community-owned clean energy across Pakistan.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden bg-[#e8e1d5]">
                  <img
                    src="/images/briefing-folios.jpg"
                    alt="Monochrome overhead still life of stacked blank deckle-edge cotton briefing papers and a minimalist black architectural pen on dark slate"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#ded6c8] pt-3.5 text-[12.5px] leading-relaxed text-[#60594f]">
                  <span className="font-medium text-[#161513]">
                    Plate II — Policy &amp; Partnership
                  </span>
                  <span>
                    Advising governments, United Nations bodies, and private
                    enterprises on win-win development architecture.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* FOUR PILLARS OF ADVISORY MANDATE */}
        <section
          id="mandate"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-solar text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#161513] sm:text-[46px]">
                Advisory
                <br />
                Mandate
              </h2>
              <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.72] text-[#665f55]">
                Four interconnected practice areas shaping ORA Global
                Development Advisors’ work across public and private sectors.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {ADVISORY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t border-[#e5dfd3] py-6"
                  >
                    <p className="text-[12px] text-[#8f6724]">{pillar.focus}</p>
                    <h3 className="mt-1.5 font-solar text-[22px] font-normal text-[#161513]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] font-light leading-[1.72] text-[#534d44]">
                      {pillar.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DEEP OBSIDIAN & SOLAR OCHRE VERBATIM QUOTE PLATE */}
        <section className="bg-[#141517] py-28 text-[#f7f5f0] lg:py-36">
          <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <span className="text-[13px] font-light text-[#d2ab67]">
                In Her Own Words — {activeVoice.theme}
              </span>

              <div
                className="flex items-center gap-6"
                role="tablist"
                aria-label="Selected quotes"
              >
                {VERBATIM_VOICES.map((item, idx) => {
                  const selected = idx === quoteIdx;
                  return (
                    <button
                      key={item.numeral}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setQuoteIdx(idx)}
                      className={`pb-1 font-solar text-[19px] transition-colors ${
                        selected
                          ? "border-b border-[#d2ab67] text-white"
                          : "border-b border-transparent text-[#85827b] hover:text-[#e2ded5]"
                      }`}
                    >
                      {item.numeral}
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="mt-12 lg:mt-16">
              <p className="font-solar text-[30px] font-light leading-[1.28] tracking-[-0.015em] text-white sm:text-[40px] lg:text-[46px]">
                “{activeVoice.quote}”
              </p>
              <footer className="mt-10 text-[14px] font-light text-[#b7b1a5]">
                — Fiza Farhan · {activeVoice.citation}
              </footer>
            </blockquote>
          </div>
        </section>

        {/* CAREER JOURNEY LEDGER */}
        <section
          id="journey"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
            <h2 className="font-solar text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#161513] sm:text-[46px]">
              Journey &amp; Institutions
            </h2>
            <p className="text-[13px] text-[#756e64]">
              Select any chapter for archival detail
            </p>
          </div>

          <div className="divide-y divide-[#e5dfd3] border-y border-[#e5dfd3]">
            {CAREER_CHAPTERS.map((chapter) => {
              const isOpen = openId === chapter.id;
              return (
                <div key={chapter.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : chapter.id)}
                    className="group grid w-full grid-cols-12 items-baseline gap-4 py-6 text-left transition-colors hover:bg-[#f6f1e9]"
                  >
                    <span className="col-span-4 text-[13px] text-[#756e64] sm:col-span-3 lg:col-span-2">
                      {chapter.period}
                    </span>

                    <span className="col-span-7 font-solar text-[22px] font-normal leading-tight text-[#161513] sm:col-span-5 lg:col-span-4 sm:text-[25px]">
                      {chapter.organization}
                    </span>

                    <span className="col-span-10 col-start-1 text-[14px] text-[#46413a] sm:col-span-3 sm:col-start-auto lg:col-span-3">
                      {chapter.role}
                    </span>

                    <span className="hidden whitespace-nowrap text-right text-[13px] text-[#756e64] lg:col-span-2 lg:block">
                      {chapter.place.split(" · ")[0]}
                    </span>

                    <span
                      aria-hidden="true"
                      className="col-span-1 col-start-12 row-start-1 text-right text-[18px] font-light text-[#756e64] transition-colors group-hover:text-[#161513] sm:row-start-auto"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-12 pb-7 pt-1">
                      <div className="col-span-12 sm:col-span-9 sm:col-start-4 lg:col-span-8 lg:col-start-3">
                        <p className="max-w-2xl text-[15px] font-light leading-[1.78] text-[#46413a]">
                          {chapter.note}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* WRITING & PRESS ARCHIVE */}
        <section
          id="writing"
          className="border-t border-[#e7e0d4] bg-white py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-solar text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#161513] sm:text-[46px]">
                  Writing &amp;
                  <br />
                  Archive
                </h2>
                <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.72] text-[#665f55]">
                  Published op-eds on the green economy, UN Women announcements,
                  Forbes listings, and international profiles.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#e5dfd3] border-t border-[#e5dfd3]">
                  {PUBLISHED_ARCHIVE.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-[#faf8f4]"
                    >
                      <span className="col-span-2 text-[13px] text-[#756e64] sm:col-span-1">
                        {item.year}
                      </span>
                      <span className="col-span-9 text-[13.5px] font-medium text-[#161513] sm:col-span-3">
                        {item.outlet}
                      </span>
                      <span className="col-span-11 col-start-1 text-[15px] font-light text-[#46413a] transition-colors group-hover:text-[#161513] sm:col-span-7 sm:col-start-auto">
                        {item.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="col-span-1 col-start-12 row-start-1 text-right text-[14px] text-[#756e64] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#161513] sm:row-start-auto"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CORRESPONDENCE FOOTER */}
      <footer
        id="office"
        className="border-t border-[#e5dfd3] bg-[#f5f0e7] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-solar text-[36px] font-normal leading-[1.08] text-[#161513] sm:text-[42px]">
                Correspondence
              </h2>
              <p className="mt-4 max-w-sm text-[15px] font-light leading-[1.72] text-[#595249]">
                For strategic advisory, multilateral partnerships, speaking
                invitations, or editorial correspondence via ORA Global.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="divide-y divide-[#ded6c8] border-t border-[#ded6c8]">
                {[
                  {
                    label: "ORA Global Development Advisors",
                    detail: "ora-gda.com",
                    href: "https://ora-gda.com/",
                  },
                  {
                    label: "The Express Tribune Columns",
                    detail: "tribune.com.pk/author/6007/fiza-farhan",
                    href: "https://tribune.com.pk/author/6007/fiza-farhan",
                  },
                  {
                    label: "Forbes Profile",
                    detail: "forbes.com/profile/fiza-farhan",
                    href: "https://www.forbes.com/profile/fiza-farhan/",
                  },
                  {
                    label: "X (Twitter)",
                    detail: "@Fiza_Farhan",
                    href: "https://x.com/Fiza_Farhan",
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4 text-[14px] transition-colors hover:text-[#161513]"
                  >
                    <span className="font-medium text-[#161513]">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-2 text-[13px] font-light text-[#665f55] group-hover:text-[#161513]">
                      <span>{link.detail}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[#ded6c8] pt-8 text-[12px] text-[#756e64] sm:flex-row sm:items-center">
            <span>Fiza Farhan</span>
            <span>Lahore · London · Geneva</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
