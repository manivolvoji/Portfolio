/**
 * Builds a soft "person only" mask from a portrait shot against a smooth studio backdrop.
 *
 * 1. Sample the backdrop: from the top edge and the upper sides, walk outward through
 *    smooth pixels whose colour changes only a little per step.
 * 2. Model the backdrop everywhere, even behind the person, by blurring those samples
 *    (alpha-weighted, so the blur fills the gaps with nearby backdrop colour).
 * 3. A pixel is backdrop if it matches that model and is smooth, and connects to the border.
 *    Hair is textured and differs from the model, so it stays with the person even where
 *    it is about as dark as the backdrop.
 * 4. The person is the rest, keeping only what connects to the bottom edge (drops specks).
 *    Within a few pixels of its outline, opacity follows how far each pixel is from the
 *    backdrop model, so wispy hair fades out softly instead of being cut.
 *
 * Works at half the photo's size (CSS scales the mask up smoothly). Returns a PNG data URL:
 * white with the person opaque and the backdrop transparent, or null if it cannot run.
 */
export function buildPersonMask(img: HTMLImageElement): string | null {
  const scale = 2;
  const seedStep = 5; // max colour change per step while sampling the backdrop
  const smoothMax = 10; // max local contrast for a "smooth" pixel
  const matchMax = 18; // max distance from the backdrop model for a backdrop pixel
  const edgeLo = 8; // in the outline band: at or below this distance, fully transparent
  const edgeHi = 28; // ... at or above this, fully opaque

  const W = Math.max(1, Math.round(img.naturalWidth / scale));
  const H = Math.max(1, Math.round(img.naturalHeight / scale));
  const N = W * H;
  const photo = makeCanvas(W, H);
  const pctx = photo.getContext('2d', { willReadFrequently: true });
  if (!pctx) return null;
  pctx.filter = 'blur(0.7px)';
  pctx.drawImage(img, 0, 0, W, H);
  pctx.filter = 'none';
  const P = pctx.getImageData(0, 0, W, H).data;
  const dist = (k: number, l: number) => Math.abs(P[k] - P[l]) + Math.abs(P[k + 1] - P[l + 1]) + Math.abs(P[k + 2] - P[l + 2]);
  const seedBorder = (push: (i: number) => void) => {
    for (let x = 0; x < W; x++) push(x);
    for (let y = 0; y < H * 0.55; y++) {
      push(y * W);
      push(y * W + W - 1);
    }
  };

  // local contrast: the largest colour difference to the 4 neighbours
  const contrast = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const x = i % W;
    const k = i * 4;
    let m = 0;
    if (x > 0) m = Math.max(m, dist(k, k - 4));
    if (x < W - 1) m = Math.max(m, dist(k, k + 4));
    if (i >= W) m = Math.max(m, dist(k, k - W * 4));
    if (i < N - W) m = Math.max(m, dist(k, k + W * 4));
    contrast[i] = m;
  }

  // 1. backdrop samples
  const samples = flood(W, H, seedBorder, (from, to) => dist(from * 4, to * 4) <= seedStep && contrast[to] < smoothMax);

  // 2. backdrop model: blur the samples at growing radii, using the tightest blur that has data
  const sampleCanvas = makeCanvas(W, H);
  const sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  if (!sctx) return null;
  const sid = sctx.createImageData(W, H);
  for (let i = 0; i < N; i++) {
    const k = i * 4;
    sid.data[k] = P[k];
    sid.data[k + 1] = P[k + 1];
    sid.data[k + 2] = P[k + 2];
    sid.data[k + 3] = samples[i] ? 255 : 0;
  }
  sctx.putImageData(sid, 0, 0);
  const model = new Float32Array(N * 3);
  const hasModel = new Uint8Array(N);
  for (const r of [10, 30, 90]) {
    const blurred = makeCanvas(W, H);
    const bctx = blurred.getContext('2d', { willReadFrequently: true });
    if (!bctx) return null;
    bctx.filter = `blur(${r}px)`;
    bctx.drawImage(sampleCanvas, 0, 0);
    const D = bctx.getImageData(0, 0, W, H).data;
    for (let i = 0; i < N; i++) {
      if (hasModel[i] || D[i * 4 + 3] <= 40) continue;
      hasModel[i] = 1;
      model[i * 3] = D[i * 4];
      model[i * 3 + 1] = D[i * 4 + 1];
      model[i * 3 + 2] = D[i * 4 + 2];
    }
  }
  const away = new Float32Array(N); // distance of each pixel from the backdrop model
  for (let i = 0; i < N; i++) {
    const k = i * 4;
    away[i] = hasModel[i]
      ? Math.abs(P[k] - model[i * 3]) + Math.abs(P[k + 1] - model[i * 3 + 1]) + Math.abs(P[k + 2] - model[i * 3 + 2])
      : 999;
  }

  // 3. backdrop: matches the model, smooth, connected to the border
  const backdrop = flood(W, H, seedBorder, (_from, to) => away[to] < matchMax && contrast[to] < smoothMax * 1.5);

  // 4. person: the rest, cleaned of 1-px specks, connected to the bottom edge
  let person = new Uint8Array(N);
  for (let i = 0; i < N; i++) person[i] = backdrop[i] ? 0 : 1;
  person = morph(morph(person, W, H, 1, true), W, H, 1, false);
  person = flood(
    W,
    H,
    (push) => {
      for (let x = 0; x < W; x++) push((H - 1) * W + x);
    },
    (_from, to) => person[to] === 1
  );

  // soft outline: solid inside, graded by distance from the backdrop model in a thin band
  const inner = morph(person, W, H, 2, true);
  const outer = morph(person, W, H, 3, false);
  const out = sctx.createImageData(W, H);
  for (let i = 0; i < N; i++) {
    const k = i * 4;
    const a = inner[i] ? 1 : !outer[i] ? 0 : Math.min(1, Math.max(0, (away[i] - edgeLo) / (edgeHi - edgeLo)));
    out.data[k] = out.data[k + 1] = out.data[k + 2] = 255;
    out.data[k + 3] = Math.round(a * 255);
  }
  sctx.clearRect(0, 0, W, H);
  sctx.putImageData(out, 0, 0);
  const soft = makeCanvas(W, H);
  const softCtx = soft.getContext('2d');
  if (!softCtx) return sampleCanvas.toDataURL('image/png');
  softCtx.filter = 'blur(0.6px)';
  softCtx.drawImage(sampleCanvas, 0, 0);
  return soft.toDataURL('image/png');
}

function makeCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * 4-way flood fill: starts from the pixels `seeds` pushes (each is accepted unconditionally)
 * and steps to a neighbour `to` from `from` whenever `accept(from, to)` holds.
 */
function flood(
  W: number,
  H: number,
  seeds: (push: (i: number) => void) => void,
  accept: (from: number, to: number) => boolean
): Uint8Array {
  const N = W * H;
  const out = new Uint8Array(N);
  const queue = new Int32Array(N);
  let head = 0;
  let tail = 0;
  seeds((i) => {
    if (!out[i] && accept(i, i)) {
      out[i] = 1;
      queue[tail++] = i;
    }
  });
  const visit = (from: number, to: number) => {
    if (!out[to] && accept(from, to)) {
      out[to] = 1;
      queue[tail++] = to;
    }
  };
  while (head < tail) {
    const i = queue[head++];
    const x = i % W;
    if (x > 0) visit(i, i - 1);
    if (x < W - 1) visit(i, i + 1);
    if (i >= W) visit(i, i - W);
    if (i < N - W) visit(i, i + W);
  }
  return out;
}

/**
 * Square-kernel erosion or dilation of a 0/1 mask, as two 1-D passes with running counts,
 * so the cost does not grow with the radius. Pixels beyond the edge repeat the edge pixel.
 */
function morph(src: Uint8Array, W: number, H: number, r: number, erode: boolean): Uint8Array {
  const N = W * H;
  const tmp = new Uint8Array(N);
  const out = new Uint8Array(N);
  const need = erode ? 2 * r + 1 : 1; // erode: every pixel in the window set; dilate: any
  for (let y = 0; y < H; y++) {
    const row = y * W;
    let count = 0;
    for (let t = -r; t <= r; t++) count += src[row + Math.min(W - 1, Math.max(0, t))];
    for (let x = 0; x < W; x++) {
      tmp[row + x] = count >= need ? 1 : 0;
      count += src[row + Math.min(W - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < W; x++) {
    let count = 0;
    for (let t = -r; t <= r; t++) count += tmp[Math.min(H - 1, Math.max(0, t)) * W + x];
    for (let y = 0; y < H; y++) {
      out[y * W + x] = count >= need ? 1 : 0;
      count += tmp[Math.min(H - 1, y + r + 1) * W + x] - tmp[Math.max(0, y - r) * W + x];
    }
  }
  return out;
}
