const cups = (values, n) => [...new Set((Array.isArray(values) ? values : []).filter(value => Number.isInteger(value) && value >= 1 && value <= n))];
function canonicalCvaDefectSummary(response, n, scoredCups, unassessed) {
  const count = values => `${values.length} ${values.length === 1 ? 'cup' : 'cups'}`;
  const masks = response.roast_defect_type_masks;
  const roastKnown = masks != null && typeof masks === 'object' && !Array.isArray(masks) && Object.values(masks).every(value => Array.isArray(value) && value.every(cup => Number.isInteger(cup) && cup >= 1 && cup <= n));
  const roast = roastKnown ? cups(Object.values(masks).flat(), n) : [];
  const other = cups(response.other_bean_cups, n);
  const bean = unassessed ? 'Bean · Not assessed' : scoredCups.length ? `Bean · ${count(scoredCups)}` : 'Bean · No scored defects';
  return { text: [bean, other.length ? `Other · ${count(other)} · observation only` : null,
    roast.length ? `Roast · ${count(roast)} · observation only` : masks == null ? 'Roast · Not recorded' : !roastKnown ? 'Roast · Unavailable' : 'Roast · None recorded'].filter(Boolean).join(' · '),
    notes: typeof response.defect_description === 'string' && Boolean(response.defect_description.trim()) };
}
module.exports = { canonicalCvaDefectSummary };
