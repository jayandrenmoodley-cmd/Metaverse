// Scripted practitioner replies, stored with the app so they work offline.
// Labelled Scripted in the UI. Not live AI and not clinical advice.
export const SCRIPTS = {
  stress: 'It sounds like things feel heavy right now. Let us take one slow breath together: in for four, out for six. You can pause any time.',
  default: 'Thank you for sharing. I am a scripted practitioner, so my replies are limited. Would you like to try a breathing exercise?',
};

export function scriptedReply(message) {
  return /stress|anxious|overwhelm/i.test(message) ? SCRIPTS.stress : SCRIPTS.default;
}
