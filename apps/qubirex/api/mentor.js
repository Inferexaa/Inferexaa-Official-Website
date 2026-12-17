// Vercel function: Ask Professor Qubirex (real AI). Off unless LIVE_MENTOR=true.
import { handleMentor } from '@inferexaa/brand/server/mentor.js';
export const POST = (request) => handleMentor(request);
export const GET = (request) => handleMentor(request);
