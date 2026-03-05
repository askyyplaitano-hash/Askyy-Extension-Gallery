class VectorMathExtension {
  constructor() {
    this.vectors = {};
  }

  getInfo() {
    return {
      id: "vectormath",
      name: "Vector Math",
      color1: "#1a237e",
      color2: "#7986cb",
      color3: "#000051",
      blocks: [
        {
          opcode: "storeVec",
          blockType: Scratch.BlockType.COMMAND,
          text: "store vector [ID] as x [X] y [Y]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            X:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 },
            Y:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 4 }
          }
        },
        {
          opcode: "getVecX",
          blockType: Scratch.BlockType.REPORTER,
          text: "x of vector [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" } }
        },
        {
          opcode: "getVecY",
          blockType: Scratch.BlockType.REPORTER,
          text: "y of vector [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" } }
        },
        {
          opcode: "vecAdd",
          blockType: Scratch.BlockType.COMMAND,
          text: "store [A] + [B] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B:   { type: Scratch.ArgumentType.STRING, defaultValue: "v2" },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecSub",
          blockType: Scratch.BlockType.COMMAND,
          text: "store [A] - [B] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B:   { type: Scratch.ArgumentType.STRING, defaultValue: "v2" },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecScale",
          blockType: Scratch.BlockType.COMMAND,
          text: "store [A] * [S] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            S:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecMagnitude",
          blockType: Scratch.BlockType.REPORTER,
          text: "magnitude of [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" } }
        },
        {
          opcode: "vecNormalize",
          blockType: Scratch.BlockType.COMMAND,
          text: "normalize [A] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecDot",
          blockType: Scratch.BlockType.REPORTER,
          text: "dot product of [A] and [B]",
          arguments: {
            A: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B: { type: Scratch.ArgumentType.STRING, defaultValue: "v2" }
          }
        },
        {
          opcode: "vecCross",
          blockType: Scratch.BlockType.REPORTER,
          text: "cross product (z) of [A] and [B]",
          arguments: {
            A: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B: { type: Scratch.ArgumentType.STRING, defaultValue: "v2" }
          }
        },
        {
          opcode: "vecAngle",
          blockType: Scratch.BlockType.REPORTER,
          text: "angle of vector [ID] (degrees)",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" } }
        },
        {
          opcode: "vecAngleBetween",
          blockType: Scratch.BlockType.REPORTER,
          text: "angle between [A] and [B] (degrees)",
          arguments: {
            A: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B: { type: Scratch.ArgumentType.STRING, defaultValue: "v2" }
          }
        },
        {
          opcode: "vecDistance",
          blockType: Scratch.BlockType.REPORTER,
          text: "distance between [A] and [B]",
          arguments: {
            A: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B: { type: Scratch.ArgumentType.STRING, defaultValue: "v2" }
          }
        },
        {
          opcode: "vecLerp",
          blockType: Scratch.BlockType.COMMAND,
          text: "lerp [A] to [B] at [T] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B:   { type: Scratch.ArgumentType.STRING, defaultValue: "v2" },
            T:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.5 },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecReflect",
          blockType: Scratch.BlockType.COMMAND,
          text: "reflect [D] off normal [N] into [OUT]",
          arguments: {
            D:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            N:   { type: Scratch.ArgumentType.STRING, defaultValue: "v2" },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecRotate",
          blockType: Scratch.BlockType.COMMAND,
          text: "rotate [A] by [DEG] degrees into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            DEG: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecFromAngle",
          blockType: Scratch.BlockType.COMMAND,
          text: "vector from angle [DEG] length [LEN] into [OUT]",
          arguments: {
            DEG: { type: Scratch.ArgumentType.NUMBER, defaultValue: 45 },
            LEN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecClamp",
          blockType: Scratch.BlockType.COMMAND,
          text: "clamp [A] to max length [MAX] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            MAX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecNegate",
          blockType: Scratch.BlockType.COMMAND,
          text: "negate [A] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecPerp",
          blockType: Scratch.BlockType.COMMAND,
          text: "perpendicular of [A] into [OUT]",
          arguments: {
            A:   { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            OUT: { type: Scratch.ArgumentType.STRING, defaultValue: "result" }
          }
        },
        {
          opcode: "vecToString",
          blockType: Scratch.BlockType.REPORTER,
          text: "vector [ID] as string",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" } }
        },
        {
          opcode: "vecEquals",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "vector [A] equals [B]?",
          arguments: {
            A: { type: Scratch.ArgumentType.STRING, defaultValue: "v1" },
            B: { type: Scratch.ArgumentType.STRING, defaultValue: "v2" }
          }
        }
      ]
    };
  }

  _get(id) { return this.vectors[id] || { x: 0, y: 0 }; }
  _set(id, x, y) { this.vectors[id] = { x: parseFloat(x.toFixed(6)), y: parseFloat(y.toFixed(6)) }; }

  storeVec(a)    { this._set(a.ID, a.X, a.Y); }
  getVecX(a)     { return this._get(a.ID).x; }
  getVecY(a)     { return this._get(a.ID).y; }

  vecAdd(a)   { const u=this._get(a.A), v=this._get(a.B); this._set(a.OUT, u.x+v.x, u.y+v.y); }
  vecSub(a)   { const u=this._get(a.A), v=this._get(a.B); this._set(a.OUT, u.x-v.x, u.y-v.y); }
  vecScale(a) { const u=this._get(a.A); this._set(a.OUT, u.x*a.S, u.y*a.S); }

  vecMagnitude(a) {
    const v=this._get(a.ID);
    return Math.hypot(v.x, v.y).toFixed(4);
  }

  vecNormalize(a) {
    const v=this._get(a.A), m=Math.hypot(v.x,v.y);
    if (m===0) { this._set(a.OUT,0,0); return; }
    this._set(a.OUT, v.x/m, v.y/m);
  }

  vecDot(a) {
    const u=this._get(a.A), v=this._get(a.B);
    return (u.x*v.x + u.y*v.y).toFixed(4);
  }

  vecCross(a) {
    const u=this._get(a.A), v=this._get(a.B);
    return (u.x*v.y - u.y*v.x).toFixed(4);
  }

  vecAngle(a) {
    const v=this._get(a.ID);
    return (Math.atan2(v.y, v.x) * 180 / Math.PI).toFixed(2);
  }

  vecAngleBetween(a) {
    const u=this._get(a.A), v=this._get(a.B);
    const dot = u.x*v.x + u.y*v.y;
    const mags = Math.hypot(u.x,u.y) * Math.hypot(v.x,v.y);
    if (mags === 0) return 0;
    return (Math.acos(Math.max(-1,Math.min(1,dot/mags))) * 180 / Math.PI).toFixed(2);
  }

  vecDistance(a) {
    const u=this._get(a.A), v=this._get(a.B);
    return Math.hypot(u.x-v.x, u.y-v.y).toFixed(4);
  }

  vecLerp(a) {
    const u=this._get(a.A), v=this._get(a.B), t=a.T;
    this._set(a.OUT, u.x+(v.x-u.x)*t, u.y+(v.y-u.y)*t);
  }

  vecReflect(a) {
    const d=this._get(a.D), n=this._get(a.N);
    const dot = d.x*n.x + d.y*n.y;
    this._set(a.OUT, d.x - 2*dot*n.x, d.y - 2*dot*n.y);
  }

  vecRotate(a) {
    const v=this._get(a.A), r=a.DEG*Math.PI/180;
    this._set(a.OUT, v.x*Math.cos(r)-v.y*Math.sin(r), v.x*Math.sin(r)+v.y*Math.cos(r));
  }

  vecFromAngle(a) {
    const r=a.DEG*Math.PI/180;
    this._set(a.OUT, Math.cos(r)*a.LEN, Math.sin(r)*a.LEN);
  }

  vecClamp(a) {
    const v=this._get(a.A), m=Math.hypot(v.x,v.y);
    if (m <= a.MAX || m === 0) { this._set(a.OUT, v.x, v.y); return; }
    this._set(a.OUT, v.x/m*a.MAX, v.y/m*a.MAX);
  }

  vecNegate(a) { const v=this._get(a.A); this._set(a.OUT, -v.x, -v.y); }
  vecPerp(a)   { const v=this._get(a.A); this._set(a.OUT, -v.y, v.x); }

  vecToString(a) {
    const v=this._get(a.ID);
    return `(${v.x}, ${v.y})`;
  }

  vecEquals(a) {
    const u=this._get(a.A), v=this._get(a.B);
    return Math.abs(u.x-v.x) < 0.0001 && Math.abs(u.y-v.y) < 0.0001;
  }
}

Scratch.extensions.register(new VectorMathExtension());
