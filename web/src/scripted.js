// Scripted practitioner replies, stored with the app so they work offline.
// Labelled Scripted in the UI. Not live AI and not clinical advice.
export const SCRIPTS = {
  stress: 'It sounds like things feel heavy right now. Let us take one slow breath together: in for four, out for six. You can pause any time.',
  default: 'Thank you for sharing. I am a scripted practitioner, so my replies are limited. Would you like to try a breathing exercise?',
};

import { crisisReply, conversationReply } from './scripted-conversations.js';

// Records from the local folder look like { "pattern": "stress|anxious", "reply": "..." }.
// Falls back to the built-in script when no record matches.
export function scriptedReply(message, records = []) {
  const crisis = crisisReply(message);
  if (crisis) return crisis;
  const hit = records.find((r) => r && r.pattern && new RegExp(r.pattern, 'i').test(message));
  if (hit && hit.reply) return hit.reply;
  const convo = conversationReply(message);
  if (convo) return convo;
  return /stress|anxious|overwhelm/i.test(message) ? SCRIPTS.stress : SCRIPTS.default;
}

// Loads scripted dialogue from the local folder. Returns [] when offline or unavailable.
export async function loadScripts() {
  try {
    const res = await fetch('/api/local/scripted_dialogue');
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
