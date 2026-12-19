/*
 * Falling rose petals, drawn on one canvas.
 *
 * Each petal is a painted sprite with its own fall speed, sway, spin and
 * tumble. The tumble is faked by squashing the sprite along one axis (a petal
 * turning edge-on), showing a darker copy while its underside faces us.
 * A face-on petal catches more air and falls slower, which is what gives the
 * fluttering, see-sawing descent of a real one.
 *
 * Plain JavaScript, no dependencies — RosePetals.jsx is the React wrapper.
 */

const TAU = Math.PI * 2;
const LAYER_ORDER = ['background', 'midground', 'foreground']; // drawn far to near
const SPRITE_SIDE = 112; // sprites are pre-drawn at this size (longest side)

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (range) => rand(range[0], range[1]);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smooth = (t) => t * t * (3 - 2 * t);

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/* A copy of the petal ready for fast drawing: scaled, optionally blurred, optionally shaded. */
function prepareSprite(img, { blur = 0, shade = 0 }) {
  const k = SPRITE_SIDE / Math.max(img.width, img.height);
  const w = Math.round(img.width * k);
  const h = Math.round(img.height * k);
  const pad = blur ? Math.ceil(blur * 6) : 0;
  const canvas = document.createElement('canvas');
  canvas.width = w + pad * 2;
  canvas.height = h + pad * 2;
  const ctx = canvas.getContext('2d');

  if (blur && typeof ctx.filter === 'string') {
    // `blur` is given in CSS pixels at the size the petal is shown; scale it to the sprite.
    ctx.filter = `blur(${blur * 2.2}px)`;
    ctx.drawImage(img, pad, pad, w, h);
    ctx.filter = 'none';
  } else if (blur) {
    // Safari has no canvas filters: soften by shrinking the petal and stretching it back.
    const small = document.createElement('canvas');
    small.width = Math.max(1, Math.round(w / 5));
    small.height = Math.max(1, Math.round(h / 5));
    small.getContext('2d').drawImage(img, 0, 0, small.width, small.height);
    ctx.drawImage(small, pad, pad, w, h);
  } else {
    ctx.drawImage(img, pad, pad, w, h);
  }

  if (shade) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = `rgba(52, 0, 12, ${shade})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // `fit` is how much larger the canvas is than the petal inside it.
  return { canvas, aspect: canvas.height / canvas.width, fit: canvas.width / w };
}

export function createPetalFall(canvas, sources, config) {
  const ctx = canvas.getContext('2d');
  const layers = LAYER_ORDER.map((name) => ({ ...config.layers[name], petals: [] }));
  const shareTotal = layers.reduce((sum, layer) => sum + layer.share, 0);

  let sprites = null; // per layer: [{ top, under }] for every petal shape
  let width = 0;
  let height = 0;
  let ratio = 1;
  let scale = 1; // petal size grows a little on wide screens
  let fallScale = 1; // speeds follow the screen height, so a fall takes about as long everywhere
  let frame = 0;
  let last = 0;
  let clock = 0; // seconds the animation has run, for the wind
  let showerClock = Infinity; // seconds since the current shower began
  let spawning = false;
  let spawnDebt = 0;
  let wantsStart = false;
  let destroyed = false;
  const windSeed = [rand(0, TAU), rand(0, TAU), rand(0, TAU)];

  const ready = Promise.all(sources.map(loadImage)).then((images) => {
    sprites = layers.map((layer) =>
      images.map((img) => ({
        top: prepareSprite(img, { blur: layer.blur }),
        under: prepareSprite(img, { blur: layer.blur, shade: 0.3 }),
      })),
    );
  });

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const r = Math.min(window.devicePixelRatio || 1, config.maxPixelRatio);
    if (w === width && h === height && r === ratio) return;
    width = w;
    height = h;
    ratio = r;
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
    scale = clamp(w / 420, 1, 1.5);
    fallScale = clamp(h / 780, 0.8, 1.5);
  }

  /* Petals per second right now: the shower, easing down into the gentle fall. */
  function currentRate() {
    if (!spawning) return 0;
    const density = clamp(width / 420, 1, 2.6); // wider screens need more petals to look as full
    const { showerDuration, transitionDuration, showerRate, gentleRate } = config;
    let rate = gentleRate;
    if (showerClock < showerDuration) rate = showerRate;
    else if (showerClock < showerDuration + transitionDuration) {
      rate = showerRate + (gentleRate - showerRate) * smooth((showerClock - showerDuration) / transitionDuration);
    }
    return rate * density;
  }

  function addPetal(inAir = false) {
    let roll = Math.random() * shareTotal;
    let index = 0;
    while (index < layers.length - 1 && roll > layers[index].share) roll -= layers[index++].share;
    const layer = layers[index];

    const size = pick(layer.size) * scale;
    const tumbles = Math.random() < 0.45; // the rest only rock from side to side
    layer.petals.push({
      shape: Math.floor(Math.random() * sprites[index].length),
      size,
      x: rand(-0.12, 1.12) * width,
      // Petals start at different heights above the screen, so they never arrive in a row.
      y: inAir ? rand(-0.3, 0.6) * height : -size - rand(0, 0.3) * height,
      speed: pick(layer.speed) * fallScale * rand(0.9, 1.1),
      opacity: pick(layer.opacity),
      age: 0,
      // Sway: two overlapping waves, so the path never quite repeats.
      swayPhase: rand(0, TAU),
      swayRate: rand(0.7, 1.9),
      swayReach: (Math.random() < 0.25 ? rand(2, 8) : rand(10, 34)) * layer.drift, // a quarter fall almost straight
      sway2Phase: rand(0, TAU),
      sway2Rate: rand(0.25, 0.6),
      sway2Reach: rand(4, 16) * layer.drift,
      // Its own sideways drift, re-aimed every few seconds.
      drift: rand(-10, 10) * layer.drift,
      driftGoal: rand(-14, 14) * layer.drift,
      driftTimer: rand(1.5, 4.5),
      // Spin in the plane of the screen.
      angle: rand(0, TAU),
      spin: rand(0.15, 1.3) * (Math.random() < 0.5 ? -1 : 1),
      rock: rand(0.15, 0.6),
      // Tumble: turning over, or rocking about a resting tilt.
      tumbles,
      flip: rand(0, TAU),
      flipRate: tumbles ? rand(1.1, 3.4) * (Math.random() < 0.5 ? -1 : 1) : rand(1.2, 2.6),
      flipTilt: rand(-0.5, 0.5),
      flipReach: rand(0.5, 1.15),
      curl: rand(0, TAU),
      curlRate: rand(0.5, 1.5),
    });
  }

  function step(dt) {
    clock += dt;
    showerClock += dt;

    // Random gaps between births (a Poisson stream) — no drumbeat, no rows.
    spawnDebt += currentRate() * dt;
    let count = 0;
    layers.forEach((layer) => (count += layer.petals.length));
    while (spawnDebt > 0) {
      if (count++ < config.maxPetals) addPetal();
      spawnDebt += Math.log(1 - Math.random()) || -1e-3;
    }

    // The breeze: slow gusts that swell, fade and now and then turn around.
    const wind =
      config.windBias +
      config.wind *
        (0.55 * Math.sin(clock * 0.21 + windSeed[0]) +
          0.3 * Math.sin(clock * 0.57 + windSeed[1]) +
          0.15 * Math.sin(clock * 1.31 + windSeed[2]));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    layers.forEach((layer, index) => {
      const { petals } = layer;
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.age += dt;

        p.driftTimer -= dt;
        if (p.driftTimer <= 0) {
          p.driftGoal = rand(-14, 14) * layer.drift;
          p.driftTimer = rand(2, 5);
        }
        p.drift += (p.driftGoal - p.drift) * Math.min(1, dt * 0.7);

        p.swayPhase += p.swayRate * dt;
        p.sway2Phase += p.sway2Rate * dt;
        p.flip += p.flipRate * dt;
        p.curl += p.curlRate * dt;

        // How much of the petal's face we see: 1 face-on, 0 edge-on, negative = underside.
        const face = p.tumbles
          ? Math.cos(p.flip)
          : Math.cos(p.flipTilt + p.flipReach * Math.sin(p.flip));
        const facing = Math.abs(face);

        const swing = Math.cos(p.swayPhase);
        const vx =
          wind * layer.drift +
          p.drift +
          p.swayReach * p.swayRate * swing +
          p.sway2Reach * p.sway2Rate * Math.cos(p.sway2Phase);
        // Face-on petals float; edge-on ones slip through the air. They also dip as each swing turns.
        const vy = p.speed * (1.18 - 0.42 * facing) * (1 - 0.12 * Math.abs(swing));

        p.x += vx * dt;
        p.y += vy * dt;
        p.angle += p.spin * dt;

        const reach = p.size * 1.5;
        if (p.y - reach > height || p.x < -0.3 * width - reach || p.x > 1.3 * width + reach) {
          petals[i] = petals[petals.length - 1];
          petals.pop();
          continue;
        }
        if (p.y + reach < 0) continue; // still above the screen

        const pair = sprites[index][p.shape];
        const sprite = face < 0 ? pair.under : pair.top;
        const w = p.size * sprite.fit;
        const h = w * sprite.aspect;
        const turn = p.angle + p.rock * Math.sin(p.swayPhase); // leans into each swing
        const cos = Math.cos(turn) * ratio;
        const sin = Math.sin(turn) * ratio;
        const sx = 0.84 + 0.16 * Math.cos(p.curl);
        const sy = (face < 0 ? -1 : 1) * Math.max(facing, 0.14); // never quite vanishes edge-on

        ctx.globalAlpha = p.opacity * Math.min(1, p.age / 0.6);
        ctx.setTransform(cos * sx, sin * sx, -sin * sy, cos * sy, p.x * ratio, p.y * ratio);
        ctx.drawImage(sprite.canvas, -w / 2, -h / 2, w, h);
      }
    });

    keepClear();
  }

  /*
   * Wipe the petals off anything that must stay fully visible (the QR code, which
   * cannot be scanned with a petal across it). They seem to pass behind it.
   * Done on the canvas rather than with z-index, because the page is its own
   * stacking layer in many browsers and nothing inside it can rise above the canvas.
   */
  function keepClear() {
    if (!config.keepClear) return;
    const targets = document.querySelectorAll(config.keepClear);
    if (!targets.length) return;
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const kx = canvas.width / box.width;
    const ky = canvas.height / box.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    targets.forEach((target) => {
      const r = target.getBoundingClientRect();
      if (r.bottom <= box.top || r.top >= box.bottom || !r.width) return; // off screen
      ctx.clearRect((r.left - box.left) * kx, (r.top - box.top) * ky, r.width * kx, r.height * ky);
    });
  }

  function isEmpty() {
    return layers.every((layer) => layer.petals.length === 0);
  }

  function tick(now) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000); // a stalled tab must not fling petals down the page
    last = now;
    step(dt);
    if (spawning || !isEmpty()) frame = requestAnimationFrame(tick);
  }

  function run() {
    if (frame || destroyed || !sprites || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  const onVisibility = () => (document.hidden ? pause() : run());
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);
  resize();

  return {
    /* Begin (or begin again) with the full shower. */
    start() {
      wantsStart = true;
      ready
        .then(() => {
          if (destroyed || !wantsStart) return;
          spawning = true;
          showerClock = 0;
          spawnDebt = 0;
          resize();
          for (let i = 0; i < config.openingPetals * clamp(width / 420, 1, 2.6); i++) addPetal(true);
          run();
        })
        .catch(() => {
          /* the artwork did not load: the page simply has no petals */
        });
    },
    /* Stop making petals; the ones in the air finish their fall. */
    stop() {
      wantsStart = false;
      spawning = false;
    },
    destroy() {
      destroyed = true;
      pause();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
