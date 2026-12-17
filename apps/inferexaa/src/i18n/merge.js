// Deep-merge a translation over English: any key not yet translated falls
// back to English, so new sections never break the Telugu and Hindi pages.
// Lists of objects merge item by item; plain lists come whole from the translation.
export function withFallback(en, tr) {
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return en;
    // Lists of objects merge item by item (new fields fall back to English);
    // plain lists (strings, numbers) are taken whole from the translation.
    if (en.some(x => x && typeof x === 'object')) return en.map((x, i) => withFallback(x, tr[i]));
    return tr;
  }
  if (en && typeof en === 'object') {
    const out = {};
    if (tr !== undefined && (typeof tr !== 'object' || tr === null)) return en; // placeholder like "__same_as_en__"
    for (const k of new Set([...Object.keys(en), ...Object.keys(tr || {})])) out[k] = tr && k in tr ? withFallback(en[k], tr[k]) : en[k];
    return out;
  }
  return tr ?? en;
}
