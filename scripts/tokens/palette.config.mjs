// Inputs for the primitive colour scales. Every scale has 12 steps for light
// themes and 12 for dark themes (Radix convention):
//   1-2 backgrounds, 3-5 component backgrounds, 6-8 borders,
//   9-10 solid fills, 11 low-contrast text, 12 high-contrast text.
// Change a value here, then run `pnpm tokens` and `pnpm check:tokens`.

/** Lightness per step for light themes; steps 9-11 come from each scale. */
export const LIGHT_L = [
  0.99,
  0.975,
  0.955,
  0.935,
  0.912,
  0.885,
  0.84,
  0.76,
  null,
  null,
  null,
  0.27,
];
/** Lightness per step for dark themes; steps 9-11 come from each scale. */
export const DARK_L = [0.175, 0.198, 0.235, 0.262, 0.29, 0.325, 0.38, 0.46, null, null, null, 0.95];
/** Share of the scale's peak chroma at each step. */
export const CHROMA_CURVE = [0.06, 0.12, 0.22, 0.32, 0.42, 0.52, 0.66, 0.82, 1, 1, 0.92, 0.5];

/**
 * hue: OKLCH hue. chroma: peak chroma. solid/solidHover/text: lightness of
 * steps 9, 10 and 11, for light and dark themes. Optional:
 *   darkHue, darkChroma: the hue and peak chroma of the dark scale, when they
 *     differ from the light one;
 *   darkL: a lightness ladder for steps 1-8 of the dark scale, replacing DARK_L;
 *   darkOnly / lightOnly: generate one of the two scales only.
 */
export const SCALES = {
  // Warm neutral: the ground, surfaces, borders and text of light themes.
  stone: {
    hue: 70,
    chroma: 0.016,
    light: [0.62, 0.53, 0.49],
    flatChroma: true,
    lightOnly: true,
  },
  // Cool ink neutral: the ground, surfaces, borders and text of dark themes.
  // A faint violet tint, so the plum accent belongs to the page without
  // warming it to pink (dark themes used warm stone until 1.0.0-beta.2).
  ink: {
    hue: 295,
    chroma: 0.022,
    dark: [0.58, 0.71, 0.76],
    darkL: [0.155, 0.172, 0.2, 0.228, 0.258, 0.278, 0.35, 0.44],
    flatChroma: true,
    darkOnly: true,
  },
  // Accent: actions, selection, focus and links. Dark themes use it as a deep
  // solid under white text, shifted toward violet; lifted to a pastel it read
  // as pink.
  plum: {
    hue: 322,
    darkHue: 302,
    chroma: 0.17,
    darkChroma: 0.14,
    light: [0.49, 0.44, 0.47],
    dark: [0.55, 0.51, 0.8],
  },
  // Status.
  red: { hue: 27, chroma: 0.2, light: [0.56, 0.51, 0.5], dark: [0.67, 0.72, 0.8] },
  amber: { hue: 74, chroma: 0.16, light: [0.77, 0.72, 0.5], dark: [0.8, 0.85, 0.86] },
  green: { hue: 158, chroma: 0.14, light: [0.53, 0.48, 0.44], dark: [0.72, 0.77, 0.81] },
  blue: { hue: 250, chroma: 0.15, light: [0.53, 0.48, 0.47], dark: [0.68, 0.73, 0.81] },
  // Extra hues for categorical data (charts, avatars, tags).
  teal: { hue: 195, chroma: 0.11, light: [0.58, 0.53, 0.45], dark: [0.72, 0.77, 0.82] },
  indigo: { hue: 280, chroma: 0.16, light: [0.52, 0.47, 0.47], dark: [0.68, 0.73, 0.81] },
  orange: { hue: 50, chroma: 0.16, light: [0.66, 0.61, 0.5], dark: [0.74, 0.79, 0.83] },
};

export const SCALE_DESCRIPTIONS = {
  stone: 'Warm neutral for grounds, surfaces, borders and text.',
  ink: 'Cool neutral with a violet tint for grounds, surfaces, borders and text.',
  plum: 'Accent for primary actions, selection, focus and links.',
  red: 'Critical status and destructive actions.',
  amber: 'Warning status.',
  green: 'Success status.',
  blue: 'Informational status.',
  teal: 'Categorical data colour.',
  indigo: 'Categorical data colour.',
  orange: 'Categorical data colour.',
};
