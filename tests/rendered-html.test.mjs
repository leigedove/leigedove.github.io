import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${pathname}-${process.pid}-${Date.now()}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the compact homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(
    html,
    /<title>Lei Ge \(雷鸽\) — Scientific AI × Computational Fashion/,
  );
  assert.match(html, /Lei Ge \(雷鸽\)/);
  assert.match(html, /Postdoctoral Research Associate in AI for Materials Science/);
  assert.match(html, /80% FTE/);
  assert.match(html, /20% FTE/);
  assert.match(html, /passed my viva with no corrections/);
  assert.match(html, /LLM alignment and interpretability/);
  assert.match(html, /LLM agents for scientific discovery/);
  assert.match(html, /Research highlights/);
  assert.match(html, /Selected publications/);
  assert.match(html, /Computational fashion/);
  assert.match(html, /Deep Matters: Foundations/);
  assert.match(html, /10 recent updates/);
  assert.match(html, /gave a keynote at AIMET in Mechelen/);
  assert.match(html, /Elicitation Matters was accepted as a poster/);
  assert.match(html, /26 Nov 2026/);
  assert.match(html, /11 Oct 2026/);
  assert.match(html, /doi\.org\/10\.1002\/advs\.78012/);
  assert.match(html, /spotlight presentation at the NeurIPS AI for Science Workshop/);
  assert.match(html, /29 Sep 2026/);
  assert.match(html, /6 May 2026/);
  assert.match(html, /14 Jan 2026/);
  assert.match(html, /7 Dec 2025/);
  assert.match(html, /6 Nov 2025/);
  assert.match(html, /14 Oct 2025/);
  assert.doesNotMatch(html, /\/\/ keynote|\/\/ oral|\/\/ poster/);
  assert.match(html, /projects\/llm-surrogate\.png/);
  assert.equal(
    (html.match(/class="paper-id"/g) || []).length,
    4,
    "Homepage should show four selected publications",
  );
  assert.ok(
    html.indexOf("29 Sep 2026") < html.indexOf("Research highlights"),
    "News should appear before research highlights",
  );
  assert.ok(
    html.indexOf("Research highlights") < html.indexOf("Selected publications"),
    "Research highlights should appear before selected publications",
  );
});

test("server-renders all dedicated profile pages", async () => {
  const routes = [
    ["/projects", /Scientific AI/],
    ["/publications", /Talks &amp; posters/],
    ["/cv", /Selected research/],
    ["/life", /I&#x27;m a Dive Master\./],
  ];

  for (const [pathname, expected] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, expected);
    if (pathname === "/projects") {
      assert.match(html, /projects\/llm-surrogate\.png/);
      assert.match(html, /View paper/);
      assert.match(
        html,
        /researchgate\.net\/publication\/378395439_Review_of_digital_pattern-making_technology_in_garment_production/,
      );
    }
    if (pathname === "/cv") {
      assert.match(html, /Structured Knowledge, Surrogate Beliefs/);
      assert.match(html, /Co-supervised three MSc projects/);
      assert.match(html, /\/Lei-Ge-CV\.pdf/);
      assert.match(html, /Lee Family Scholarship/);
      assert.match(html, /Istituto Marangoni · Milan, Italy/);
      assert.match(html, /Journal reviewer/);
      assert.match(html, /Reviewer for.*Communications Materials/);
      assert.doesNotMatch(html, /Associated outputs/);
      assert.match(
        html,
        /researchgate\.net\/publication\/378395439_Review_of_digital_pattern-making_technology_in_garment_production/,
      );
    }
    if (pathname === "/publications") {
      assert.match(html, /Verification in the Age of AI Scientists/);
      assert.match(html, /Talking to Your Microstructure/);
      assert.match(html, /Textile Research Journal, 93\(11–12\), 2833–2848/);
    }
    if (pathname === "/life") {
      assert.match(html, /Open water/);
      assert.match(html, /Dive days/);
      assert.match(html, /Barracuda/);
      assert.match(html, /Sea turtle/);
      assert.match(html, /life\/barracuda-cropped\.jpg/);
      assert.match(html, /life\/sea-turtle-cropped\.jpg/);
      assert.match(html, /Creative practice/);
      assert.match(html, /life\/garment-main\.png/);
      assert.match(html, /life\/buttercream-cake\.jpg/);
      assert.doesNotMatch(html, /form-study|material-detail|dressmaking\.jpg/);
      assert.match(html, /life\/calligraphy\.jpg/);
      assert.doesNotMatch(html, /line-study\.jpg|painting\.jpg/);
    }
    assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  }
});
