class StringUtilsExtension {
  getInfo() {
    return {
      id: "stringutils",
      name: "String Utils",
      color1: "#00bcd4",
      color2: "#80deea",
      color3: "#006064",
      blocks: [
        {
          opcode: "capitalize",
          blockType: Scratch.BlockType.REPORTER,
          text: "capitalize [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "titleCase",
          blockType: Scratch.BlockType.REPORTER,
          text: "title case [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "camelCase",
          blockType: Scratch.BlockType.REPORTER,
          text: "camelCase [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "snakeCase",
          blockType: Scratch.BlockType.REPORTER,
          text: "snake_case [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "reverseString",
          blockType: Scratch.BlockType.REPORTER,
          text: "reverse [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "isPalindrome",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [STR] a palindrome?",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "racecar" } }
        },
        {
          opcode: "countOccurrences",
          blockType: Scratch.BlockType.REPORTER,
          text: "count [SUB] in [STR]",
          arguments: {
            SUB: { type: Scratch.ArgumentType.STRING, defaultValue: "l" },
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" }
          }
        },
        {
          opcode: "padLeft",
          blockType: Scratch.BlockType.REPORTER,
          text: "pad left [STR] to length [LEN] with [CHAR]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "42" },
            LEN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 },
            CHAR: { type: Scratch.ArgumentType.STRING, defaultValue: "0" }
          }
        },
        {
          opcode: "padRight",
          blockType: Scratch.BlockType.REPORTER,
          text: "pad right [STR] to length [LEN] with [CHAR]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hi" },
            LEN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 },
            CHAR: { type: Scratch.ArgumentType.STRING, defaultValue: "." }
          }
        },
        {
          opcode: "trim",
          blockType: Scratch.BlockType.REPORTER,
          text: "trim spaces from [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "  hello  " } }
        },
        {
          opcode: "wordCount",
          blockType: Scratch.BlockType.REPORTER,
          text: "word count of [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "nthWord",
          blockType: Scratch.BlockType.REPORTER,
          text: "word [N] of [STR]",
          arguments: {
            N: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world scratch" }
          }
        },
        {
          opcode: "repeatStr",
          blockType: Scratch.BlockType.REPORTER,
          text: "repeat [STR] [N] times",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "ab" },
            N: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: "removeSpaces",
          blockType: Scratch.BlockType.REPORTER,
          text: "remove all spaces from [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "startsWith",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "[STR] starts with [PRE]?",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" },
            PRE: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" }
          }
        },
        {
          opcode: "endsWith",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "[STR] ends with [SUF]?",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" },
            SUF: { type: Scratch.ArgumentType.STRING, defaultValue: "world" }
          }
        },
        {
          opcode: "replaceAll",
          blockType: Scratch.BlockType.REPORTER,
          text: "replace all [FROM] with [TO] in [STR]",
          arguments: {
            FROM: { type: Scratch.ArgumentType.STRING, defaultValue: "o" },
            TO: { type: Scratch.ArgumentType.STRING, defaultValue: "0" },
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" }
          }
        },
        {
          opcode: "isNumeric",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [STR] a number?",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "42" } }
        },
        {
          opcode: "truncate",
          blockType: Scratch.BlockType.REPORTER,
          text: "truncate [STR] to [LEN] chars with [ELLIPSIS]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" },
            LEN: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 },
            ELLIPSIS: { type: Scratch.ArgumentType.STRING, defaultValue: "..." }
          }
        },
        {
          opcode: "charCode",
          blockType: Scratch.BlockType.REPORTER,
          text: "char code of [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "A" } }
        },
        {
          opcode: "fromCharCode",
          blockType: Scratch.BlockType.REPORTER,
          text: "character from code [N]",
          arguments: { N: { type: Scratch.ArgumentType.NUMBER, defaultValue: 65 } }
        },
        {
          opcode: "countVowels",
          blockType: Scratch.BlockType.REPORTER,
          text: "count vowels in [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        }
      ]
    };
  }

  capitalize(a)      { return a.STR.charAt(0).toUpperCase() + a.STR.slice(1).toLowerCase(); }
  titleCase(a)       { return a.STR.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()); }
  camelCase(a)       { return a.STR.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()); }
  snakeCase(a)       { return a.STR.toLowerCase().replace(/\s+/g, "_"); }
  reverseString(a)   { return a.STR.split("").reverse().join(""); }
  isPalindrome(a)    { const s = a.STR.toLowerCase().replace(/[^a-z0-9]/g,""); return s === s.split("").reverse().join(""); }
  countOccurrences(a){ return a.STR.split(a.SUB).length - 1; }
  padLeft(a)         { return String(a.STR).padStart(a.LEN, a.CHAR || " "); }
  padRight(a)        { return String(a.STR).padEnd(a.LEN, a.CHAR || " "); }
  trim(a)            { return a.STR.trim(); }
  wordCount(a)       { return a.STR.trim() === "" ? 0 : a.STR.trim().split(/\s+/).length; }
  nthWord(a)         { const words = a.STR.trim().split(/\s+/); return words[a.N - 1] ?? ""; }
  repeatStr(a)       { return String(a.STR).repeat(Math.max(0, Math.floor(a.N))); }
  removeSpaces(a)    { return a.STR.replace(/\s+/g, ""); }
  startsWith(a)      { return a.STR.startsWith(a.PRE); }
  endsWith(a)        { return a.STR.endsWith(a.SUF); }
  replaceAll(a)      { return a.STR.split(a.FROM).join(a.TO); }
  isNumeric(a)       { return a.STR.trim() !== "" && !isNaN(Number(a.STR)); }
  truncate(a)        { return a.STR.length <= a.LEN ? a.STR : a.STR.slice(0, a.LEN) + a.ELLIPSIS; }
  charCode(a)        { return a.STR.charCodeAt(0) || "N/A"; }
  fromCharCode(a)    { return String.fromCharCode(Math.floor(a.N)); }
  countVowels(a)     { return (a.STR.match(/[aeiouAEIOU]/g) || []).length; }
}

Scratch.extensions.register(new StringUtilsExtension());
