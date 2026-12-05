/* A tangled thread straightens into one clean line as you scroll (right to left, like Hebrew). */
(() => {
  const path = document.querySelector("[data-thread]");
  const dot = document.querySelector("[data-dot]");
  if (!path || !dot) return;
  const W = 1600, MID = 200, N = 520, LOOPS = 9;
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const build = (p) => {
    let d = "";
    let ex = 0;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      // untangling sweeps from the right edge (t=1) to the left (t=0)
      const local = ease(p * 1.7 - (1 - t) * 0.7);
      const k = 1 - local;
      const a = t * Math.PI * 2 * LOOPS;
      const R = 95 * k * (0.6 + 0.4 * Math.sin(t * 7.3 + 1.1));
      const x = t * W + R * Math.cos(a) * 1.25;
      const y = MID + R * Math.sin(a) + 70 * k * Math.sin(t * 11.0 + 0.4) + 30 * k * Math.sin(t * 23.0);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      if (i === 0) ex = x;
    }
    path.setAttribute("d", d);
    return ex;
  };
  let last = -1;
  window.HERO = {
    update(p) {
      const q = Math.round(p * 600) / 600;
      if (q === last) return;
      last = q;
      build(q);
      const done = ease((q - 0.75) / 0.2);
      dot.setAttribute("cx", (W * 0.02).toFixed(1));
      dot.setAttribute("r", (9 * done).toFixed(2));
    },
  };
  build(0);
})();
