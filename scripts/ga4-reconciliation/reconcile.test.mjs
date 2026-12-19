import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('./Reconcile.gs', import.meta.url), 'utf8');
const order = '9007199254740993';
function audit(ids, values, overrides = {}, start = '2026-11-19') {
  const rows = values.map(([id, n]) => ({dimensionValues:[{value:id}],metricValues:[{value:String(n)}]}));
  const mock = { Properties: { runReport(request, property) {
    assert.equal(property, 'properties/516313064');
    assert.equal(request.dateRanges[0].startDate, '2026-11-18');
    assert.equal(request.dateRanges[0].endDate, '2026-12-17');
    assert.equal(request.dimensionFilter.filter.stringFilter.value, 'purchase');
    assert.equal(request.dimensions[0].name,'transactionId');
    assert.ok(!JSON.stringify(request).includes(order));
    return {rows, rowCount:rows.length, ...overrides};
  }}};
  return vm.runInNewContext(src+'\nflexiKneePurchaseAudit_', {AnalyticsData:mock})(start,'2026-12-16',ids);
}
test('preserves large IDs, reports repeats and missing identifiers without exposing IDs', () => {
  const r = audit([order,'123'],[[order,2],['(not set)',3],['#123',1]]);
  assert.deepEqual([r.paidOrders,r.exactMatches,r.unmatchedOrders,r.repeatEvents,r.unknownIdEvents,r.otherIdEvents],[2,1,1,1,3,1]);
  assert.ok(!JSON.stringify(r).includes(order));
  assert.equal(r.status,'REVIEW');
});
test('explicit coverage states', () => {
  assert.equal(audit([],[]).status,'NO_ORDERS');
  assert.equal(audit([order],[]).status,'CHECK_ID_FORMAT_OR_COVERAGE');
  assert.equal(audit([order],[[order,1]]).status,'ALL_ORDERS_MATCHED');
});
test('reject incomplete results', () => {
  for (const options of [{rowCount:1},{metadata:{subjectToThresholding:true}},{metadata:{samplingMetadatas:[{}]}},{metadata:{dataLossFromOtherRow:true}}])
    assert.throws(()=>audit([order],[],options),/Incomplete/);
});
test('reject invalid input', () => {
  assert.throws(()=>audit([123],[]),/legacy/);
  assert.throws(()=>audit([order,order],[]),/Duplicate/);
  assert.throws(()=>audit([],[],{},'2026-02-31'),/Invalid/);
  assert.throws(()=>audit([],[],{},'2026-12-17'),/Reversed/);
});
