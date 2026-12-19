import assert from "node:assert/strict";
import test from "node:test";
import { readPublishedReviews } from "../src/data/verified-order-feedback.ts";
test("published reviews are verified, unique, anonymous and include low scores", () => {
  const r = {id:"12345678-abcd-1234-5678-abcdef123456", rating:1, body:"Loose fit",createdAt:"2026-09-05", approved:true,verified:true, privateId:42};
  const second = {...r,id:"98765432-abcd-1234-5678-abcdef123456",rating:5};
  for(const invalid of [{approved:false},{verified:false},{rating:0},{rating:6},{body:" "},{createdAt:"bad"}]){
    assert.equal(readPublishedReviews(JSON.stringify([{...r,...invalid}])).count,0);
  }
  const result = readPublishedReviews(JSON.stringify([r,r,second]));
  assert.equal(result.count,2);
  assert.equal(result.average,3);
  assert.ok(!JSON.stringify(result).includes("privateId"));
  assert.equal(readPublishedReviews().average,null);
  assert.throws(()=>readPublishedReviews("{}"));
});

test("missing or invalid entries never publish a rating", () => {
  assert.equal(readPublishedReviews().average,null);
  assert.equal(readPublishedReviews('[{"rating":5}]').count,0);
});
test("text is rendered from approved orders only", () => {
  assert.equal(readPublishedReviews('[{"rating":2,"body":"Unverified","approved":true}]').reviews.length,0);
});
