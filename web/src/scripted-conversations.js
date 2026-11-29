// Scripted practitioner conversations, kept separate so they can be changed later.
// Labelled Scripted in the UI. Not live AI and not clinical advice.
// Order matters: the crisis reply is checked first and cannot be overridden by folder records.

export const CRISIS = {
  pattern: 'suicid|kill myself|end my life|hurt myself|self[- ]harm|want to die',
  reply: 'I am sorry you are carrying this. I am a scripted guide, so I cannot check on you or send help. Please contact someone now: call your local emergency number, or a crisis line such as SADAG on 0800 567 567. If you can, reach out to a person you trust and stay near them.',
};

export const CONVERSATIONS = [
  { pattern: 'sleep|insomnia|can.t sleep', reply: 'Sleep can be hard when the mind is busy. Try a longer breath out than in: in for four, out for eight, for a few rounds. If sleep stays difficult, a doctor or pharmacist can help.' },
  { pattern: 'sad|low|down|lonely', reply: 'Thank you for telling me. Feeling low is worth noticing, and you do not have to sort it out today. Would you like a short breathing exercise, or a gentle check-in?' },
  { pattern: 'angry|frustrat|annoyed', reply: 'That sounds frustrating. Let us slow things down first: one long breath out, then let your shoulders drop. What would help most right now?' },
  { pattern: 'tired|exhaust|drained', reply: 'Being drained is a clear signal to rest. A short breathing session can help, or you can pause and come back later. Which would you prefer?' },
  { pattern: 'happy|good|calm|better', reply: 'It is good to hear that. Would you like to keep this feeling with a short breathing exercise, or add a note to your garden?' },
];

export function crisisReply(message) {
  return new RegExp(CRISIS.pattern, 'i').test(message) ? CRISIS.reply : null;
}

export function conversationReply(message) {
  const hit = CONVERSATIONS.find((c) => new RegExp(c.pattern, 'i').test(message));
  return hit ? hit.reply : null;
}
