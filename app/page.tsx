import Image from "next/image";
import { CapabilityNarrative } from "./components/capability-narrative";
import { OwnerConsole } from "./components/owner-console";
import {
  frozenSourceSha,
  ghcrDigestRef,
  ghcrImage,
  installCommand,
  releaseUrl,
  repositoryUrl,
  sourceCommitUrl,
  sourceSha,
} from "./lib/release";

const faqItems = [
  {
    question: "Is Skillonomia a hosted registry service?",
    answer: "No. Skillonomia is self-hosted software; this website is public documentation and the Owner Console is illustrative.",
  },
  {
    question: "What does verified mean?",
    answer: "It records provenance, integrity, review, compatibility metadata, and adoption evidence. It is not a claim that a package is safe to run.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Skillonomia",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux x86_64",
      softwareVersion: "1.0.0",
      license: "Apache-2.0",
      downloadUrl: releaseUrl,
      installUrl: repositoryUrl,
      description: "Self-hosted software for verified skill packages, their lifecycle, and recorded adoption evidence.",
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Skillonomia source code",
      codeRepository: repositoryUrl,
      codeSampleType: "TypeScript",
      license: "Apache-2.0",
      version: "1.0.0",
      programmingLanguage: "TypeScript",
      targetProduct: { "@type": "SoftwareApplication", name: "Skillonomia" },
    },
    {
      "@type": "HowTo",
      name: "Install Skillonomia v1.0.0",
      description: "Install the published CLI or use the immutable container image for a self-hosted local deployment.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Install the CLI", text: installCommand },
        { "@type": "HowToStep", position: 2, name: "Read the release documentation", url: "https://skillonomia.ai/docs/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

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
            <a href="#release">Release</a>
            <a href="/docs/">Docs</a>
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

        <section className="release-section" id="release" aria-labelledby="release-title">
          <div className="page-shell release-shell">
            <div className="release-heading">
              <p className="eyebrow"><span>R1</span> Public release / v1.0.0</p>
              <h2 id="release-title">Run the registry on your side of the line.</h2>
              <p>
                Skillonomia is self-hosted software, not a hosted registry service. The Owner Console below is an illustrative state, not a live console.
              </p>
              <div className="release-actions">
                <a className="button button--primary" href="/docs/">Read full documentation <span aria-hidden="true">↘</span></a>
                <a className="text-link" href={repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub">View source on GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="release-ledger" aria-label="Release v1.0.0 details">
              <div className="release-ledger-head">
                <span>RELEASE / STABLE</span>
                <a href={releaseUrl} target="_blank" rel="noopener noreferrer" aria-label="Skillonomia v1.0.0 release">Skillonomia v1.0.0 release <span aria-hidden="true">↗</span></a>
              </div>
              <dl>
                <div><dt>npm / latest</dt><dd><code>@skillonomia/cli@1.0.0</code></dd></div>
                <div><dt>install</dt><dd><code>{installCommand}</code></dd></div>
                <div><dt>container tag</dt><dd><code>{ghcrImage}</code></dd></div>
                <div><dt>immutable image</dt><dd><code>{ghcrDigestRef}</code></dd></div>
                <div><dt>release assets</dt><dd><a href={releaseUrl} target="_blank" rel="noopener noreferrer">Linux x86_64 binary + checksums <span aria-hidden="true">↗</span></a></dd></div>
                <div><dt>public source</dt><dd><a href={sourceCommitUrl} target="_blank" rel="noopener noreferrer"><code>{sourceSha.slice(0, 12)}</code> <span aria-hidden="true">↗</span></a></dd></div>
                <div><dt>frozen lineage</dt><dd><code>{frozenSourceSha.slice(0, 12)}</code></dd></div>
              </dl>
              <p className="release-note">This site independently confirms the Linux x86_64 binary and container paths only. See the canonical README for its scoped platform notes; this page makes no additional macOS or Windows support claim.</p>
            </div>
          </div>
        </section>

        <section className="faq-section" aria-labelledby="faq-title">
          <div className="page-shell faq-shell">
            <div className="faq-heading">
              <p className="eyebrow"><span>Q2</span> Boundaries / direct answers</p>
              <h2 id="faq-title">What the release means — and what it does not.</h2>
            </div>
            <dl className="faq-list">
              {faqItems.map(({ question, answer }) => (
                <div key={question}>
                  <dt>{question}</dt>
                  <dd>{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <OwnerConsole />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
