/** Draws a river in rural Bangladesh at night: hills, palms, boat, fireflies. */

type Ctx = CanvasRenderingContext2D;
type Palm = { x: number; height: number; lean: number; near: boolean };
type Blade = { x: number; height: number; lean: number; plume: boolean };
type Firefly = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  life: number;
};

const TAU = Math.PI * 2;

/** Small seeded generator, so the landscape is the same on every visit. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const layer = (width: number, height: number, ratio: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  const ctx = canvas.getContext('2d')!;
  ctx.scale(ratio, ratio);
  return { canvas, ctx };
};

const glowSprite = () => {
  const { canvas, ctx } = layer(64, 64, 2);
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, 'rgba(250, 255, 214, 1)');
  glow.addColorStop(0.09, 'rgba(206, 255, 140, 0.95)');
  glow.addColorStop(0.2, 'rgba(130, 240, 120, 0.32)');
  glow.addColorStop(1, 'rgba(61, 220, 151, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  return canvas;
};

export const createRiverScene = (view: HTMLCanvasElement) => {
  const out = view.getContext('2d')!;
  const sprite = glowSprite();
  const pointer = { x: 0, y: 0, active: false };
  let palms: Palm[] = [];
  let blades: Blade[] = [];
  let fireflies: Firefly[] = [];
  let width = 0;
  let height = 0;
  let shore = 0;
  let ratio = 1;
  let land = layer(1, 1, 1);
  let scene = layer(1, 1, 1);
  let moon = { x: 0, y: 0, r: 0 };

  const drawLand = () => {
    const random = seeded(29);
    const { ctx } = land;

    const sky = ctx.createLinearGradient(0, 0, 0, shore);
    sky.addColorStop(0, '#08090c');
    sky.addColorStop(0.35, '#071411');
    sky.addColorStop(0.75, '#0e3a2d');
    sky.addColorStop(1, '#2a7d5b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, shore);

    for (let i = 0; i < width / 6; i++) {
      const size = random() < 0.1 ? 1.9 : 1.1;
      ctx.fillStyle = `rgba(224, 255, 240, ${0.15 + random() * 0.6})`;
      ctx.fillRect(random() * width, random() * shore * 0.72, size, size);
    }

    const halo = ctx.createRadialGradient(
      moon.x,
      moon.y,
      moon.r * 0.8,
      moon.x,
      moon.y,
      moon.r * 6,
    );
    halo.addColorStop(0, 'rgba(226, 255, 224, 0.42)');
    halo.addColorStop(0.3, 'rgba(120, 230, 170, 0.14)');
    halo.addColorStop(1, 'rgba(61, 220, 151, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, shore);
    ctx.fillStyle = '#f3f8dc';
    ctx.beginPath();
    ctx.arc(moon.x, moon.y, moon.r, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(178, 200, 160, 0.35)';
    [
      [-0.35, -0.2, 0.22],
      [0.25, 0.1, 0.3],
      [-0.1, 0.5, 0.16],
      [0.3, -0.5, 0.12],
    ].forEach(([dx, dy, r]) => {
      ctx.beginPath();
      ctx.arc(moon.x + dx * moon.r, moon.y + dy * moon.r, r * moon.r, 0, TAU);
      ctx.fill();
    });

    // Hills, from the misty far range to the dark near one
    const high = Math.min(height * (width < 700 ? 0.21 : 0.27), 230);
    const hills = [
      { color: '#23694f', base: 0.72, wave: 0.26, scale: 250, trees: 0 },
      { color: '#17503c', base: 0.5, wave: 0.24, scale: 190, trees: 1.5 },
      { color: '#0e372a', base: 0.31, wave: 0.17, scale: 150, trees: 3.5 },
      { color: '#08211a', base: 0.13, wave: 0.08, scale: 115, trees: 7 },
    ];
    hills.forEach(({ color, base, wave, scale, trees }, i) => {
      const shift = 400 * i + 90;
      ctx.beginPath();
      ctx.moveTo(0, shore);
      for (let x = 0; x <= width + 3; x += 3) {
        const p = (x + shift) / scale;
        const ridge =
          Math.sin(p) * 0.6 + Math.sin(p * 2.1 + i) * 0.3 + Math.sin(p * 0.43);
        const canopy =
          trees *
          (Math.abs(Math.sin(x * 0.11 + i)) +
            Math.abs(Math.sin(x * 0.047)) +
            random() * 0.3);
        ctx.lineTo(x, shore - high * (base + (ridge * wave) / 1.5) - canopy);
      }
      ctx.lineTo(width, shore);
      ctx.fillStyle = color;
      ctx.fill();

      const mist = ctx.createLinearGradient(0, shore - high * base, 0, shore);
      mist.addColorStop(0, 'rgba(140, 235, 190, 0)');
      mist.addColorStop(1, `rgba(140, 235, 190, ${[0.24, 0.16, 0.1, 0][i]})`);
      ctx.fillStyle = mist;
      ctx.fill();
    });

    // A small home with a lamp under the trees
    const home = width * (width < 700 ? 0.24 : 0.2);
    ctx.fillStyle = '#04110d';
    ctx.fillRect(home - 15, shore - 17, 30, 17);
    ctx.beginPath();
    ctx.moveTo(home - 23, shore - 15);
    ctx.quadraticCurveTo(home, shore - 40, home + 23, shore - 15);
    ctx.fill();
    const lamp = ctx.createRadialGradient(
      home,
      shore - 8,
      0,
      home,
      shore - 8,
      34,
    );
    lamp.addColorStop(0, 'rgba(255, 200, 110, 0.55)');
    lamp.addColorStop(1, 'rgba(255, 190, 100, 0)');
    ctx.fillStyle = lamp;
    ctx.fillRect(home - 34, shore - 42, 68, 42);
    ctx.fillStyle = '#ffd58a';
    ctx.fillRect(home - 3, shore - 12, 6, 9);

    ctx.fillStyle = '#04110d';
    ctx.fillRect(0, shore - 4, width, 4);
  };

  const plant = () => {
    const random = seeded(113);
    const small = width < 700;
    const spots = small
      ? [0.05, 0.14, 0.36, 0.9, 0.98]
      : [0.02, 0.055, 0.1, 0.155, 0.255, 0.285, 0.87, 0.925, 0.965];
    palms = spots.map((x, i) => ({
      x: x * width,
      height: (small ? 78 : 104) + random() * 66,
      lean: (random() - 0.5) * 46,
      near: i % 3 === 0,
    }));

    // Kash grass in both front corners
    const reach = small ? width * 0.3 : Math.min(width * 0.27, 400);
    blades = Array.from({ length: small ? 70 : 170 }, (_, i) => {
      const d = random() ** 1.5;
      const left = i % 2 === 0;
      return {
        x: left ? d * reach : width - d * reach,
        height: (1 - d * 0.72) * (small ? 105 : 165) * (0.55 + random() * 0.55),
        lean: (left ? 1 : -1) * (8 + random() * 34),
        plume: random() < 0.24,
      };
    });
  };

  const drawPalm = (ctx: Ctx, palm: Palm, time: number) => {
    const sway = Math.sin(time * 0.7 + palm.x * 0.01) * 4;
    const topX = palm.x + palm.lean + sway;
    const topY = shore - palm.height;
    ctx.strokeStyle = '#04110d';
    ctx.fillStyle = '#04110d';
    ctx.lineCap = 'round';
    ctx.lineWidth = palm.near ? 4.5 : 3.4;
    ctx.beginPath();
    ctx.moveTo(palm.x, shore);
    ctx.quadraticCurveTo(palm.x, shore - palm.height * 0.6, topX, topY);
    ctx.stroke();

    const size = palm.height * 0.36;
    for (let i = 0; i < 11; i++) {
      const angle = Math.PI * (1.12 - (i / 10) * 1.24);
      const bend = Math.sin(time * 0.9 + i + palm.x) * 2.5;
      const endX = topX + Math.cos(angle) * size;
      const endY = topY - Math.sin(angle) * size * 0.62 + size * 0.3 + bend;
      const midX = topX + Math.cos(angle) * size * 0.55;
      const midY = topY - Math.sin(angle) * size * 0.8 - size * 0.12;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(midX, midY - 4, endX, endY);
      ctx.quadraticCurveTo(midX, midY + size * 0.24, topX, topY + 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(topX - 3, topY + 4, 3, 0, TAU);
    ctx.arc(topX + 3, topY + 5, 3, 0, TAU);
    ctx.fill();
  };

  const drawRiver = (time: number) => {
    const depth = height - shore;
    out.fillStyle = '#04100c';
    out.fillRect(0, shore, width, depth);
    for (let d = 0; d < depth; d += 2) {
      const from = (shore - 1 - d * 1.35) * ratio;
      if (from < 0) break;
      const shift =
        (Math.sin(d * 0.5 + time * 1.3) + Math.sin(d * 0.19 - time * 0.8)) *
        (0.8 + d * 0.03);
      out.globalAlpha = 0.72 * (1 - (d / depth) * 0.75);
      out.drawImage(
        scene.canvas,
        0,
        from,
        scene.canvas.width,
        2 * ratio,
        shift,
        shore + d,
        width,
        2,
      );
    }

    // Moonlight on the ripples
    out.fillStyle = '#e9ffd9';
    for (let i = 0; i < 46; i++) {
      const p = i / 46;
      const spread = moon.r * (0.35 + p * 1.5);
      const x = moon.x + Math.sin(i * 12.9 + time * 0.35) * spread;
      const shine = Math.sin(time * 1.6 + i * 2.4);
      if (shine < 0) continue;
      out.globalAlpha = shine * 0.5 * (1 - p * 0.65);
      out.fillRect(
        x - 7 - p * 9,
        shore + 4 + p * depth * 0.92,
        14 + p * 18,
        1.5,
      );
    }
    out.globalAlpha = 1;
  };

  const boatShape = (time: number, lit: boolean) => {
    // Hull with raised ends
    out.fillStyle = lit ? '#24160d' : '#050d0a';
    out.beginPath();
    out.moveTo(-76, -20);
    out.quadraticCurveTo(-52, -4, 0, -4);
    out.quadraticCurveTo(52, -4, 80, -25);
    out.quadraticCurveTo(58, 9, 0, 9);
    out.quadraticCurveTo(-56, 9, -76, -20);
    out.fill();
    out.strokeStyle = '#8b5a2e';
    out.lineWidth = 1.4;
    out.beginPath();
    out.moveTo(-76, -20);
    out.quadraticCurveTo(-52, -4, 0, -4);
    out.quadraticCurveTo(52, -4, 80, -25);
    out.stroke();

    // Plank seats across the open hull
    out.strokeStyle = '#a06c38';
    out.lineWidth = 2.6;
    [
      [-26, -5.6],
      [2, -4.6],
      [30, -6.6],
    ].forEach(([x, y]) => {
      out.beginPath();
      out.moveTo(x - 7, y);
      out.lineTo(x + 7, y);
      out.stroke();
    });

    // Boatman with a pole
    const push = Math.sin(time * 0.9) * 0.09;
    out.save();
    out.translate(-54, -9);
    out.rotate(push);
    out.strokeStyle = '#b98a50';
    out.lineWidth = 1.8;
    out.beginPath();
    out.moveTo(16, -52);
    out.lineTo(-20, 27);
    out.stroke();
    out.fillStyle = '#3ddc97';
    out.fillRect(-5, -15, 9, 15);
    out.fillStyle = '#e9efe6';
    out.fillRect(-5, -28, 9, 14);
    out.strokeStyle = '#b57c50';
    out.lineWidth = 2.4;
    out.beginPath();
    out.moveTo(2, -26);
    out.lineTo(5, -28);
    out.moveTo(1, -20);
    out.lineTo(0, -17);
    out.stroke();
    out.fillStyle = '#b57c50';
    out.beginPath();
    out.arc(0, -32, 3.8, 0, TAU);
    out.fill();
    out.fillStyle = '#d23f3f';
    out.fillRect(-4, -36, 8, 3);
    out.restore();

    // Lantern at the bow
    out.strokeStyle = '#8b5a2e';
    out.lineWidth = 1.2;
    out.beginPath();
    out.moveTo(48, -10);
    out.lineTo(48, -32);
    out.lineTo(55, -32);
    out.stroke();
    out.fillStyle = '#ffe2a0';
    out.fillRect(52.5, -30, 5, 7);
  };

  const drawBoat = (time: number) => {
    const small = width < 700;
    const size = small ? 0.8 : 1.15;
    const span = width + 260;
    const x = ((time * 11 + width * 0.42) % span) - 130;
    const y = shore + (height - shore) * (small ? 0.36 : 0.42);
    const bob = Math.sin(time * 1.1) * 1.6;

    out.save();
    out.translate(x, y + 9 * size);
    out.scale(size, -size * 0.8);
    out.globalAlpha = 0.34;
    out.translate(0, 9);
    boatShape(time, false);
    out.restore();

    out.save();
    out.translate(x, y + bob);
    out.scale(size, size);
    const light = out.createRadialGradient(55, -26, 0, 55, -26, 80);
    light.addColorStop(0, 'rgba(255, 200, 110, 0.6)');
    light.addColorStop(0.35, 'rgba(255, 180, 90, 0.16)');
    light.addColorStop(1, 'rgba(255, 170, 80, 0)');
    out.fillStyle = light;
    out.fillRect(-25, -106, 160, 160);
    boatShape(time, true);
    out.restore();
  };

  const drawGrass = (time: number) => {
    out.lineCap = 'round';
    blades.forEach((blade, i) => {
      const sway = Math.sin(time * 1.1 + blade.x * 0.012 + i) * 5;
      const x = blade.x + blade.lean + sway;
      const y = height - blade.height;
      out.strokeStyle = i % 3 ? '#0a2a1f' : '#12412f';
      out.lineWidth = 2;
      out.beginPath();
      out.moveTo(blade.x, height + 4);
      out.quadraticCurveTo(blade.x, height - blade.height * 0.6, x, y);
      out.stroke();
      if (blade.plume) {
        const tilt = blade.lean * 0.35 + sway * 0.6;
        out.strokeStyle = 'rgba(214, 240, 218, 0.62)';
        out.lineWidth = 4.5;
        out.beginPath();
        out.moveTo(x, y);
        out.quadraticCurveTo(x + tilt * 0.3, y - 14, x + tilt, y - 25);
        out.stroke();
      }
    });
  };

  const addFirefly = (x: number, y: number, life: number, push = 12) => {
    const angle = Math.random() * TAU;
    const speed = push * (0.4 + Math.random());
    fireflies.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 16 + Math.random() * 20,
      phase: Math.random() * TAU,
      life,
    });
  };

  const drawFireflies = (time: number, step: number) => {
    const top = height * 0.5;
    fireflies = fireflies.filter((fly) => {
      fly.vx += (Math.random() - 0.5) * 95 * step;
      fly.vy += (Math.random() - 0.5) * 80 * step;
      if (pointer.active) {
        const dx = pointer.x - fly.x;
        const dy = pointer.y - fly.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 300 && distance > 28) {
          fly.vx += (dx / distance) * 85 * step;
          fly.vy += (dy / distance) * 85 * step;
        }
      } else if (fly.y < top) {
        fly.vy += 16 * step;
      }
      if (fly.y > height - 20) fly.vy -= 40 * step;
      const drag = 1 - 0.9 * step;
      fly.vx *= drag;
      fly.vy *= drag;
      fly.x = (fly.x + fly.vx * step + width) % width;
      fly.y += fly.vy * step;
      fly.life -= step;

      const blink = 0.3 + 0.7 * Math.max(0, Math.sin(time * 1.5 + fly.phase));
      out.globalAlpha = blink * Math.min(1, fly.life / 2);
      out.drawImage(
        sprite,
        fly.x - fly.size / 2,
        fly.y - fly.size / 2,
        fly.size,
        fly.size,
      );
      return fly.life > 0;
    });
    out.globalAlpha = 1;
  };

  return {
    resize() {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = view.clientWidth;
      height = view.clientHeight;
      shore = Math.round(height * 0.775);
      const small = width < 700;
      moon = small
        ? { x: width * 0.84, y: height * 0.19, r: 19 }
        : {
            x: width * (width < 1000 ? 0.86 : 0.79),
            y: shore - Math.min(height * 0.27, 230) * 1.08,
            r: 44,
          };
      view.width = Math.round(width * ratio);
      view.height = Math.round(height * ratio);
      out.setTransform(ratio, 0, 0, ratio, 0, 0);
      land = layer(width, shore, ratio);
      scene = layer(width, shore, ratio);
      drawLand();
      plant();
      if (!fireflies.length) {
        const count = small ? 22 : 46;
        for (let i = 0; i < count; i++) {
          addFirefly(
            Math.random() * width,
            height * (0.56 + Math.random() * 0.4),
            Infinity,
          );
        }
      }
    },
    draw(time: number, step: number) {
      const { ctx } = scene;
      ctx.drawImage(land.canvas, 0, 0, width, shore);
      palms.forEach((palm) => drawPalm(ctx, palm, time));

      out.drawImage(scene.canvas, 0, 0, width, shore);
      drawRiver(time);
      drawBoat(time);
      drawGrass(time);
      drawFireflies(time, step);
    },
    point(x: number, y: number) {
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    },
    leave() {
      pointer.active = false;
    },
    release(x: number, y: number) {
      if (fireflies.length > 160) return;
      for (let i = 0; i < 14; i++) addFirefly(x, y, 9 + Math.random() * 5, 95);
    },
  };
};
