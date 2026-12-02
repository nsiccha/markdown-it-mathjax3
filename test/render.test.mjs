import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import MarkdownIt from "markdown-it";
import mathjax3 from "../dist/index.js";

test("embeddable inline and display math retain SVG case and accessibility", () => {
  const md = new MarkdownIt().use(mathjax3);
  const html = md.render("Inline $x^2$.\n\n$$\nx^2 + y^2 = z^2\n$$");
  assert.equal((html.match(/<mjx-container\b/g) || []).length, 2);
  assert.doesNotMatch(html, /<(?:style|script)\b|\bviewbox=/);
  assert.equal((html.match(/\bviewBox=/g) || []).length, 2);
  assert.match(html, /<mjx-container[^>]*display="true"/);
  assert.match(
    html,
    /<mjx-assistive-mml[^>]*style="[^"]*clip: rect\(1px, 1px, 1px, 1px\)/,
  );
  assert.match(
    html,
    /<math[^>]*xmlns="http:\/\/www.w3.org\/1998\/Math\/MathML"/,
  );
});

test("restores TeX and SVG options without leaking across MarkdownIt instances", () => {
  const first = new MarkdownIt().use(mathjax3, {
    tex: { macros: { RR: "\\mathbb{R}" } },
    svg: { scale: 1.5 },
  });
  const second = new MarkdownIt().use(mathjax3, {
    tex: { macros: { RR: "\\mathbb{C}" } },
  });
  assert.match(first.render("$\\RR$"), /<mi[^>]*>R<\/mi>/);
  assert.match(first.render("$\\RR$"), /font-size: 150%/);
  assert.match(second.render("$\\RR$"), /<mi[^>]*>C<\/mi>/);
  assert.match(first.render("$\\RR$"), /<mi[^>]*>R<\/mi>/);
  assert.doesNotMatch(first.render("$\\RR$"), /mathcolor="red"|<merror/);
});

test("continues to render XyJaX diagrams with inline styles", () => {
  const html = new MarkdownIt()
    .use(mathjax3)
    .render("$$\\xymatrix{ A \\ar[r] & B }$$");
  assert.match(html, /data-mml-node="xypic"/);
  assert.doesNotMatch(html, /mathcolor="red"|data-mjx-error|<merror|<style\b/);
  assert.match(html, /stroke-width/);
});

test("CommonJS consumers retain the same options API", () => {
  const html = execFileSync(
    process.execPath,
    [
      "-e",
      String.raw`
    const md = require("markdown-it")().use(require("./dist/index.cjs"), {
      tex: { macros: { RR: "\\mathbb{R}" } }
    });
    process.stdout.write(md.render("$\\RR$"));
  `,
    ],
    { encoding: "utf8", timeout: 10000 },
  );
  assert.match(html, /<mi[^>]*>R<\/mi>/);
  assert.doesNotMatch(html, /<style\b|mathcolor="red"/);
});
