import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ReadmeRenderer } from "./readme-renderer";
import { releaseUrl, repositoryUrl, siteUrl } from "../lib/release";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Canonical Skillonomia v1.0.0 documentation for the self-hosted verified skill package registry.",
  alternates: { canonical: "/docs/" },
  openGraph: { url: `${siteUrl}/docs/`, title: "Skillonomia documentation" },
};

export default function DocsPage() {
  const readme = readFileSync(path.join(process.cwd(), "content", "README.md"), "utf8");

  return (
    <main className="docs-page" id="main-content">
      <header className="docs-header">
        <div className="page-shell docs-header-inner">
          <Link className="brand" href="/" aria-label="Skillonomia home">
            <span className="docs-wordmark">SKILLONOMIA</span>
          </Link>
          <nav className="docs-nav" aria-label="Documentation navigation">
            <Link href="/">Home</Link>
            <a href={repositoryUrl} target="_blank" rel="noopener noreferrer">Source</a>
            <a href={releaseUrl} target="_blank" rel="noopener noreferrer">Release v1.0.0</a>
          </nav>
        </div>
      </header>
      <section className="docs-intro page-shell" aria-labelledby="docs-title">
        <p className="eyebrow"><span>DOC</span> Canonical release documentation</p>
        <h1 id="docs-title">Skillonomia v1.0.0</h1>
        <p>This is the frozen, complete README for the public v1.0.0 release. It describes self-hosted software, not a hosted registry service.</p>
      </section>
      <article className="docs-article page-shell" aria-label="Skillonomia README">
        <ReadmeRenderer markdown={readme} />
      </article>
    </main>
  );
}
