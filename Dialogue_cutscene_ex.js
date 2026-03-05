class DialogueCutsceneExtension {
  constructor() {
    this.dialogues = {};
    this.scenes = {};
    this.currentDialogue = null;
    this.currentScene = null;
    this.lineIndex = 0;
    this.sceneStep = 0;
    this.variables = {};
    this.typewriterText = "";
    this.typewriterFull = "";
    this.typewriterIndex = 0;
  }

  getInfo() {
    return {
      id: "dialoguecutscene",
      name: "Dialogue & Cutscene",
      color1: "#ad1457",
      color2: "#f48fb1",
      color3: "#880e4f",
      blocks: [
        {
          opcode: "createDialogue",
          blockType: Scratch.BlockType.COMMAND,
          text: "create dialogue [ID] lines [LINES]",
          arguments: {
            ID:    { type: Scratch.ArgumentType.STRING, defaultValue: "intro" },
            LINES: { type: Scratch.ArgumentType.STRING, defaultValue: "Hello!|How are you?|Goodbye!" }
          }
        },
        {
          opcode: "startDialogue",
          blockType: Scratch.BlockType.COMMAND,
          text: "start dialogue [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "intro" } }
        },
        {
          opcode: "nextLine",
          blockType: Scratch.BlockType.COMMAND,
          text: "advance dialogue to next line"
        },
        {
          opcode: "currentLine",
          blockType: Scratch.BlockType.REPORTER,
          text: "current dialogue line"
        },
        {
          opcode: "currentSpeaker",
          blockType: Scratch.BlockType.REPORTER,
          text: "current speaker"
        },
        {
          opcode: "dialogueDone",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "dialogue is finished?"
        },
        {
          opcode: "lineNumber",
          blockType: Scratch.BlockType.REPORTER,
          text: "current line number"
        },
        {
          opcode: "totalLines",
          blockType: Scratch.BlockType.REPORTER,
          text: "total lines in current dialogue"
        },
        {
          opcode: "setDialogueVar",
          blockType: Scratch.BlockType.COMMAND,
          text: "set dialogue variable [KEY] to [VAL]",
          arguments: {
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "name" },
            VAL: { type: Scratch.ArgumentType.STRING, defaultValue: "Player" }
          }
        },
        {
          opcode: "getDialogueVar",
          blockType: Scratch.BlockType.REPORTER,
          text: "dialogue variable [KEY]",
          arguments: { KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "name" } }
        },
        {
          opcode: "lineWithVars",
          blockType: Scratch.BlockType.REPORTER,
          text: "current line with variables replaced"
        },
        {
          opcode: "typewriterStart",
          blockType: Scratch.BlockType.COMMAND,
          text: "start typewriter effect for [TEXT]",
          arguments: { TEXT: { type: Scratch.ArgumentType.STRING, defaultValue: "Hello, world!" } }
        },
        {
          opcode: "typewriterStep",
          blockType: Scratch.BlockType.COMMAND,
          text: "typewriter reveal [N] more characters",
          arguments: { N: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 } }
        },
        {
          opcode: "typewriterText",
          blockType: Scratch.BlockType.REPORTER,
          text: "typewriter current text"
        },
        {
          opcode: "typewriterDone",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "typewriter is done?"
        },
        {
          opcode: "typewriterFinish",
          blockType: Scratch.BlockType.COMMAND,
          text: "typewriter show full text instantly"
        },
        {
          opcode: "typewriterProgress",
          blockType: Scratch.BlockType.REPORTER,
          text: "typewriter progress %"
        },
        {
          opcode: "createScene",
          blockType: Scratch.BlockType.COMMAND,
          text: "create cutscene [ID] steps [STEPS]",
          arguments: {
            ID:    { type: Scratch.ArgumentType.STRING, defaultValue: "opening" },
            STEPS: { type: Scratch.ArgumentType.STRING, defaultValue: "step1|step2|step3" }
          }
        },
        {
          opcode: "startScene",
          blockType: Scratch.BlockType.COMMAND,
          text: "start cutscene [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "opening" } }
        },
        {
          opcode: "nextStep",
          blockType: Scratch.BlockType.COMMAND,
          text: "advance cutscene to next step"
        },
        {
          opcode: "currentStep",
          blockType: Scratch.BlockType.REPORTER,
          text: "current cutscene step"
        },
        {
          opcode: "sceneDone",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "cutscene is finished?"
        },
        {
          opcode: "jumpToLine",
          blockType: Scratch.BlockType.COMMAND,
          text: "jump dialogue to line [N]",
          arguments: { N: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 } }
        }
      ]
    };
  }

  _parseLine(line) {
    // Format: "Speaker: Text" or just "Text"
    const match = line.match(/^([^:]+):\s*(.+)$/);
    if (match) return { speaker: match[1].trim(), text: match[2].trim() };
    return { speaker: "", text: line.trim() };
  }

  createDialogue(a) {
    this.dialogues[a.ID] = a.LINES.split("|").map(l => l.trim()).filter(Boolean);
  }

  startDialogue(a) {
    this.currentDialogue = a.ID;
    this.lineIndex = 0;
  }

  nextLine() {
    if (this.currentDialogue && this.lineIndex < (this.dialogues[this.currentDialogue]?.length ?? 0) - 1)
      this.lineIndex++;
  }

  currentLine() {
    const lines = this.dialogues[this.currentDialogue];
    if (!lines) return "";
    return this._parseLine(lines[this.lineIndex] || "").text;
  }

  currentSpeaker() {
    const lines = this.dialogues[this.currentDialogue];
    if (!lines) return "";
    return this._parseLine(lines[this.lineIndex] || "").speaker;
  }

  dialogueDone() {
    const lines = this.dialogues[this.currentDialogue];
    if (!lines) return true;
    return this.lineIndex >= lines.length - 1;
  }

  lineNumber() { return this.lineIndex + 1; }

  totalLines() { return this.dialogues[this.currentDialogue]?.length ?? 0; }

  setDialogueVar(a) { this.variables[a.KEY] = a.VAL; }
  getDialogueVar(a) { return this.variables[a.KEY] ?? ""; }

  lineWithVars() {
    let text = this.currentLine();
    for (const [k, v] of Object.entries(this.variables)) {
      text = text.split(`{${k}}`).join(v);
    }
    return text;
  }

  typewriterStart(a) {
    this.typewriterFull = a.TEXT;
    this.typewriterText = "";
    this.typewriterIndex = 0;
  }

  typewriterStep(a) {
    const n = Math.max(1, Math.floor(a.N));
    this.typewriterIndex = Math.min(this.typewriterIndex + n, this.typewriterFull.length);
    this.typewriterText = this.typewriterFull.slice(0, this.typewriterIndex);
  }

  typewriterText_block() { return this.typewriterText; }
  typewriterDone()   { return this.typewriterIndex >= this.typewriterFull.length; }
  typewriterFinish() { this.typewriterText = this.typewriterFull; this.typewriterIndex = this.typewriterFull.length; }
  typewriterProgress() {
    if (!this.typewriterFull.length) return 100;
    return Math.round((this.typewriterIndex / this.typewriterFull.length) * 100);
  }

  createScene(a) {
    this.scenes[a.ID] = a.STEPS.split("|").map(s => s.trim()).filter(Boolean);
  }

  startScene(a) { this.currentScene = a.ID; this.sceneStep = 0; }
  nextStep()    { if (this.currentScene && this.sceneStep < (this.scenes[this.currentScene]?.length ?? 0) - 1) this.sceneStep++; }
  currentStep() { return this.scenes[this.currentScene]?.[this.sceneStep] ?? ""; }
  sceneDone()   { const s = this.scenes[this.currentScene]; return !s || this.sceneStep >= s.length - 1; }

  jumpToLine(a) {
    const lines = this.dialogues[this.currentDialogue];
    if (!lines) return;
    this.lineIndex = Math.max(0, Math.min(Math.floor(a.N) - 1, lines.length - 1));
  }
}

// Fix method name collision
DialogueCutsceneExtension.prototype["typewriterText"] = DialogueCutsceneExtension.prototype.typewriterText_block;

Scratch.extensions.register(new DialogueCutsceneExtension());
