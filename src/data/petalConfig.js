/*
 * Everything that shapes the falling rose petals. Times are in seconds,
 * sizes and speeds in CSS pixels (per second) on a phone-sized screen;
 * wider and taller screens are scaled up automatically by the engine.
 */
export const petalConfig = {
  /* --- The three stages --- */
  showerDuration: 4, // the opening shower lasts this long…
  transitionDuration: 2, // …then eases down over this long…
  // The two rates are equal on purpose: one even flow from start to finish, no opening burst.
  showerRate: 2, // petals born per second at the start
  gentleRate: 2, // petals born per second afterwards, for as long as the page is open
  openingPetals: 8, // petals already in the air at the first frame, so the shower does not start empty

  /* --- Kept free of petals --- */
  keepClear: '.album__code', // CSS selector: petals are never drawn over these (the QR code)

  /* --- Safety limits --- */
  maxPetals: 200, // never more than this on screen
  maxPixelRatio: 2, // canvas resolution cap; sharper than this costs speed for no visible gain

  /* --- The breeze, shared by every petal --- */
  wind: 16, // strength of the gusts
  windBias: 5, // a faint steady lean to one side (negative = to the left)

  /*
   * --- Depth ---
   * `share` is how often a new petal lands in that layer (the three add up to 1).
   * `drift` is how strongly the breeze moves the layer: near things cross the
   * screen faster than far ones.
   */
  layers: {
    background: { share: 0.5, size: [6, 10], speed: [60, 90], opacity: [0.5, 0.72], drift: 0.6, blur: 0 },
    midground: { share: 0.5, size: [10, 14], speed: [95, 145], opacity: [0.86, 1], drift: 1, blur: 0 },
    // share 0 = no large petals at all; raise it (e.g. 0.1) to bring a few back
    foreground: { share: 0, size: [32, 48], speed: [165, 235], opacity: [0.8, 0.95], drift: 1.7, blur: 0.7 },
  },
};
