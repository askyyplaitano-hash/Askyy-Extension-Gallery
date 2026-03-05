class ScoreLeaderboardExtension {
  constructor() {
    this.scores = {};
    this.boards = {};
    this.achievements = {};
    this.unlockedAchievements = {};
    this.stats = {};
    this.sessions = {};
  }

  getInfo() {
    return {
      id: "scoreleaderboard",
      name: "Score & Leaderboard",
      color1: "#f57f17",
      color2: "#fff176",
      color3: "#bc5100",
      blocks: [
        {
          opcode: "setScore",
          blockType: Scratch.BlockType.COMMAND,
          text: "set score [ID] to [VAL]",
          arguments: {
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "player" },
            VAL: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }
          }
        },
        {
          opcode: "addScore",
          blockType: Scratch.BlockType.COMMAND,
          text: "add [VAL] to score [ID]",
          arguments: {
            VAL: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "player" }
          }
        },
        {
          opcode: "getScore",
          blockType: Scratch.BlockType.REPORTER,
          text: "score of [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "player" } }
        },
        {
          opcode: "multiplyScore",
          blockType: Scratch.BlockType.COMMAND,
          text: "multiply score [ID] by [MULT]",
          arguments: {
            ID:   { type: Scratch.ArgumentType.STRING, defaultValue: "player" },
            MULT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 }
          }
        },
        {
          opcode: "resetScore",
          blockType: Scratch.BlockType.COMMAND,
          text: "reset score [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "player" } }
        },
        {
          opcode: "submitToBoard",
          blockType: Scratch.BlockType.COMMAND,
          text: "submit score [SCORE] for [NAME] to board [BOARD]",
          arguments: {
            SCORE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
            NAME:  { type: Scratch.ArgumentType.STRING, defaultValue: "Player1" },
            BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" }
          }
        },
        {
          opcode: "topScore",
          blockType: Scratch.BlockType.REPORTER,
          text: "top score on board [BOARD]",
          arguments: { BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" } }
        },
        {
          opcode: "topPlayer",
          blockType: Scratch.BlockType.REPORTER,
          text: "top player on board [BOARD]",
          arguments: { BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" } }
        },
        {
          opcode: "rankOf",
          blockType: Scratch.BlockType.REPORTER,
          text: "rank of [NAME] on board [BOARD]",
          arguments: {
            NAME:  { type: Scratch.ArgumentType.STRING, defaultValue: "Player1" },
            BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" }
          }
        },
        {
          opcode: "scoreAt",
          blockType: Scratch.BlockType.REPORTER,
          text: "score at rank [RANK] on board [BOARD]",
          arguments: {
            RANK:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" }
          }
        },
        {
          opcode: "playerAt",
          blockType: Scratch.BlockType.REPORTER,
          text: "player at rank [RANK] on board [BOARD]",
          arguments: {
            RANK:  { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" }
          }
        },
        {
          opcode: "boardSize",
          blockType: Scratch.BlockType.REPORTER,
          text: "number of entries on board [BOARD]",
          arguments: { BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" } }
        },
        {
          opcode: "clearBoard",
          blockType: Scratch.BlockType.COMMAND,
          text: "clear board [BOARD]",
          arguments: { BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" } }
        },
        {
          opcode: "defineAchievement",
          blockType: Scratch.BlockType.COMMAND,
          text: "define achievement [ID] name [NAME] goal [GOAL]",
          arguments: {
            ID:   { type: Scratch.ArgumentType.STRING, defaultValue: "firstBlood" },
            NAME: { type: Scratch.ArgumentType.STRING, defaultValue: "First Kill" },
            GOAL: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
          }
        },
        {
          opcode: "progressAchievement",
          blockType: Scratch.BlockType.COMMAND,
          text: "progress achievement [ID] by [AMT]",
          arguments: {
            ID:  { type: Scratch.ArgumentType.STRING, defaultValue: "firstBlood" },
            AMT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
          }
        },
        {
          opcode: "isUnlocked",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "achievement [ID] is unlocked?",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "firstBlood" } }
        },
        {
          opcode: "achievementProgress",
          blockType: Scratch.BlockType.REPORTER,
          text: "progress of achievement [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "firstBlood" } }
        },
        {
          opcode: "achievementName",
          blockType: Scratch.BlockType.REPORTER,
          text: "name of achievement [ID]",
          arguments: { ID: { type: Scratch.ArgumentType.STRING, defaultValue: "firstBlood" } }
        },
        {
          opcode: "trackStat",
          blockType: Scratch.BlockType.COMMAND,
          text: "track stat [KEY] add [VAL]",
          arguments: {
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "kills" },
            VAL: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
          }
        },
        {
          opcode: "getStat",
          blockType: Scratch.BlockType.REPORTER,
          text: "stat [KEY]",
          arguments: { KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "kills" } }
        },
        {
          opcode: "isHighScore",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [SCORE] a new high score on board [BOARD]?",
          arguments: {
            SCORE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 9999 },
            BOARD: { type: Scratch.ArgumentType.STRING, defaultValue: "classic" }
          }
        },
        {
          opcode: "formatScore",
          blockType: Scratch.BlockType.REPORTER,
          text: "format score [N] with [DIGITS] digits",
          arguments: {
            N:      { type: Scratch.ArgumentType.NUMBER, defaultValue: 42 },
            DIGITS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 6 }
          }
        }
      ]
    };
  }

  setScore(a)      { this.scores[a.ID] = Number(a.VAL); }
  addScore(a)      { this.scores[a.ID] = (this.scores[a.ID] || 0) + Number(a.VAL); }
  getScore(a)      { return this.scores[a.ID] ?? 0; }
  multiplyScore(a) { this.scores[a.ID] = (this.scores[a.ID] || 0) * a.MULT; }
  resetScore(a)    { this.scores[a.ID] = 0; }

  submitToBoard(a) {
    if (!this.boards[a.BOARD]) this.boards[a.BOARD] = [];
    this.boards[a.BOARD].push({ name: a.NAME, score: Number(a.SCORE) });
    this.boards[a.BOARD].sort((x, y) => y.score - x.score);
  }

  _board(id) { return this.boards[id] || []; }

  topScore(a)  { return this._board(a.BOARD)[0]?.score ?? 0; }
  topPlayer(a) { return this._board(a.BOARD)[0]?.name ?? "none"; }

  rankOf(a) {
    const idx = this._board(a.BOARD).findIndex(e => e.name === a.NAME);
    return idx >= 0 ? idx + 1 : "N/A";
  }

  scoreAt(a)  { return this._board(a.BOARD)[a.RANK - 1]?.score ?? "N/A"; }
  playerAt(a) { return this._board(a.BOARD)[a.RANK - 1]?.name  ?? "N/A"; }
  boardSize(a){ return this._board(a.BOARD).length; }
  clearBoard(a){ this.boards[a.BOARD] = []; }

  defineAchievement(a) {
    this.achievements[a.ID] = { name: a.NAME, goal: a.GOAL };
    if (!this.unlockedAchievements[a.ID]) this.unlockedAchievements[a.ID] = { progress: 0, unlocked: false };
  }

  progressAchievement(a) {
    if (!this.achievements[a.ID]) return;
    const ua = this.unlockedAchievements[a.ID] || { progress: 0, unlocked: false };
    ua.progress += Number(a.AMT);
    if (ua.progress >= this.achievements[a.ID].goal) ua.unlocked = true;
    this.unlockedAchievements[a.ID] = ua;
  }

  isUnlocked(a)         { return this.unlockedAchievements[a.ID]?.unlocked ?? false; }
  achievementProgress(a){ return this.unlockedAchievements[a.ID]?.progress ?? 0; }
  achievementName(a)    { return this.achievements[a.ID]?.name ?? "N/A"; }

  trackStat(a) { this.stats[a.KEY] = (this.stats[a.KEY] || 0) + Number(a.VAL); }
  getStat(a)   { return this.stats[a.KEY] ?? 0; }

  isHighScore(a) {
    const top = this.topScore({ BOARD: a.BOARD });
    return Number(a.SCORE) > (typeof top === "number" ? top : 0);
  }

  formatScore(a) {
    return String(Math.floor(Math.abs(a.N))).padStart(a.DIGITS, "0");
  }
}

Scratch.extensions.register(new ScoreLeaderboardExtension());
