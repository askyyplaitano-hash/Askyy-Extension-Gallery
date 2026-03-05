class ColorsDrawingExtension {
  constructor() {
    this._canvas = null;
    this._ctx = null;
  }

  getInfo() {
    return {
      id: "colorsdrawing",
      name: "Colors & Drawing",
      color1: "#e91e63",
      color2: "#f48fb1",
      color3: "#880e4f",
      blocks: [
        {
          opcode: "hexToRgb",
          blockType: Scratch.BlockType.REPORTER,
          text: "hex [HEX] to rgb",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "rgbToHex",
          blockType: Scratch.BlockType.REPORTER,
          text: "rgb [R] [G] [B] to hex",
          arguments: {
            R: { type: Scratch.ArgumentType.NUMBER, defaultValue: 255 },
            G: { type: Scratch.ArgumentType.NUMBER, defaultValue: 76 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 76 }
          }
        },
        {
          opcode: "hexToHsl",
          blockType: Scratch.BlockType.REPORTER,
          text: "hex [HEX] to hsl",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "colorChannel",
          blockType: Scratch.BlockType.REPORTER,
          text: "[CHANNEL] channel of hex [HEX]",
          arguments: {
            CHANNEL: { type: Scratch.ArgumentType.STRING, menu: "channels", defaultValue: "red" },
            HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" }
          }
        },
        {
          opcode: "mixColors",
          blockType: Scratch.BlockType.REPORTER,
          text: "mix [C1] and [C2] amount [T]",
          arguments: {
            C1: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff0000" },
            C2: { type: Scratch.ArgumentType.STRING, defaultValue: "#0000ff" },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "darken",
          blockType: Scratch.BlockType.REPORTER,
          text: "darken [HEX] by [AMT]%",
          arguments: {
            HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" },
            AMT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 20 }
          }
        },
        {
          opcode: "lighten",
          blockType: Scratch.BlockType.REPORTER,
          text: "lighten [HEX] by [AMT]%",
          arguments: {
            HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" },
            AMT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 20 }
          }
        },
        {
          opcode: "invertColor",
          blockType: Scratch.BlockType.REPORTER,
          text: "invert color [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "complementary",
          blockType: Scratch.BlockType.REPORTER,
          text: "complementary of [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "isLight",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [HEX] a light color?",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ffffff" } }
        },
        {
          opcode: "randomColor",
          blockType: Scratch.BlockType.REPORTER,
          text: "random color"
        },
        {
          opcode: "randomPastel",
          blockType: Scratch.BlockType.REPORTER,
          text: "random pastel color"
        },
        {
          opcode: "hslColor",
          blockType: Scratch.BlockType.REPORTER,
          text: "color from hue [H] saturation [S]% lightness [L]%",
          arguments: {
            H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            S: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            L: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 }
          }
        },
        {
          opcode: "gradientStep",
          blockType: Scratch.BlockType.REPORTER,
          text: "gradient from [C1] to [C2] step [STEP] of [TOTAL]",
          arguments: {
            C1: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff0000" },
            C2: { type: Scratch.ArgumentType.STRING, defaultValue: "#0000ff" },
            STEP: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            TOTAL: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
          }
        },
        {
          opcode: "colorDistance",
          blockType: Scratch.BlockType.REPORTER,
          text: "color distance [C1] vs [C2]",
          arguments: {
            C1: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff0000" },
            C2: { type: Scratch.ArgumentType.STRING, defaultValue: "#00ff00" }
          }
        },
        {
          opcode: "hueOf",
          blockType: Scratch.BlockType.REPORTER,
          text: "hue of [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "saturationOf",
          blockType: Scratch.BlockType.REPORTER,
          text: "saturation of [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "luminanceOf",
          blockType: Scratch.BlockType.REPORTER,
          text: "luminance of [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "analogous",
          blockType: Scratch.BlockType.REPORTER,
          text: "analogous colors of [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "triadic",
          blockType: Scratch.BlockType.REPORTER,
          text: "triadic colors of [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff4c4c" } }
        },
        {
          opcode: "colorName",
          blockType: Scratch.BlockType.REPORTER,
          text: "closest color name to [HEX]",
          arguments: { HEX: { type: Scratch.ArgumentType.STRING, defaultValue: "#ff0000" } }
        },
        {
          opcode: "contrastRatio",
          blockType: Scratch.BlockType.REPORTER,
          text: "contrast ratio [C1] vs [C2]",
          arguments: {
            C1: { type: Scratch.ArgumentType.STRING, defaultValue: "#ffffff" },
            C2: { type: Scratch.ArgumentType.STRING, defaultValue: "#000000" }
          }
        }
      ],
      menus: {
        channels: { acceptReporters: true, items: ["red", "green", "blue"] }
      }
    };
  }

  _parseHex(hex) {
    hex = hex.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
    const n = parseInt(hex, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  _toHex(r, g, b) {
    return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  }

  _toHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  _hslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
  }

  hexToRgb(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    return `${r}, ${g}, ${b}`;
  }

  rgbToHex(a) {
    return this._toHex(a.R, a.G, a.B);
  }

  hexToHsl(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    const { h, s, l } = this._toHsl(r, g, b);
    return `${h}, ${s}%, ${l}%`;
  }

  colorChannel(a) {
    const c = this._parseHex(a.HEX);
    return a.CHANNEL === "red" ? c.r : a.CHANNEL === "green" ? c.g : c.b;
  }

  mixColors(a) {
    const c1 = this._parseHex(a.C1), c2 = this._parseHex(a.C2), t = Math.max(0, Math.min(1, a.T));
    return this._toHex(c1.r + (c2.r - c1.r) * t, c1.g + (c2.g - c1.g) * t, c1.b + (c2.b - c1.b) * t);
  }

  darken(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    const f = 1 - a.AMT / 100;
    return this._toHex(r * f, g * f, b * f);
  }

  lighten(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    const f = a.AMT / 100;
    return this._toHex(r + (255 - r) * f, g + (255 - g) * f, b + (255 - b) * f);
  }

  invertColor(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    return this._toHex(255 - r, 255 - g, 255 - b);
  }

  complementary(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    const { h, s, l } = this._toHsl(r, g, b);
    const { r: nr, g: ng, b: nb } = this._hslToRgb((h + 180) % 360, s, l);
    return this._toHex(nr, ng, nb);
  }

  isLight(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 128;
  }

  randomColor() {
    return this._toHex(Math.random() * 255, Math.random() * 255, Math.random() * 255);
  }

  randomPastel() {
    return this._toHex(Math.random() * 127 + 128, Math.random() * 127 + 128, Math.random() * 127 + 128);
  }

  hslColor(a) {
    const { r, g, b } = this._hslToRgb(a.H, a.S, a.L);
    return this._toHex(r, g, b);
  }

  gradientStep(a) {
    const t = (a.STEP - 1) / Math.max(1, a.TOTAL - 1);
    return this.mixColors({ C1: a.C1, C2: a.C2, T: t });
  }

  colorDistance(a) {
    const c1 = this._parseHex(a.C1), c2 = this._parseHex(a.C2);
    return Math.round(Math.sqrt((c1.r-c2.r)**2 + (c1.g-c2.g)**2 + (c1.b-c2.b)**2));
  }

  hueOf(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    return this._toHsl(r, g, b).h;
  }

  saturationOf(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    return this._toHsl(r, g, b).s;
  }

  luminanceOf(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    return this._toHsl(r, g, b).l;
  }

  analogous(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    const { h, s, l } = this._toHsl(r, g, b);
    const c1 = this._hslToRgb((h + 30) % 360, s, l);
    const c2 = this._hslToRgb((h - 30 + 360) % 360, s, l);
    return `${this._toHex(c1.r,c1.g,c1.b)}, ${this._toHex(c2.r,c2.g,c2.b)}`;
  }

  triadic(a) {
    const { r, g, b } = this._parseHex(a.HEX);
    const { h, s, l } = this._toHsl(r, g, b);
    const c1 = this._hslToRgb((h + 120) % 360, s, l);
    const c2 = this._hslToRgb((h + 240) % 360, s, l);
    return `${this._toHex(c1.r,c1.g,c1.b)}, ${this._toHex(c2.r,c2.g,c2.b)}`;
  }

  colorName(a) {
    const names = {
      "#ff0000":"red","#00ff00":"lime","#0000ff":"blue","#ffff00":"yellow",
      "#ff00ff":"magenta","#00ffff":"cyan","#ffffff":"white","#000000":"black",
      "#ff8000":"orange","#8000ff":"purple","#ff0080":"pink","#008000":"green",
      "#800000":"maroon","#000080":"navy","#808080":"gray","#ffa500":"orange",
      "#ffc0cb":"pink","#a52a2a":"brown","#40e0d0":"turquoise","#ee82ee":"violet"
    };
    const { r, g, b } = this._parseHex(a.HEX);
    let best = "unknown", bestDist = Infinity;
    for (const [hex, name] of Object.entries(names)) {
      const c = this._parseHex(hex);
      const d = Math.sqrt((r-c.r)**2 + (g-c.g)**2 + (b-c.b)**2);
      if (d < bestDist) { bestDist = d; best = name; }
    }
    return best;
  }

  contrastRatio(a) {
    const lum = (hex) => {
      const { r, g, b } = this._parseHex(hex);
      const [rs, gs, bs] = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };
    const l1 = lum(a.C1), l2 = lum(a.C2);
    const bright = Math.max(l1, l2), dark = Math.min(l1, l2);
    return ((bright + 0.05) / (dark + 0.05)).toFixed(2);
  }
}

Scratch.extensions.register(new ColorsDrawingExtension());
