// Pixel coordinates use the top-left paper corner. WebGL texture UVs start at the bottom left.
export const POLAROID_WIDTH = 768;
export const POLAROID_HEIGHT = 960;
export const POLAROID_WINDOW = Object.freeze({ x: 56, y: 56, width: 656, height: 616 });
const { x, y, width, height } = POLAROID_WINDOW;
export const POLAROID_UV = Object.freeze([
  x / POLAROID_WIDTH, 1 - (y + height) / POLAROID_HEIGHT,
  (x + width) / POLAROID_WIDTH, 1 - y / POLAROID_HEIGHT,
]);
