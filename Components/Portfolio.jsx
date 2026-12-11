"use client";

// Portfolio shell: the carousel is the whole homepage. This adds the personal
// layer around it — name, About and Contact sheets. It all lives OUTSIDE the
// carousel's mount element so it never interferes with wheel/drag handling.
import React, { useEffect, useState } from "react";
import CarouselSection from "./CarouselSection";
import { SITE } from "@/lib/site";
import { THEME } from "@/lib/carousel/config";

const linkClass =
  "fixed z-40 text-white text-sm whitespace-nowrap mix-blend-exclusion cursor-pointer bg-transparent border-0 p-0";

const Portfolio = () => {
  const [panel, setPanel] = useState(null); // null | "about" | "contact"
  const [fallback, setFallback] = useState(false); // no WebGL -> plain list, no overlay nav

  useEffect(() => {
    if (!panel) return;
    const onKey = (e) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  return (
    <>
      <CarouselSection onFallback={setFallback} />

      {/* name + About/Contact, on every screen size */}
      {!fallback && <div>
        <div
          className="fixed z-40 text-white text-sm mix-blend-exclusion pointer-events-none"
          style={{ top: "2vh", left: "4vw" }}
        >
          {SITE.name}
        </div>
        <button
          type="button"
          className={linkClass}
          style={{ bottom: "3vh", left: "4vw" }}
          onClick={() => setPanel("about")}
        >
          About
        </button>
        <button
          type="button"
          className={linkClass}
          style={{ bottom: "3vh", right: "4vw" }}
          onClick={() => setPanel("contact")}
        >
          Contact
        </button>
      </div>}

      {panel && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto sheet-enter"
          style={{ background: THEME.bg, color: THEME.text }}
          role="dialog"
          aria-modal="true"
          aria-label={panel === "about" ? "About" : "Contact"}
        >
          <div className="min-h-full max-w-3xl mx-auto px-8 py-24 flex flex-col justify-center">
            <button
              type="button"
              onClick={() => setPanel(null)}
              className="fixed top-6 right-8 text-sm cursor-pointer"
              aria-label="Close"
            >
              Close
            </button>

            {panel === "about" ? (
              <>
                <p className="text-sm opacity-50">{SITE.role}</p>
                <h1 className="mt-2 text-5xl leading-tight">{SITE.name}</h1>
                <div className="mt-10 space-y-5 text-xl leading-relaxed opacity-80">
                  {SITE.about.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPanel("contact")}
                  className="mt-12 self-start text-sm underline underline-offset-4 cursor-pointer"
                >
                  Get in touch
                </button>
              </>
            ) : (
              <>
                <p className="text-sm opacity-50">Contact</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 text-4xl sm:text-5xl leading-tight break-all underline underline-offset-8 decoration-black/20 hover:decoration-black transition"
                >
                  {SITE.email}
                </a>
                <ul className="mt-12 space-y-3 text-xl">
                  {SITE.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline underline-offset-4"
                      >
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Portfolio;
