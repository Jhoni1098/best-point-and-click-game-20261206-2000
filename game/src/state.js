// The whole game state in one place: flags, inventory, dialogue and the win.
// Nothing here touches the canvas; the other modules read and change it.

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', hint: 'Heavy, warm, cut for the storm door.' },
  oil: { id: 'oil', name: 'Firefly Oil', hint: 'It glows faintly green in the dark.' },
};

/** A fresh state: the storm has just rolled in and the lamp is dark. */
export function createState() {
  return {
    // Story flags, in the order the player earns them.
    chestOpened: false,
    lanternLit: false,
    doorUnlocked: false,
    won: false,
    // Pip the cat has been petted at least once.
    pettedPip: false,
    // How many times the player has tried the wrong thing on a hotspot.
    wrongTries: 0,
    // Inventory holds item ids in the order they were picked up.
    inventory: [],
    // The selected inventory item id, or null.
    selected: null,
    // Mara's position and walk target on the floor line (canvas x).
    maraX: 640,
    maraTargetX: 640,
    maraFacing: 1,
    maraWalking: false,
    // The action queued to run when Mara reaches her target, or null.
    pendingAction: null,
    // Dialogue box: speaker, full text, and how much has typed out.
    dialogue: { speaker: 'Mara', text: '', shown: 0 },
    // One-line hint shown under the inventory strip.
    hint: 'Click the sea chest, the lantern, or the storm door. Tab cycles them.',
    // Rain / lightning clock, seconds since the scene opened.
    clock: 0,
    lightning: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

/** Stage the game for a screenshot: ?stage=mid|lit|win|start on the URL. */
export function applyStage(state, stage) {
  if (stage === 'mid') {
    state.chestOpened = true;
    addItem(state, 'key');
    addItem(state, 'oil');
    state.maraX = 760;
    state.maraTargetX = 760;
    setDialogue(state, 'Mara', 'Key and oil, both in hand. Now the lantern — then the door, before the ships come in.');
  } else if (stage === 'lit') {
    state.chestOpened = true;
    addItem(state, 'key');
    addItem(state, 'oil');
    state.lanternLit = true;
    state.maraX = 900;
    state.maraTargetX = 900;
    setDialogue(state, 'Mara', 'The wick catches! Warm light fills the room — and Pip purrs like a small engine.');
  } else if (stage === 'win') {
    state.chestOpened = true;
    addItem(state, 'key');
    addItem(state, 'oil');
    state.lanternLit = true;
    state.doorUnlocked = true;
    state.won = true;
    state.maraX = 1080;
    state.maraTargetX = 1080;
    setDialogue(state, 'Mara', 'The beam sweeps the sea. Ships will find the shore tonight. We did it, Pip.');
  }
}

export function setDialogue(state, speaker, text) {
  state.dialogue = { speaker, text, shown: 0 };
}

/** Advance the typewriter by one frame; true while text is still typing. */
export function tickDialogue(state) {
  const d = state.dialogue;
  if (d.shown < d.text.length) {
    d.shown = Math.min(d.text.length, d.shown + 2);
    return true;
  }
  return false;
}

export function dialogueDone(state) {
  return state.dialogue.shown >= state.dialogue.text.length;
}
