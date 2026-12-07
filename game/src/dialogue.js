// Dialogue: every line the game speaks, and Pip, the cat who remembers
// what the player has already done and answers differently for it.

import { setDialogue } from './state.js';

/** The opening line, spoken when the game first loads. */
export const OPENING_LINE =
  'The storm is here, and the lamp is dark. Father always said: light first, then the door.';

/** Pip's line changes with the story, so the cat remembers the player. */
export function pipLine(state) {
  if (state.won) return 'Pip sits in the doorway, tail high, watching the beam sweep the sea.';
  if (state.lanternLit) return 'Pip purrs in the lantern light and kneads the rug, pleased with you.';
  if (state.chestOpened) return 'Pip sniffs the brass key, sneezes, and bumps your hand with his head.';
  return 'Pip meows at the dark lantern, then at you, as if to say: well? Get on with it.';
}

export function sayMara(state, text) {
  setDialogue(state, 'Mara', text);
}

export function sayPip(state) {
  setDialogue(state, 'Pip', pipLine(state));
}

/** What Mara says when the player clicks the chest. */
export function chestLine(state) {
  if (!state.chestOpened) {
    return "Father's old sea chest. The lid sticks — there! The brass key, and a vial of firefly oil. Both still here.";
  }
  return 'The chest is empty now, but it smells of salt and old rope. Father kept everything that mattered in here.';
}

/** What Mara says about the lantern, depending on what she holds. */
export function lanternLine(state) {
  if (state.lanternLit) return 'The lantern burns steady and gold. Its light reaches every corner of the room.';
  if (state.selected === 'oil') return 'You pour the firefly oil into the lantern. It glows faint green — now it needs a spark.';
  return 'The brass lantern is dry as bone. It needs oil before it will burn — firefly oil, if we have any.';
}

/** What Mara says about the storm door. */
export function doorLine(state) {
  if (state.won) return 'The door stands open and the beam is out. The ships will see us tonight.';
  if (state.doorUnlocked) return 'The door is unlocked. The lantern has to be lit before I open it to the storm.';
  if (state.selected === 'key') return 'The brass key turns with a heavy click. The storm door is unlocked!';
  return 'The storm door is locked tight against the wind. The brass key should fit — if I had it.';
}

/** The win line, spoken once when the door opens on a lit lantern. */
export const WIN_LINE =
  'The door swings open and the beam sweeps out over the black sea. Somewhere out there, a ship turns toward home.';
