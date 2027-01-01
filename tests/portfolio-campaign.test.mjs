import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { commercialServices, projects, projectTypes, topicContactUrl, resumePdf, profile } from "../src/lib/profile-data.ts";
test("new portfolio offers exactly five scoped service packages with valid enquiry types", () => {
  assert.equal(commercialServices.length, 5);
  for (const service of commercialServices) {
    assert.ok(service.setup > 0 && service.support > 0);
    assert.ok(projectTypes.includes(service.type));
    assert.equal(new URL(topicContactUrl(service.title), "https://example.invalid").searchParams.get("topic"), service.title);
  }
  assert.ok(projectTypes.includes("Employment opportunity"));
  assert.match(profile.workAuth, /full-time and part-time/);
});
test("toolkit is featured with demo and pilot limitations; public CV exists", () => {
  const toolkit = projects.find(({repo}) => repo === "kamama-sme-business-automation-toolkit");
  assert.ok(toolkit?.featured && toolkit.demoUrl);
  assert.match(toolkit.caseStudy, /fictional data/);
  assert.match(toolkit.caseStudy, /No fiscal certification/);
  const file = "public" + resumePdf;
  assert.ok(existsSync(file));
  assert.ok(readFileSync(file).subarray(0, 4).equals(Buffer.from("%PDF")));
});

import { notes, getNote } from "../src/lib/notes-data.ts";
test("research notes provide clear status, methodology, unique slugs and source links", () => {
  assert.equal(new Set(notes.map(n => n.slug)).size, notes.length);
  for (const slug of ["sme-automation-from-process-to-evidence", "measuring-sme-automation-impact", "data-quality-evidence-before-donor-reporting"]) {
    const n = getNote(slug);
    assert.ok(n?.evidenceStatus && n.sections.length >= 5);
    assert.ok(n.sources.length >= 3);
    for (const source of n.sources) assert.equal(new URL(source.url).protocol,"https:");
    assert.match(n.sections.map(s => s.paragraphs.join(" ")).join(" "), /baseline/i);
  }
  const toolkit = projects.find(p => p.repo === "kamama-sme-business-automation-toolkit");
  assert.match(toolkit.evidenceUrl, /docs\/CASE_STUDY\.md$/);
  assert.match(toolkit.caseStudy, /Client impact is not measured/);
});


test("six flagship projects link research and distinguish empirical results from reference experiments", () => {
  const pairs = [["responsible-dq-engine","responsible-data-quality-engine-evidence"],["un-sdg-east-africa-insights-pipeline","sdg-east-africa-pipeline-validation"],["mbumah-hardware-pos","mbumah-pos-inventory-reconciliation"],["humanitarian-meal-bootcamp","humanitarian-meal-data-evidence"],["sdg-rag-system","sdg-knowledge-retrieval-evaluation"],["cloud-data-platform","cloud-data-platform-ingestion-evidence"]];
  for (const [repo, slug] of pairs) {
    const p = projects.find(x => x.repo === repo);
    const n = getNote(slug);
    assert.ok(p?.evidenceUrl?.endsWith("/docs/EVIDENCE_CASE_STUDY.md"));
    assert.ok(n?.evidenceStatus && n.sections.length === 7 && n.sources.length >= 3);
    assert.equal(n.sources[0].url, p.evidenceUrl);
    assert.ok(n.sections.some(s => s.heading.includes("Limitations")));
    assert.ok(n.sections.some(s => s.heading.includes("Observed results")));
  }
});
