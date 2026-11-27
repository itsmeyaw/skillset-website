/**
 * A cable from host column `i` of 4 down to the Skillset tile, in px of a `w` × `h` box:
 * down, a rounded turn, across, a rounded turn, down. Outer cables turn lower than inner ones so none cross.
 */
export const cable = (i: number, w: number, h: number) => {
  const top = (w * (i + 0.5)) / 4;
  const end = w / 2 + (i - 1.5) * Math.min(16, w / 25);
  const turn = h * (i === 0 || i === 3 ? 0.65 : 0.35);
  const dir = Math.sign(end - top);
  const r = Math.min(6, Math.abs(end - top) / 2, h * 0.3);
  return `M${top} 0V${turn - r}Q${top} ${turn} ${top + dir * r} ${turn}H${end - dir * r}Q${end} ${turn} ${end} ${turn + r}V${h}`;
};
