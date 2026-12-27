/** Visual orbital motion. The scale and rate are intentionally exaggerated. */
export function orbitalAngle(phase: number, elapsed: number, au: number): number {
  return phase + elapsed * .25 / Math.pow(au, .72);
}

export function orbitPosition(radius: number, angle: number, inclination: number): [number, number, number] {
  const inc = inclination * Math.PI / 180;
  const z = Math.sin(angle) * radius;
  return [Math.cos(angle) * radius, z * Math.sin(inc), z * Math.cos(inc)];
}

export function smoothStep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}
