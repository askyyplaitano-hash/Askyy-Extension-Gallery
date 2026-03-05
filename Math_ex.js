class MathPlusUltra {
  getInfo() {
    return {
      id: "mathplusultra",
      name: "Math Plus",
      color1: "#8e44ad",
      color2: "#bb8fce",
      color3: "#5b2c6f",
      blocks: [
        {opcode:"isPrime",   blockType:Scratch.BlockType.BOOLEAN,  text:"is [N] prime?",                     arguments:{N:{type:Scratch.ArgumentType.NUMBER,defaultValue:7}}},
        {opcode:"gcd",       blockType:Scratch.BlockType.REPORTER, text:"gcd of [A] and [B]",                arguments:{A:{type:Scratch.ArgumentType.NUMBER},B:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"lcm",       blockType:Scratch.BlockType.REPORTER, text:"lcm of [A] and [B]",                arguments:{A:{type:Scratch.ArgumentType.NUMBER},B:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"factorial", blockType:Scratch.BlockType.REPORTER, text:"factorial of [N]",                  arguments:{N:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"power",     blockType:Scratch.BlockType.REPORTER, text:"power [A] to [B]",                  arguments:{A:{type:Scratch.ArgumentType.NUMBER},B:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"logBase",   blockType:Scratch.BlockType.REPORTER, text:"log base [B] of [X]",               arguments:{B:{type:Scratch.ArgumentType.NUMBER},X:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"mean",      blockType:Scratch.BlockType.REPORTER, text:"mean of list [L]",                  arguments:{L:{type:Scratch.ArgumentType.STRING,defaultValue:"1,2,3"}}},
        {opcode:"median",    blockType:Scratch.BlockType.REPORTER, text:"median of list [L]",                arguments:{L:{type:Scratch.ArgumentType.STRING}}},
        {opcode:"variance",  blockType:Scratch.BlockType.REPORTER, text:"variance of list [L]",              arguments:{L:{type:Scratch.ArgumentType.STRING}}},
        {opcode:"stddev",    blockType:Scratch.BlockType.REPORTER, text:"standard deviation of list [L]",    arguments:{L:{type:Scratch.ArgumentType.STRING}}},
        {opcode:"sum",       blockType:Scratch.BlockType.REPORTER, text:"sum of list [L]",                   arguments:{L:{type:Scratch.ArgumentType.STRING}}},
        {opcode:"product",   blockType:Scratch.BlockType.REPORTER, text:"product of list [L]",               arguments:{L:{type:Scratch.ArgumentType.STRING}}},
        {opcode:"clamp",     blockType:Scratch.BlockType.REPORTER, text:"clamp [V] between [A] and [B]",     arguments:{V:{type:Scratch.ArgumentType.NUMBER},A:{type:Scratch.ArgumentType.NUMBER},B:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"lerp",      blockType:Scratch.BlockType.REPORTER, text:"lerp from [A] to [B] at [T]",       arguments:{A:{type:Scratch.ArgumentType.NUMBER},B:{type:Scratch.ArgumentType.NUMBER},T:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"distance",  blockType:Scratch.BlockType.REPORTER, text:"distance between (x1:[X1] y1:[Y1]) and (x2:[X2] y2:[Y2])",
          arguments:{X1:{type:Scratch.ArgumentType.NUMBER},Y1:{type:Scratch.ArgumentType.NUMBER},X2:{type:Scratch.ArgumentType.NUMBER},Y2:{type:Scratch.ArgumentType.NUMBER}}},
        {opcode:"gaussian",  blockType:Scratch.BlockType.REPORTER, text:"random gaussian mean [M] std [S]",  arguments:{M:{type:Scratch.ArgumentType.NUMBER},S:{type:Scratch.ArgumentType.NUMBER}}}
      ]
    };
  }

  parseList(s) { return s.split(",").map(Number).filter(n => !isNaN(n)); }

  isPrime(a) {
    let n = Math.floor(Math.abs(a.N));
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
    return true;
  }

  gcd(a) { let x = Math.abs(a.A), y = Math.abs(a.B); while (y) [x, y] = [y, x % y]; return x; }
  lcm(a) { if (a.A === 0 || a.B === 0) return 0; return Math.abs(a.A * a.B) / this.gcd(a); }

  // FIX: guard against negative numbers and very large values (>170 overflows to Infinity)
  factorial(a) {
    let n = Math.floor(a.N);
    if (n < 0) return "N/A";
    if (n > 170) return "Infinity";
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }

  power(a) { return Math.pow(a.A, a.B); }

  // FIX: guard against invalid base (<=0, ==1) and invalid x (<=0)
  logBase(a) {
    if (a.B <= 0 || a.B === 1) return "N/A";
    if (a.X <= 0) return "N/A";
    return Math.log(a.X) / Math.log(a.B);
  }

  mean(a)     { const l = this.parseList(a.L); if (!l.length) return 0; return l.reduce((x, y) => x + y, 0) / l.length; }
  median(a)   { const l = this.parseList(a.L).sort((a, b) => a - b); const m = l.length / 2; return l.length % 2 ? l[Math.floor(m)] : (l[m - 1] + l[m]) / 2; }
  variance(a) { const l = this.parseList(a.L); if (!l.length) return 0; const m = this.mean(a); return l.reduce((s, x) => s + (x - m) ** 2, 0) / l.length; }
  stddev(a)   { return Math.sqrt(this.variance(a)); }
  sum(a)      { return this.parseList(a.L).reduce((x, y) => x + y, 0); }
  product(a)  { return this.parseList(a.L).reduce((x, y) => x * y, 1); }
  clamp(a)    { return Math.min(Math.max(a.V, a.A), a.B); }
  lerp(a)     { return a.A + (a.B - a.A) * a.T; }
  distance(a) { return Math.hypot(a.X2 - a.X1, a.Y2 - a.Y1); }
  gaussian(a) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return a.M + a.S * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
}

Scratch.extensions.register(new MathPlusUltra());
