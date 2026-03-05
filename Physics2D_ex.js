class Physics2DExtension {
  constructor() {
    this.bodies = {};
    this.gravity = 9.8;
    this.lastTime = performance.now();
  }

  getInfo() {
    return {
      id: "physics2d",
      name: "Physics 2D",
      color1: "#ff6f00",
      color2: "#ffca28",
      color3: "#e65100",
      blocks: [
        {
          opcode: "setGravity",
          blockType: Scratch.BlockType.COMMAND,
          text: "set gravity to [G]",
          arguments: { G: { type: Scratch.ArgumentType.NUMBER, defaultValue: 9.8 } }
        },
        {
          opcode: "getGravity",
          blockType: Scratch.BlockType.REPORTER,
          text: "gravity"
        },
        {
          opcode: "createBody",
          blockType: Scratch.BlockType.COMMAND,
          text: "create body [ID] x [X] y [Y] mass [M]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            X:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            Y:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            M:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
          }
        },
        {
          opcode: "setVelocity",
          blockType: Scratch.BlockType.COMMAND,
          text: "set velocity of [ID] vx [VX] vy [VY]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            VX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 },
            VY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }
          }
        },
        {
          opcode: "applyForce",
          blockType: Scratch.BlockType.COMMAND,
          text: "apply force to [ID] fx [FX] fy [FY]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            FX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            FY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
          }
        },
        {
          opcode: "stepBody",
          blockType: Scratch.BlockType.COMMAND,
          text: "step physics for [ID] by [DT] seconds",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            DT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.016 }
          }
        },
        {
          opcode: "getX",
          blockType: Scratch.BlockType.REPORTER,
          text: "x of body [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "getY",
          blockType: Scratch.BlockType.REPORTER,
          text: "y of body [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "getVX",
          blockType: Scratch.BlockType.REPORTER,
          text: "vx of body [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "getVY",
          blockType: Scratch.BlockType.REPORTER,
          text: "vy of body [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "deleteBody",
          blockType: Scratch.BlockType.COMMAND,
          text: "delete body [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "bounce",
          blockType: Scratch.BlockType.COMMAND,
          text: "bounce [ID] off floor at y [FLOOR] restitution [R]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            FLOOR: { type: Scratch.ArgumentType.NUMBER, defaultValue: -150 },
            R:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.7 }
          }
        },
        {
          opcode: "speed",
          blockType: Scratch.BlockType.REPORTER,
          text: "speed of body [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "kineticEnergy",
          blockType: Scratch.BlockType.REPORTER,
          text: "kinetic energy of [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "momentum",
          blockType: Scratch.BlockType.REPORTER,
          text: "momentum of [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        },
        {
          opcode: "projectileX",
          blockType: Scratch.BlockType.REPORTER,
          text: "projectile x after [T]s angle [A]° speed [V]",
          arguments: {
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 45 },
            V: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 }
          }
        },
        {
          opcode: "projectileY",
          blockType: Scratch.BlockType.REPORTER,
          text: "projectile y after [T]s angle [A]° speed [V]",
          arguments: {
            T: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 45 },
            V: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 }
          }
        },
        {
          opcode: "projectileRange",
          blockType: Scratch.BlockType.REPORTER,
          text: "projectile range angle [A]° speed [V]",
          arguments: {
            A: { type: Scratch.ArgumentType.NUMBER, defaultValue: 45 },
            V: { type: Scratch.ArgumentType.NUMBER, defaultValue: 50 }
          }
        },
        {
          opcode: "springForce",
          blockType: Scratch.BlockType.REPORTER,
          text: "spring force k [K] displacement [X]",
          arguments: {
            K: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
            X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 }
          }
        },
        {
          opcode: "friction",
          blockType: Scratch.BlockType.COMMAND,
          text: "apply friction to [ID] coefficient [MU]",
          arguments: {
            ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            MU: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.1 }
          }
        },
        {
          opcode: "circleCollision",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "bodies [A] and [B] collide? radius [R]",
          arguments: {
            A: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" },
            B: { type: Scratch.ArgumentType.STRING, defaultValue: "wall" },
            R: { type: Scratch.ArgumentType.NUMBER, defaultValue: 20 }
          }
        },
        {
          opcode: "bodyExists",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "body [ID] exists?",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "ball" } }
        }
      ]
    };
  }

  setGravity(a)   { this.gravity = a.G; }
  getGravity()    { return this.gravity; }

  createBody(a) {
    this.bodies[a.ID] = { x: a.X, y: a.Y, vx: 0, vy: 0, mass: a.M || 1 };
  }

  setVelocity(a) {
    if (!this.bodies[a.ID]) return;
    this.bodies[a.ID].vx = a.VX;
    this.bodies[a.ID].vy = a.VY;
  }

  applyForce(a) {
    const b = this.bodies[a.ID];
    if (!b) return;
    b.vx += a.FX / b.mass;
    b.vy += a.FY / b.mass;
  }

  stepBody(a) {
    const b = this.bodies[a.ID];
    if (!b) return;
    const dt = a.DT;
    b.vy -= this.gravity * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
  }

  getX(a)  { return this.bodies[a.ID]?.x ?? "N/A"; }
  getY(a)  { return this.bodies[a.ID]?.y ?? "N/A"; }
  getVX(a) { return this.bodies[a.ID]?.vx ?? "N/A"; }
  getVY(a) { return this.bodies[a.ID]?.vy ?? "N/A"; }

  deleteBody(a) { delete this.bodies[a.ID]; }

  bounce(a) {
    const b = this.bodies[a.ID];
    if (!b) return;
    if (b.y <= a.FLOOR && b.vy < 0) {
      b.y = a.FLOOR;
      b.vy = -b.vy * a.R;
    }
  }

  speed(a) {
    const b = this.bodies[a.ID];
    if (!b) return "N/A";
    return Math.hypot(b.vx, b.vy).toFixed(3);
  }

  kineticEnergy(a) {
    const b = this.bodies[a.ID];
    if (!b) return "N/A";
    return (0.5 * b.mass * (b.vx**2 + b.vy**2)).toFixed(3);
  }

  momentum(a) {
    const b = this.bodies[a.ID];
    if (!b) return "N/A";
    return (b.mass * Math.hypot(b.vx, b.vy)).toFixed(3);
  }

  projectileX(a) {
    const rad = a.A * Math.PI / 180;
    return (a.V * Math.cos(rad) * a.T).toFixed(2);
  }

  projectileY(a) {
    const rad = a.A * Math.PI / 180;
    return (a.V * Math.sin(rad) * a.T - 0.5 * this.gravity * a.T**2).toFixed(2);
  }

  projectileRange(a) {
    const rad = a.A * Math.PI / 180;
    return (a.V**2 * Math.sin(2 * rad) / this.gravity).toFixed(2);
  }

  springForce(a) { return -(a.K * a.X).toFixed(3); }

  friction(a) {
    const b = this.bodies[a.ID];
    if (!b) return;
    const spd = Math.hypot(b.vx, b.vy);
    if (spd < 0.001) { b.vx = 0; b.vy = 0; return; }
    const f = a.MU * b.mass * this.gravity;
    b.vx -= (b.vx / spd) * f * 0.016;
    b.vy -= (b.vy / spd) * f * 0.016;
  }

  circleCollision(a) {
    const b1 = this.bodies[a.A], b2 = this.bodies[a.B];
    if (!b1 || !b2) return false;
    return Math.hypot(b1.x - b2.x, b1.y - b2.y) <= a.R * 2;
  }

  bodyExists(a) { return !!this.bodies[a.ID]; }
}

Scratch.extensions.register(new Physics2DExtension());
