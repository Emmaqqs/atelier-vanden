import test from "node:test";
import assert from "node:assert/strict";
import {
  estimateProject,
  nextWorkingDates,
} from "../src/utils/projectPlanning.ts";
test("invalid surfaces always produce a finite, positive planning range", () => {
  for (const area of [NaN, Infinity, -20, 0, 1, 10000]) {
    const result = estimateProject(area, "integral");
    assert.ok(result.area >= 40 && result.area <= 1000);
    assert.ok(Number.isFinite(result.weeks) && result.maxWeeks > result.weeks);
    assert.ok(result.minCost > 0 && result.maxCost > result.minCost);
  }
});
test("a larger project never has a lower cost or shorter timeline", () => {
  for (const scope of ["estilismo", "integral", "transformacion"]) {
    const small = estimateProject(80, scope),
      large = estimateProject(600, scope);
    assert.ok(large.minCost > small.minCost && large.weeks >= small.weeks);
  }
});
test("more invasive work increases the planning range for the same surface", () => {
  const results = ["estilismo", "integral", "transformacion"].map((scope) =>
    estimateProject(180, scope),
  );
  assert.ok(
    results[0].minCost < results[1].minCost &&
      results[1].minCost < results[2].minCost,
  );
  assert.ok(
    results[0].weeks < results[1].weeks && results[1].weeks < results[2].weeks,
  );
});
test("unknown scope falls back to an explicit supported scope", () => {
  assert.equal(estimateProject(180, "missing").intervention.id, "integral");
});
test("Friday preferences begin next Monday and exclude weekends", () => {
  const input = new Date(2026, 8, 4, 18);
  const result = nextWorkingDates(input);
  assert.equal(result[0].value, "2026-09-07");
  assert.equal(result.length, 5);
  assert.equal(new Set(result.map((d) => d.value)).size, 5);
  assert.equal(input.getDate(), 4, "the caller date must not be mutated");
  result.forEach((item) => {
    const day = new Date(`${item.value}T12:00:00`).getDay();
    assert.ok(day !== 0 && day !== 6);
  });
});
test("date preferences cross years without hardcoded month assumptions", () => {
  const result = nextWorkingDates(new Date(2026, 11, 31), 3);
  assert.equal(result[0].value, "2027-01-01");
  assert.equal(result[1].value, "2027-01-04");
  assert.equal(result[2].value, "2027-01-05");
});
