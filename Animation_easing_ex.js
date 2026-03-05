class AnimationEasingExtension {
  constructor() {
    this.tweens = {};
  }

  getInfo() {
    return {
      id: "animationeasing",
      name: "Animation & Easing",
      color1: "#7b1fa2",
      color2: "#ce93d8",
      color3: "#4a0072",
      blocks: [
        {
          opcode: "easeLinear",
          blockType: Scratch.BlockType.REPORTER,
          text: "linear [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeInQuad",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease in quad [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeOutQuad",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease out quad [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeInOutQuad",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease in-out quad [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeInCubic",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease in cubic [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeOutCubic",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease out cubic [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeInOutSine",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease in-out sine [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeOutBounce",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease out bounce [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeOutElastic",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease out elastic [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeInBack",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease in back [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeOutBack",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease out back [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "createTween",
          blockType: Scratch.BlockType.COMMAND,
          text: "create tween [ID] from [A] to [B] duration [D]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "t1" },
            A:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            D:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
          }
        },
        {
          opcode: "stepTween",
          blockType: Scratch.BlockType.COMMAND,
          text: "step tween [ID] by [DT] seconds",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "t1" },
            DT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.016 }
          }
        },
        {
          opcode: "tweenValue",
          blockType: Scratch.BlockType.REPORTER,
          text: "value of tween [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "t1" } }
        },
        {
          opcode: "tweenDone",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "tween [ID] finished?",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "t1" } }
        },
        {
          opcode: "resetTween",
          blockType: Scratch.BlockType.COMMAND,
          text: "reset tween [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "t1" } }
        },
        {
          opcode: "pingpong",
          blockType: Scratch.BlockType.REPORTER,
          text: "ping-pong [A] to [B] speed [S] time [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            S: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }
          }
        },
        {
          opcode: "oscillate",
          blockType: Scratch.BlockType.REPORTER,
          text: "oscillate center [C] amplitude [AMP] frequency [F] time [T]",
          arguments: {
            C:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            AMP: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 },
            F:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            T:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }
          }
        },
        {
          opcode: "smoothStep",
          blockType: Scratch.BlockType.REPORTER,
          text: "smooth step [A] to [B] t [T]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            B: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "bezier",
          blockType: Scratch.BlockType.REPORTER,
          text: "cubic bezier p0 [P0] p1 [P1] p2 [P2] p3 [P3] t [T]",
          arguments: {
            P0: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            P1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 25 },
            P2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 75 },
            P3: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            T:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        },
        {
          opcode: "easeProgress",
          blockType: Scratch.BlockType.REPORTER,
          text: "ease [TYPE] progress [T]",
          arguments: {
            TYPE: { type: Scratch.ArgumentType.STRING, menu: "easeTypes", defaultValue: "inOutQuad" },
            T:    { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 }
          }
        }
      ],
      menus: {
        easeTypes: {
          acceptReporters: true,
          items: ["linear","inQuad","outQuad","inOutQuad","inCubic","outCubic","inOutSine","outBounce","outElastic","inBack","outBack","smoothStep"]
        }
      }
    };
  }

  _clamp01(t) { return Math.max(0, Math.min(1, t)); }
  _interp(a, b, t) { return a + (b - a) * t; }

  _easeRaw(type, t) {
    t = this._clamp01(t);
    switch(type) {
      case "linear":     return t;
      case "inQuad":     return t * t;
      case "outQuad":    return t * (2 - t);
      case "inOutQuad":  return t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
      case "inCubic":    return t * t * t;
      case "outCubic":   return (--t) * t * t + 1;
      case "inOutSine":  return -(Math.cos(Math.PI * t) - 1) / 2;
      case "outBounce": {
        const n1 = 7.5625, d1 = 2.75;
        if (t < 1/d1) return n1*t*t;
        if (t < 2/d1) return n1*(t-=1.5/d1)*t+0.75;
        if (t < 2.5/d1) return n1*(t-=2.25/d1)*t+0.9375;
        return n1*(t-=2.625/d1)*t+0.984375;
      }
      case "outElastic": {
        if (t===0||t===1) return t;
        return Math.pow(2,-10*t)*Math.sin((t*10-0.75)*(2*Math.PI)/3)+1;
      }
      case "inBack":  return 2.70158*t*t*t - 1.70158*t*t;
      case "outBack": { const s=1.70158; return 1+((s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)); }
      case "smoothStep": return t*t*(3-2*t);
      default: return t;
    }
  }

  easeLinear(a)    { return this._interp(a.A, a.B, this._clamp01(a.T)).toFixed(3); }
  easeInQuad(a)    { return this._interp(a.A, a.B, this._easeRaw("inQuad",    a.T)).toFixed(3); }
  easeOutQuad(a)   { return this._interp(a.A, a.B, this._easeRaw("outQuad",   a.T)).toFixed(3); }
  easeInOutQuad(a) { return this._interp(a.A, a.B, this._easeRaw("inOutQuad", a.T)).toFixed(3); }
  easeInCubic(a)   { return this._interp(a.A, a.B, this._easeRaw("inCubic",   a.T)).toFixed(3); }
  easeOutCubic(a)  { return this._interp(a.A, a.B, this._easeRaw("outCubic",  a.T)).toFixed(3); }
  easeInOutSine(a) { return this._interp(a.A, a.B, this._easeRaw("inOutSine", a.T)).toFixed(3); }
  easeOutBounce(a) { return this._interp(a.A, a.B, this._easeRaw("outBounce", a.T)).toFixed(3); }
  easeOutElastic(a){ return this._interp(a.A, a.B, this._easeRaw("outElastic",a.T)).toFixed(3); }
  easeInBack(a)    { return this._interp(a.A, a.B, this._easeRaw("inBack",    a.T)).toFixed(3); }
  easeOutBack(a)   { return this._interp(a.A, a.B, this._easeRaw("outBack",   a.T)).toFixed(3); }

  createTween(a) {
    this.tweens[a.ID] = { from: a.A, to: a.B, duration: a.D, elapsed: 0 };
  }
  stepTween(a) {
    const tw = this.tweens[a.ID];
    if (!tw) return;
    tw.elapsed = Math.min(tw.elapsed + a.DT, tw.duration);
  }
  tweenValue(a) {
    const tw = this.tweens[a.ID];
    if (!tw) return "N/A";
    const t = tw.duration > 0 ? tw.elapsed / tw.duration : 1;
    return this._interp(tw.from, tw.to, this._easeRaw("inOutQuad", t)).toFixed(3);
  }
  tweenDone(a)  { const tw = this.tweens[a.ID]; return tw ? tw.elapsed >= tw.duration : false; }
  resetTween(a) { if (this.tweens[a.ID]) this.tweens[a.ID].elapsed = 0; }

  pingpong(a) {
    const range = a.B - a.A;
    const t = (Math.sin(a.T * a.S * Math.PI) + 1) / 2;
    return (a.A + range * t).toFixed(3);
  }

  oscillate(a) {
    return (a.C + a.AMP * Math.sin(2 * Math.PI * a.F * a.T)).toFixed(3);
  }

  smoothStep(a) {
    return this._interp(a.A, a.B, this._easeRaw("smoothStep", a.T)).toFixed(3);
  }

  bezier(a) {
    const t = this._clamp01(a.T), u = 1 - t;
    return (u*u*u*a.P0 + 3*u*u*t*a.P1 + 3*u*t*t*a.P2 + t*t*t*a.P3).toFixed(3);
  }

  easeProgress(a) {
    return this._easeRaw(a.TYPE, a.T).toFixed(4);
  }
}

Scratch.extensions.register(new AnimationEasingExtension());
