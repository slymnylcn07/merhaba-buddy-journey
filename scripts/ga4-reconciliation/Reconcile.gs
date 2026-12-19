// Private Apps Script helper. No events, writes, customer fields or logging.
// paidIds: Shopify legacyResourceId strings for paid orders in [start, end] inclusive.
// Keep identifiers as strings. Do not commit order data or deploy this as a web app.
function flexiKneePurchaseAudit_(start, end, paidIds) {
  const day = (value, delta) => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
      throw new Error('Expected ISO date');
    const dt = new Date(value + 'T00:00:00Z');
    if (!Number.isFinite(dt.getTime()) || dt.toISOString().slice(0, 10) !== value)
      throw new Error('Invalid date');
    dt.setUTCDate(dt.getUTCDate() + delta);
    return dt.toISOString().slice(0, 10);
  };
  const startDate = day(start, -1);
  const endDate = day(end, 1);
  if (start > end) throw new Error('Reversed interval');
  if (!Array.isArray(paidIds) || paidIds.some(id => typeof id !== 'string' || !/^[1-9]\d*$/.test(id)))
    throw new Error('Expected Shopify legacyResourceId strings');
  const orders = new Set(paidIds);
  if (orders.size !== paidIds.length) throw new Error('Duplicate Shopify order');
  const request = {
    dateRanges: [{ startDate, endDate }],
    dimensions: [{ name: 'transactionId' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: { filter: { fieldName: 'eventName',
      stringFilter: { matchType: 'EXACT', value: 'purchase', caseSensitive: true } } },
    limit: 10000
  };
  const report = AnalyticsData.Properties.runReport(request, 'properties/516313064');
  const rows = report.rows || [];
  const metadata = report.metadata || {};
  if ((report.rowCount || 0) !== rows.length || metadata.subjectToThresholding ||
      metadata.dataLossFromOtherRow || (metadata.samplingMetadatas || []).length)
    throw new Error('Incomplete GA4 report. Narrow the date range or inspect reporting limits.');
  const matched = new Set();
  let unknownIdEvents = 0, otherIdEvents = 0, repeatEvents = 0;
  for (const row of rows) {
    const id = row.dimensionValues[0].value;
    const count = Number(row.metricValues[0].value);
    if (!Number.isSafeInteger(count) || count < 1) throw new Error('Invalid event count');
    if (!id || ['(not set)', '(other)', '(data not available)'].includes(id)) {
      unknownIdEvents += count;
    } else if (!orders.has(id)) {
      otherIdEvents += count;
    } else {
      repeatEvents += count - (matched.has(id) ? 0 : 1);
      matched.add(id);
    }
  }
  return {
    start, end, ga4Start: startDate, ga4End: endDate, ga4Timezone: metadata.timeZone || null,
    paidOrders: orders.size, exactMatches: matched.size, unmatchedOrders: orders.size - matched.size,
    unknownIdEvents, otherIdEvents, repeatEvents,
    status: !orders.size ? 'NO_ORDERS' : !matched.size ? 'CHECK_ID_FORMAT_OR_COVERAGE'
      : matched.size < orders.size || unknownIdEvents || repeatEvents ? 'REVIEW' : 'ALL_ORDERS_MATCHED'
  };
}
