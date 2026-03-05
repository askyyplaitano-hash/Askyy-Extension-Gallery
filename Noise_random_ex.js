class NoiseRandomExtension {
  constructor() {
    this._seed = Math.random() * 65536 | 0;
    this._perm = this._buildPerm();
  }

  _buildPerm() {
    const p = Array.from({length: 256}, (_, i) => i);
    let s = this._seed;
    for (let i = 255; i > 0; i--) {
      s = (s * 1664525 + 1013904223) & 0xffffffff;
      const j = ((s >>> 0) % (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    return [...p, ...p];
  }

  _fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  _lerp(a, b, t) { return a + t * (b - a); }
  _grad(h, x, y) {
    h &= 7;
    const u = h < 4 ? x : y;
    const v = h < 4 ? y : x;
    return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
  }

  _perlin2d(x, y) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
    x -= Math.floor(x); y -= Math.floor(y);
    const u = this._fade(x), v = this._fade(y);
    const p = this._perm;
    const a = p[X] + Y, b = p[X + 1] + Y;
    return this._lerp(
      this._lerp(this._grad(p[a], x, y),     this._grad(p[b], x - 1, y),     u),
      this._lerp(this._grad(p[a + 1], x, y - 1), this._grad(p[b + 1], x - 1, y - 1), u),
      v
    );
  }

  getInfo() {
    return {
      id: "noiserandom",
      name: "Noise & Random",
      color1: "#1565c0",
      color2: "#64b5f6",
      color3: "#0d47a1",
      blocks: [
        {
          opcode: "perlinNoise",
          blockType: Scratch.BlockType.REPORTER,
          text: "perlin noise x [X] y [Y]",
          arguments: {
            X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 },
            Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "perlinOctaves",
          blockType: Scratch.BlockType.REPORTER,
          text: "perlin x [X] y [Y] octaves [O] persistence [P]",
          arguments: {
            X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 },
            Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 },
            O: { type: Scratch.ArgumentType.NUMBER, defaultValue: 4 },
            P: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "setSeed",
          blockType: Scratch.BlockType.COMMAND,
          text: "set noise seed to [SEED]",
          arguments: { SEED: { type: Scratch.ArgumentType.NUMBER, defaultValue: 42 } }
        },
        {
          opcode: "getSeed",
          blockType: Scratch.BlockType.REPORTER,
          text: "current noise seed"
        },
        {
          opcode: "seededRandom",
          blockType: Scratch.BlockType.REPORTER,
          text: "seeded random with seed [S]",
          arguments: { S: { type: Scratch.ArgumentType.NUMBER, defaultValue: 42 } }
        },
        {
          opcode: "randomRange",
          blockType: Scratch.BlockType.REPORTER,
          text: "random between [MIN] and [MAX]",
          arguments: {
            MIN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            MAX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
          }
        },
        {
          opcode: "randomInt",
          blockType: Scratch.BlockType.REPORTER,
          text: "random integer between [MIN] and [MAX]",
          arguments: {
            MIN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            MAX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 6 }
          }
        },
        {
          opcode: "randomBool",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "random boolean [CHANCE]% true",
          arguments: { CHANCE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 } }
        },
        {
          opcode: "randomFrom",
          blockType: Scratch.BlockType.REPORTER,
          text: "random item from [LIST]",
          arguments: { LIST: { type: Scratch.ArgumentType.STRING, defaultValue: "a,b,c,d" } }
        },
        {
          opcode: "shuffleList",
          blockType: Scratch.BlockType.REPORTER,
          text: "shuffle list [LIST]",
          arguments: { LIST: { type: Scratch.ArgumentType.STRING, defaultValue: "1,2,3,4,5" } }
        },
        {
          opcode: "weightedRandom",
          blockType: Scratch.BlockType.REPORTER,
          text: "weighted random items [ITEMS] weights [WEIGHTS]",
          arguments: {
            ITEMS:   { type: Scratch.ArgumentType.STRING, defaultValue: "a,b,c" },
            WEIGHTS: { type: Scratch.ArgumentType.STRING, defaultValue: "1,2,3" }
          }
        },
        {
          opcode: "rollDice",
          blockType: Scratch.BlockType.REPORTER,
          text: "roll [N]d[SIDES]",
          arguments: {
            N:     { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 },
            SIDES: { type: Scratch.ArgumentType.NUMBER, defaultValue: 6 }
          }
        },
        {
          opcode: "normalRandom",
          blockType: Scratch.BlockType.REPORTER,
          text: "normal random mean [M] std [S]",
          arguments: {
            M: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            S: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
          }
        },
        {
          opcode: "whiteNoise",
          blockType: Scratch.BlockType.REPORTER,
          text: "white noise"
        },
        {
          opcode: "valueNoise",
          blockType: Scratch.BlockType.REPORTER,
          text: "value noise x [X] y [Y] scale [SC]",
          arguments: {
            X:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            Y:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            SC: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
          }
        },
        {
          opcode: "randomUUID",
          blockType: Scratch.BlockType.REPORTER,
          text: "random UUID"
        },
        {
          opcode: "coinFlip",
          blockType: Scratch.BlockType.REPORTER,
          text: "flip coin"
        },
        {
          opcode: "pickUnique",
          blockType: Scratch.BlockType.REPORTER,
          text: "pick [N] unique items from [LIST]",
          arguments: {
            N:    { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 },
            LIST: { type: Scratch.ArgumentType.STRING, defaultValue: "a,b,c,d,e" }
          }
        },
        {
          opcode: "noiseRange",
          blockType: Scratch.BlockType.REPORTER,
          text: "perlin noise x [X] y [Y] mapped [MIN] to [MAX]",
          arguments: {
            X:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 },
            Y:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 },
            MIN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            MAX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
          }
        },
        {
          opcode: "randomColor",
          blockType: Scratch.BlockType.REPORTER,
          text: "random hex color"
        }
      ]
    };
  }

  perlinNoise(a) {
    return this._perlin2d(a.X, a.Y).toFixed(4);
  }

  perlinOctaves(a) {
    let total = 0, freq = 1, amp = 1, max = 0;
    const oct = Math.min(8, Math.max(1, Math.floor(a.O)));
    for (let i = 0; i < oct; i++) {
      total += this._perlin2d(a.X * freq, a.Y * freq) * amp;
      max += amp;
      amp *= a.P;
      freq *= 2;
    }
    return (total / max).toFixed(4);
  }

  setSeed(a) {
    this._seed = Math.floor(a.SEED) & 0xffffffff;
    this._perm = this._buildPerm();
  }

  getSeed() { return this._seed; }

  seededRandom(a) {
    let s = (Math.floor(a.S) ^ 0xdeadbeef) >>> 0;
    s = Math.imul(s ^ s >>> 16, 0x45d9f3b);
    s = Math.imul(s ^ s >>> 16, 0x45d9f3b);
    s = s ^ s >>> 16;
    return ((s >>> 0) / 0xffffffff).toFixed(6);
  }

  randomRange(a) { return (Math.random() * (a.MAX - a.MIN) + a.MIN).toFixed(4); }
  randomInt(a)   { return Math.floor(Math.random() * (a.MAX - a.MIN + 1)) + a.MIN; }
  randomBool(a)  { return Math.random() * 100 < a.CHANCE; }

  randomFrom(a) {
    const items = a.LIST.split(",").map(s => s.trim()).filter(Boolean);
    return items.length ? items[Math.floor(Math.random() * items.length)] : "";
  }

  shuffleList(a) {
    const arr = a.LIST.split(",").map(s => s.trim());
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join(",");
  }

  weightedRandom(a) {
    const items = a.ITEMS.split(",").map(s => s.trim());
    const weights = a.WEIGHTS.split(",").map(Number);
    const total = weights.reduce((s, w) => s + w, 0);
    let r = Math.random() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  rollDice(a) {
    let sum = 0;
    for (let i = 0; i < Math.max(1, Math.floor(a.N)); i++)
      sum += Math.floor(Math.random() * Math.max(2, Math.floor(a.SIDES))) + 1;
    return sum;
  }

  normalRandom(a) {
    let u = 0, v = 0;
    while (!u) u = Math.random();
    while (!v) v = Math.random();
    return (a.M + a.S * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)).toFixed(4);
  }

  whiteNoise() { return (Math.random() * 2 - 1).toFixed(4); }

  valueNoise(a) {
    const xi = Math.floor(a.X / a.SC), yi = Math.floor(a.Y / a.SC);
    const hash = (x, y) => { let h = x * 374761393 + y * 668265263; h = (h ^ h >> 13) * 1274126177; return ((h ^ h >> 16) >>> 0) / 0xffffffff; };
    const fx = (a.X / a.SC) - xi, fy = (a.Y / a.SC) - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return this._lerp(this._lerp(hash(xi,yi), hash(xi+1,yi), u), this._lerp(hash(xi,yi+1), hash(xi+1,yi+1), u), v).toFixed(4);
  }

  randomUUID() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  coinFlip() { return Math.random() < 0.5 ? "heads" : "tails"; }

  pickUnique(a) {
    const arr = a.LIST.split(",").map(s => s.trim()).filter(Boolean);
    const n = Math.min(a.N, arr.length);
    const shuffled = this.shuffleList({ LIST: arr.join(",") }).split(",");
    return shuffled.slice(0, n).join(",");
  }

  noiseRange(a) {
    const n = (this._perlin2d(a.X, a.Y) + 1) / 2;
    return (a.MIN + n * (a.MAX - a.MIN)).toFixed(2);
  }

  randomColor() {
    return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
  }
}

Scratch.extensions.register(new NoiseRandomExtension());
