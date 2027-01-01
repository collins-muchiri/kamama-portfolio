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
