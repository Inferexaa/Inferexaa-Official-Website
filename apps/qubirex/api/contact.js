// Vercel function for the Qubirex site. The logic lives in packages/brand/server.
import { handleContact } from '@inferexaa/brand/server/contact.js';
export const POST = (request) => handleContact(request);
export const GET = (request) => handleContact(request);
