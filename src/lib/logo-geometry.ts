// Shared by the React logo and scripts/generate-brand-assets.mjs.
// `layers` holds the upper ring and the lower layer; fill it with the even-odd rule.

export const logoGeometry = {
  viewBox: "0 0 64 64",
  layers:
    "M31 5.46L59.65 22L31 38.54L2.35 22ZM31 13.54L16.35 22L31 30.46L45.65 22ZM2.4 30.9V39.4L31 55.9L38 51.9V43.4L31 47.4Z",
  tail: "M42 36.1L61.6 47.4V55.9L42 44.6Z",
};

/** Redrawn for favicons: fills the frame, with a larger opening and wider gaps. */
export const smallLogoGeometry = {
  viewBox: "0 0 64 64",
  layers:
    "M31 3L62 20.9L31 38.8L0 20.9ZM31 12.8L17 20.9L31 29L45 20.9ZM0 31V42L31 59.9L37 56.4V45.4L31 48.9Z",
  tail: "M44 38.5L64 50V61L44 49.5Z",
};
