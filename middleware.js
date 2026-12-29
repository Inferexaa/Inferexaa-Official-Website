// middleware.js — Vercel Routing Middleware for the Inferexaa site (Fault 4, Sasi's fix list).
// The private-preview gate is OFF until the founder sets ACCESS_GATE_CODE in
// the Vercel project (packages/brand/server/accessGate.js, docs/HANDOVER.md).
import { accessGate } from './packages/brand/server/accessGate.js';

export default function middleware(request) {
  return accessGate(request, process.env, { name: 'Inferexaa' });
}
