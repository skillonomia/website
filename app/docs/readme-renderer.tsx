import type { ComponentPropsWithoutRef } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { repositoryUrl, sourceSha } from "../lib/release";

const sourceBrowserRoot = `${repositoryUrl}/blob/${sourceSha}/`;
const sourceRawRoot = `https://raw.githubusercontent.com/skillonomia/skillonomia/${sourceSha}/`;

function readmeUrlTransform(url: string, key: string) {
  if (url.startsWith("#")) {
    return url;
  }

  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)) {
    return defaultUrlTransform(url);
  }

  const base = key === "src" ? sourceRawRoot : sourceBrowserRoot;
  return new URL(url.replace(/^\.\//, ""), base).toString();
}

type MarkdownElementProps<Tag extends "a" | "pre" | "table"> = ComponentPropsWithoutRef<Tag> & {
  node?: unknown;
};

function MarkdownLink({ href = "", children, node, ...props }: MarkdownElementProps<"a">) {
  void node;
  const external = /^https?:\/\//i.test(href);

  return (
    <a
      {...props}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function MarkdownPre({ node, ...props }: MarkdownElementProps<"pre">) {
  void node;
  return <pre {...props} tabIndex={0} aria-label="Scrollable code block" />;
}

function MarkdownTable({ children, node, ...props }: MarkdownElementProps<"table">) {
  void node;
  return (
    <div className="docs-table-wrap" tabIndex={0} role="region" aria-label="Scrollable data table">
      <table {...props}>{children}</table>
    </div>
  );
}

export function ReadmeRenderer({ markdown }: { markdown: string }) {
  return (
    <div className="readme-content">
      <ReactMarkdown
        components={{ a: MarkdownLink, pre: MarkdownPre, table: MarkdownTable }}
        rehypePlugins={[rehypeSlug]}
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={readmeUrlTransform}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
