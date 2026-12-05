const store = new Map();

/** Data the page already received, so coming back to a page does not redraw it from scratch. */
export const cached = (key, fallback) => (store.has(key) ? store.get(key) : fallback);
export const remember = (key, value) => store.set(key, value);