"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const lifecycleStages = [
  { number: "01", label: "Capture", detail: "From a real workflow" },
  { number: "02", label: "Review", detail: "With human judgment" },
  { number: "03", label: "Assign", detail: "To the right agent" },
  { number: "04", label: "Observe", detail: "At runtime" },
  { number: "05", label: "Improve", detail: "From the evidence" },
];

export function CapabilityNarrative() {
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    scene.dataset.motion = "ready";

    const context = gsap.context(() => {
      gsap.set("[data-scene='mechanism']", { autoAlpha: 0, y: 40 });
      gsap.set("[data-meridian='mechanism']", {
        autoAlpha: 0,
        scale: 0.9,
        transformOrigin: "50% 50%",
      });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to("[data-scene='vision']", { autoAlpha: 0, y: -48, duration: 0.34 }, 0.1)
        .to(
          "[data-meridian='atlas']",
          { autoAlpha: 0, scale: 0.86, duration: 0.3, transformOrigin: "50% 50%" },
          0.14,
        )
        .to(
          "[data-meridian='mechanism']",
          { autoAlpha: 1, scale: 1, duration: 0.34 },
          0.34,
        )
        .to(
          "[data-scene='mechanism']",
          { autoAlpha: 1, y: 0, duration: 0.34 },
          0.39,
        )
        .fromTo(
          "[data-lifecycle-stage]",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, stagger: 0.055, duration: 0.25 },
          0.52,
        );
    }, scene);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
      delete scene.dataset.motion;
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      className="narrative-shell"
      id="capability"
      aria-labelledby="hero-title"
    >
      <div className="narrative-stage">
        <div className="scene-coordinate-grid" aria-hidden="true" />

        <div className="scene-copy scene-copy--vision" data-scene="vision">
          <p className="eyebrow">
            <span>01</span> Command Atlas / Vision
          </p>
          <h1 id="hero-title">
            What if everything your best agent learned could travel?
          </h1>
          <p className="hero-support">
            Build capabilities from real agent workflows. Verify them. Share them.
            Assign them to any agent. See what was actually used and what happened next.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#owner-console">
              Enter the Owner Console
              <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#lifecycle">
              Trace the lifecycle <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="capability-meridian" aria-hidden="true">
          <svg
            className="meridian-svg"
            viewBox="0 0 760 760"
            role="presentation"
            preserveAspectRatio="xMidYMid meet"
          >
            <g data-meridian="atlas">
              <path
                className="meridian-rail meridian-rail--quiet"
                d="M108 650 C156 506 102 342 246 190 C348 82 540 82 650 190"
              />
              <path
                className="meridian-rail meridian-rail--active"
                d="M108 650 C156 506 102 342 246 190 C348 82 540 82 650 190"
              />
              <g className="atlas-node atlas-node--one">
                <circle cx="133" cy="520" r="6" />
                <path d="M133 520 L72 520" />
              </g>
              <g className="atlas-node atlas-node--two">
                <circle cx="218" cy="226" r="6" />
                <path d="M218 226 L164 178" />
              </g>
              <g className="atlas-node atlas-node--core">
                <circle cx="487" cy="115" r="11" />
                <circle cx="487" cy="115" r="22" />
                <path d="M487 115 L554 110" />
              </g>
              <text x="68" y="548">WORKFLOW / OBSERVED</text>
              <text x="100" y="164">PATTERN / REVIEWED</text>
              <text className="svg-label-active" x="564" y="115">CAPABILITY / PORTABLE</text>
            </g>

            <g data-meridian="mechanism">
              <path className="mechanism-guide" d="M84 380 L676 380" />
              <path className="mechanism-active" d="M84 380 L676 380" />
              {[84, 232, 380, 528, 676].map((x, index) => (
                <g key={x}>
                  <circle className="mechanism-node" cx={x} cy="380" r="8" />
                  <text x={x - 9} y="422">0{index + 1}</text>
                </g>
              ))}
            </g>
          </svg>

          <div className="capability-stamp">
            <span>CAPABILITY</span>
            <strong>chargeback.evidence</strong>
            <span>VERIFIED / v1.4.0</span>
          </div>
        </div>

        <div
          className="scene-copy scene-copy--mechanism"
          data-scene="mechanism"
          id="lifecycle"
        >
          <p className="eyebrow">
            <span>02</span> Control Plane / Mechanism
          </p>
          <h2>One capability. Every handoff visible.</h2>
          <ol className="lifecycle" data-testid="capability-lifecycle">
            {lifecycleStages.map((stage) => (
              <li key={stage.label} data-lifecycle-stage>
                <span className="lifecycle-index">{stage.number}</span>
                <strong>{stage.label}</strong>
                <span>{stage.detail}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="scene-progress" aria-hidden="true">
          SCROLL TO RESOLVE <span />
        </p>
      </div>
    </section>
  );
}
