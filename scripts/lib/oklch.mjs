// OKLCH colour maths: conversion to sRGB, gamut mapping and WCAG 2 contrast.
// Used by the token generator and the contrast check. No dependencies.

export function oklchToLinearSrgb(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

export const inGamut = (rgb) => rgb.every((c) => c >= -0.0005 && c <= 1.0005);

/** Lower chroma in 0.001 steps until the colour fits sRGB. */
export function fitGamut([L, C, H]) {
  let c = C;
  while (c > 0 && !inGamut(oklchToLinearSrgb(L, c, H))) c = Math.round((c - 0.001) * 1000) / 1000;
  return [L, Math.max(c, 0), H];
}

const clamp = (x) => Math.min(Math.max(x, 0), 1);
const encode = (x) => {
  const v = clamp(x);
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
};

export function toHex([L, C, H]) {
  return (
    '#' +
    oklchToLinearSrgb(L, C, H)
      .map((x) =>
        Math.round(encode(x) * 255)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

export function luminance([L, C, H], alpha = 1, under = [1, 0, 0]) {
  const fg = oklchToLinearSrgb(L, C, H).map(clamp);
  if (alpha >= 1) return 0.2126 * fg[0] + 0.7152 * fg[1] + 0.0722 * fg[2];
  // Composite in gamma space over `under`, as browsers do.
  const bg = oklchToLinearSrgb(...under).map(clamp);
  const mix = fg.map((c, i) => {
    const e = encode(c) * alpha + encode(bg[i]) * (1 - alpha);
    return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * mix[0] + 0.7152 * mix[1] + 0.0722 * mix[2];
}

export function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export const css = ([L, C, H]) => `oklch(${+L.toFixed(3)} ${+C.toFixed(3)} ${+H.toFixed(1)})`;
