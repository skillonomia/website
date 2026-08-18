import Image from "next/image";
import { CapabilityNarrative } from "./components/capability-narrative";
import { OwnerConsole } from "./components/owner-console";

export default function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <div className="header-inner page-shell">
          <a className="brand" href="#top" aria-label="Skillonomia home">
            <Image
              className="brand-wordmark-image"
              src="/brand/skillonomia-wordmark.svg"
              alt=""
              width={2208}
              height={268}
              priority
              unoptimized
            />
          </a>
          <nav className="primary-nav" aria-label="Primary navigation">
            <a href="#capability">Atlas</a>
            <a href="#lifecycle">Lifecycle</a>
            <a href="#owner-console">Proof</a>
          </nav>
          <a className="header-action" href="#owner-console">
            Open console <span aria-hidden="true">↘</span>
          </a>
        </div>
      </header>

      <main id="main-content">
        <CapabilityNarrative />

        <section className="future-rail" aria-labelledby="future-title">
          <div className="page-shell future-inner">
            <p className="future-status" id="future-title">Future — not shipped</p>
            <p className="future-copy">
              Discovery <span aria-hidden="true">/</span> Exchange <span aria-hidden="true">/</span> Sales
            </p>
            <p>Possible paths for verified capabilities. Not product claims.</p>
          </div>
        </section>

        <OwnerConsole />
      </main>
    </>
  );
}
