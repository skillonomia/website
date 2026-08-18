// Next's offline font response hook loads CommonJS modules with `require`.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("node:path");

const displayFallback = path.join(
  process.cwd(),
  "node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
);
const monoFallback = path.join(
  process.cwd(),
  "node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2",
);

module.exports = {
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..1000&display=swap": `
    /* latin */
    @font-face {
      font-family: 'DM Sans';
      font-style: normal;
      font-weight: 100 1000;
      font-display: swap;
      src: local('DM Sans'), url(${displayFallback}) format('woff2');
    }
  `,
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap": `
    /* latin */
    @font-face {
      font-family: 'IBM Plex Mono';
      font-style: normal;
      font-weight: 400 600;
      font-display: swap;
      src: local('IBM Plex Mono'), url(${monoFallback}) format('woff2');
    }
  `,
};
