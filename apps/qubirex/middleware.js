// middleware.js — Vercel Routing Middleware for the Qubirex site (Fault 4, Sasi's fix list).
// This folder is the qubirex-website project's root directory. The gate is OFF
// until the founder sets ACCESS_GATE_CODE in that Vercel project
// (packages/brand/server/accessGate.js, docs/HANDOVER.md).
import { accessGate } from '../../packages/brand/server/accessGate.js';

export default function middleware(request) {
  return accessGate(request, process.env, { name: 'Qubirex' });
}
