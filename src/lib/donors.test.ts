import assert from "node:assert/strict";
import test from "node:test";
import { rankDonorTotals } from "./donors";

test("anonymous contributors remain ranked and the global list is capped at 20", () => {
  const rows = Array.from({ length: 24 }, (_, index) => ({
    name: index === 22 ? "Anonymous" : `Donor ${index + 1}`,
    amount: index === 22 ? 5000 : 1000 - index,
  }));

  const ranked = rankDonorTotals(rows, 20);

  assert.equal(ranked.length, 20);
  assert.deepEqual(ranked[0], { name: "Anonymous", amount: 5000, rank: 1 });
  assert.equal(ranked[19]?.rank, 20);
});

test("campaign donor lists can be limited to the requested top five", () => {
  const rows = Array.from({ length: 8 }, (_, index) => ({
    name: `Donor ${index + 1}`,
    amount: (8 - index) * 100,
  }));

  const ranked = rankDonorTotals(rows, 5);

  assert.equal(ranked.length, 5);
  assert.deepEqual(ranked.map((donor) => donor.rank), [1, 2, 3, 4, 5]);
});