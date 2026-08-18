import { render, screen } from "@testing-library/react";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import LandingPage from "@/app/page";
import { metadata } from "@/app/layout";
import { ReadmeRenderer } from "@/app/docs/readme-renderer";

const root = process.cwd();
const repoUrl = "https://github.com/skillonomia/skillonomia";
const releaseUrl = `${repoUrl}/releases/tag/v1.0.0`;

function textAt(relativePath: string) {
  const absolutePath = path.join(root, relativePath);
  return existsSync(absolutePath) ? readFileSync(absolutePath, "utf8") : "";
}

describe("Skillonomia v1.0.0 public website contract", () => {
  it("publishes the real repository, release and installation paths", () => {
    render(<LandingPage />);

    expect(screen.getByRole("link", { name: /view source on github/i })).toHaveAttribute(
      "href",
      repoUrl,
    );
    expect(screen.getByRole("link", { name: /skillonomia v1\.0\.0 release/i })).toHaveAttribute(
      "href",
      releaseUrl,
    );
    expect(screen.getByText("npm install -g @skillonomia/cli")).toBeInTheDocument();
    expect(screen.getByText(/ghcr\.io\/skillonomia\/skillonomia@sha256:80f5f00a/i)).toBeInTheDocument();
  });

  it("exposes crawlable documentation and LLM discovery files", () => {
    const requiredPaths = [
      "app/docs/page.tsx",
      "app/robots.ts",
      "app/sitemap.ts",
      "content/README.md",
      "public/llms.txt",
      "public/llms-full.txt",
    ];

    for (const relativePath of requiredPaths) {
      expect(existsSync(path.join(root, relativePath)), `${relativePath} should exist`).toBe(true);
    }

    const llms = textAt("public/llms.txt");
    const llmsFull = textAt("public/llms-full.txt");
    const readme = textAt("content/README.md");
    expect(llms).toContain(repoUrl);
    expect(llms).toContain(releaseUrl);
    expect(llmsFull).toContain("@skillonomia/cli");
    expect(llmsFull).toContain("Apache-2.0");
    expect(llmsFull).toContain("independently confirms the Linux x86_64 binary and container paths only");
    expect(llmsFull).not.toContain("cross-platform");
    expect(createHash("sha256").update(readme).digest("hex")).toBe(
      "44c02c4942b3444f762a703265aa32a584b1314ab3d5ef60b45f3b0e01719fa5",
    );
  });

  it("uses the production canonical origin", () => {
    expect(metadata.metadataBase?.toString()).toBe("https://skillonomia.ai/");
    expect(metadata.alternates).toMatchObject({ canonical: "/" });
  });

  it("renders machine-readable software, source, install and FAQ entities", () => {
    const { container } = render(<LandingPage />);
    const scripts = [...container.querySelectorAll('script[type="application/ld+json"]')];
    const entities = scripts.flatMap((script) => {
      const value = JSON.parse(script.textContent ?? "{}");
      return Array.isArray(value["@graph"]) ? value["@graph"] : [value];
    });
    const types = entities.flatMap((entity) =>
      Array.isArray(entity["@type"]) ? entity["@type"] : [entity["@type"]],
    );

    expect(types).toEqual(
      expect.arrayContaining(["SoftwareApplication", "SoftwareSourceCode", "HowTo", "FAQPage"]),
    );
    expect(screen.getByText("Is Skillonomia a hosted registry service?")).toBeVisible();
    expect(
      screen.getByText(/No\. Skillonomia is self-hosted software; this website is public documentation/i),
    ).toBeVisible();
    expect(screen.getByText("What does verified mean?")).toBeVisible();
    expect(screen.getByText(/It records provenance, integrity, review, compatibility metadata/i)).toBeVisible();
  });

  it("renders canonical README anchors and source-relative links safely", () => {
    const { container } = render(
      <ReadmeRenderer
        markdown={[
          "## Supported platforms",
          "",
          "[API reference](docs/API.md)",
          "",
          "![Architecture](docs/architecture.png)",
          "",
          "[unsafe](javascript:alert(1))",
        ].join("\n")}
      />,
    );

    expect(screen.getByRole("heading", { name: "Supported platforms" })).toHaveAttribute(
      "id",
      "supported-platforms",
    );
    expect(screen.getByRole("link", { name: "API reference" })).toHaveAttribute(
      "href",
      "https://github.com/skillonomia/skillonomia/blob/1de63be92ab67de79b3888468bcf7fc89b4127d8/docs/API.md",
    );
    expect(screen.getByRole("img", { name: "Architecture" })).toHaveAttribute(
      "src",
      "https://raw.githubusercontent.com/skillonomia/skillonomia/1de63be92ab67de79b3888468bcf7fc89b4127d8/docs/architecture.png",
    );
    expect(container.querySelector('a[href^="javascript:"]')).toBeNull();
  });
});
