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
 * steps 9, 10 and 11, for light and dark themes.
 */
export const SCALES = {
  // Warm neutral: the ground, surfaces, borders and text of the Field theme.
  stone: {
    hue: 70,
    chroma: 0.016,
    light: [0.62, 0.53, 0.49],
    dark: [0.58, 0.71, 0.76],
    flatChroma: true,
  },
  // Accent: actions, selection, focus and links.
  plum: { hue: 322, chroma: 0.17, light: [0.49, 0.44, 0.47], dark: [0.68, 0.73, 0.81] },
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
  plum: 'Accent for primary actions, selection, focus and links.',
  red: 'Critical status and destructive actions.',
  amber: 'Warning status.',
  green: 'Success status.',
  blue: 'Informational status.',
  teal: 'Categorical data colour.',
  indigo: 'Categorical data colour.',
  orange: 'Categorical data colour.',
};
