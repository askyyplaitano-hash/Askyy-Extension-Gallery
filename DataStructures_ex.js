class DataStructuresExtension {
  constructor() {
    this.stacks  = {};
    this.queues  = {};
    this.maps    = {};
    this.sets    = {};
  }

  getInfo() {
    return {
      id: "datastructures",
      name: "Data Structures",
      color1: "#546e7a",
      color2: "#90a4ae",
      color3: "#1c313a",
      blocks: [
        // STACK
        {
          opcode: "stackPush",
          blockType: Scratch.BlockType.COMMAND,
          text: "push [VAL] to stack [ID]",
          arguments: {
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "myStack" }
          }
        },
        {
          opcode: "stackPop",
          blockType: Scratch.BlockType.REPORTER,
          text: "pop from stack [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myStack" } }
        },
        {
          opcode: "stackPeek",
          blockType: Scratch.BlockType.REPORTER,
          text: "peek stack [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myStack" } }
        },
        {
          opcode: "stackSize",
          blockType: Scratch.BlockType.REPORTER,
          text: "size of stack [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myStack" } }
        },
        {
          opcode: "stackEmpty",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "stack [ID] is empty?",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myStack" } }
        },
        {
          opcode: "stackClear",
          blockType: Scratch.BlockType.COMMAND,
          text: "clear stack [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myStack" } }
        },
        // QUEUE
        {
          opcode: "queueEnqueue",
          blockType: Scratch.BlockType.COMMAND,
          text: "enqueue [VAL] to queue [ID]",
          arguments: {
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "myQueue" }
          }
        },
        {
          opcode: "queueDequeue",
          blockType: Scratch.BlockType.REPORTER,
          text: "dequeue from queue [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myQueue" } }
        },
        {
          opcode: "queueFront",
          blockType: Scratch.BlockType.REPORTER,
          text: "front of queue [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myQueue" } }
        },
        {
          opcode: "queueSize",
          blockType: Scratch.BlockType.REPORTER,
          text: "size of queue [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myQueue" } }
        },
        {
          opcode: "queueEmpty",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "queue [ID] is empty?",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myQueue" } }
        },
        // MAP (key-value)
        {
          opcode: "mapSet",
          blockType: Scratch.BlockType.COMMAND,
          text: "set map [ID] key [KEY] to [VAL]",
          arguments: {
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "myMap" },
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "name" },
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "Scratch" }
          }
        },
        {
          opcode: "mapGet",
          blockType: Scratch.BlockType.REPORTER,
          text: "get key [KEY] from map [ID]",
          arguments: {
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "name" },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "myMap" }
          }
        },
        {
          opcode: "mapHas",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "map [ID] has key [KEY]?",
          arguments: {
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "myMap" },
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "name" }
          }
        },
        {
          opcode: "mapDelete",
          blockType: Scratch.BlockType.COMMAND,
          text: "delete key [KEY] from map [ID]",
          arguments: {
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "name" },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "myMap" }
          }
        },
        {
          opcode: "mapKeys",
          blockType: Scratch.BlockType.REPORTER,
          text: "keys of map [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myMap" } }
        },
        {
          opcode: "mapSize",
          blockType: Scratch.BlockType.REPORTER,
          text: "size of map [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "myMap" } }
        },
        // SET
        {
          opcode: "setAdd",
          blockType: Scratch.BlockType.COMMAND,
          text: "add [VAL] to set [ID]",
          arguments: {
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "apple" },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "mySet" }
          }
        },
        {
          opcode: "setHas",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "set [ID] has [VAL]?",
          arguments: {
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "mySet" },
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "apple" }
          }
        },
        {
          opcode: "setRemove",
          blockType: Scratch.BlockType.COMMAND,
          text: "remove [VAL] from set [ID]",
          arguments: {
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "apple" },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "mySet" }
          }
        },
        {
          opcode: "setSize",
          blockType: Scratch.BlockType.REPORTER,
          text: "size of set [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "mySet" } }
        },
        {
          opcode: "setValues",
          blockType: Scratch.BlockType.REPORTER,
          text: "values of set [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "mySet" } }
        }
      ]
    };
  }

  // STACK
  stackPush(a)  { if (!this.stacks[a.ID]) this.stacks[a.ID] = []; this.stacks[a.ID].push(a.VAL); }
  stackPop(a)   { return this.stacks[a.ID]?.pop() ?? "empty"; }
  stackPeek(a)  { const s = this.stacks[a.ID]; return s?.length ? s[s.length - 1] : "empty"; }
  stackSize(a)  { return this.stacks[a.ID]?.length ?? 0; }
  stackEmpty(a) { return !this.stacks[a.ID] || this.stacks[a.ID].length === 0; }
  stackClear(a) { this.stacks[a.ID] = []; }

  // QUEUE
  queueEnqueue(a) { if (!this.queues[a.ID]) this.queues[a.ID] = []; this.queues[a.ID].push(a.VAL); }
  queueDequeue(a) { return this.queues[a.ID]?.shift() ?? "empty"; }
  queueFront(a)   { return this.queues[a.ID]?.[0] ?? "empty"; }
  queueSize(a)    { return this.queues[a.ID]?.length ?? 0; }
  queueEmpty(a)   { return !this.queues[a.ID] || this.queues[a.ID].length === 0; }

  // MAP
  mapSet(a)    { if (!this.maps[a.ID]) this.maps[a.ID] = {}; this.maps[a.ID][a.KEY] = a.VAL; }
  mapGet(a)    { return this.maps[a.ID]?.[a.KEY] ?? "N/A"; }
  mapHas(a)    { return a.KEY in (this.maps[a.ID] || {}); }
  mapDelete(a) { if (this.maps[a.ID]) delete this.maps[a.ID][a.KEY]; }
  mapKeys(a)   { return Object.keys(this.maps[a.ID] || {}).join(", "); }
  mapSize(a)   { return Object.keys(this.maps[a.ID] || {}).length; }

  // SET
  setAdd(a)    { if (!this.sets[a.ID]) this.sets[a.ID] = new Set(); this.sets[a.ID].add(a.VAL); }
  setHas(a)    { return this.sets[a.ID]?.has(a.VAL) ?? false; }
  setRemove(a) { this.sets[a.ID]?.delete(a.VAL); }
  setSize(a)   { return this.sets[a.ID]?.size ?? 0; }
  setValues(a) { return [...(this.sets[a.ID] || [])].join(", "); }
}

Scratch.extensions.register(new DataStructuresExtension());
