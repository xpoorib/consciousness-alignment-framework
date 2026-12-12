// Orthographic projection of a folded toroidal surface, sampled in ink dots.
export function draw(canvas) {
  const ctx = canvas.getContext("2d"),
    tau = 2 * Math.PI,
    { sin: s, cos: c } = Math;
  ctx.scale(2, 2);
  ctx.translate(286, 247);
  let seed = 352;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 3200; i++) {
    const a = random() * tau,
      r = 100 + random() * 200;
    ctx.fillStyle = `rgba(4,110,96,${random() * 0.35})`;
    ctx.fillRect(c(a) * r, s(a) * r * 0.72, random() * 1.6, 1.2);
  }
  for (let i = 0; i < 216; i++) {
    const v = (i * tau) / 216;
    ctx.beginPath();
    for (let j = 0; j <= 540; j++) {
      const u = (j * tau) / 540,
        t = v + u * 2 + 0.6 * s(3 * u),
        r = 151 + 17 * c(3 * u) + (72 + 20 * s(3 * u)) * c(t);
      const x = r * c(u),
        y = r * s(u),
        z = 88 * s(t) + 60 * s(2 * u + 0.5);
      const X = 1.16 * x + 0.16 * y,
        Y = 0.59 * y + 0.77 * z - 0.23 * x;
      ctx.lineTo(X, Y);
      const w = 0.7 + 0.62 * (1 + c(t)) + 0.27 * s(u);
      ctx.fillStyle = `rgba(0,${86 + Math.round(28 * c(u + v))},${78 + Math.round(23 * c(u + v))},${0.37 + 0.26 * c(t) + 0.1 * s(u)})`;
      ctx.fillRect(X, Y, w * 0.84, w * 0.84);
    }
    ctx.lineWidth = 0.46;
    ctx.strokeStyle = "rgba(0,108,94,.16)";
    ctx.stroke();
  }
}
export function glyph(k) {
  const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const shapes = {
    B: repeat(
      25,
      (i) =>
        `<path stroke-width="2.1" stroke-linecap="round" d="M${4 + i * 2.6} ${36 - (2 + Math.abs(Math.sin(i * 0.57)) * 28 * Math.sin(i * 0.13))}v${4 + Math.abs(Math.sin(i * 0.57)) * 56 * Math.sin(i * 0.13)}"/>`,
    ),
    A: repeat(7, (i) => `<path d="M36 ${4 + i * 5}l29 15-29 15-29-15z"/>`),
    P: repeat(
      3,
      (i) =>
        `<circle cx="${36 + 14 * Math.sin(i * 2.094)}" cy="${36 - 14 * Math.cos(i * 2.094)}" r="19"/>`,
    ),
    E: repeat(
      5,
      (i) =>
        `<path transform="translate(36 34) scale(${1 - i * 0.16})" d="M0 -29Q12 -21 27 -19C27 8 21 23 0 33C-21 23 -27 8 -27 -19Q-12 -21 0 -29Z"/>`,
    ),
  };
  return `<svg width="61" viewBox="0 0 72 72" stroke="currentColor" fill="none" stroke-width="1.6">${shapes[k]}</svg>`;
}
