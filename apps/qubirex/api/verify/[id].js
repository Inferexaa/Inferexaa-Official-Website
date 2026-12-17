// Vercel function: GET /api/verify/:id. Off unless VERIFY_LIVE=true.
import { handleVerify } from '@inferexaa/brand/server/verify.js';
export const GET = (request) => handleVerify(request, decodeURIComponent(new URL(request.url).pathname.split('/').pop() || ''));
