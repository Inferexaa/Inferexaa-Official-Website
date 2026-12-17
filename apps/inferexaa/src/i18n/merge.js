// Deep-merge a translation over English: any key not yet translated falls
// back to English, so new sections never break the Telugu and Hindi pages.
// Arrays are taken whole from the translation when present.
export function withFallback(en, tr) {
  if (Array.isArray(en)) return Array.isArray(tr) ? tr : en;
  if (en && typeof en === 'object') {
    const out = {};
    if (tr !== undefined && (typeof tr !== 'object' || tr === null)) return en; // placeholder like "__same_as_en__"
    for (const k of new Set([...Object.keys(en), ...Object.keys(tr || {})])) out[k] = tr && k in tr ? withFallback(en[k], tr[k]) : en[k];
    return out;
  }
  return tr ?? en;
}
