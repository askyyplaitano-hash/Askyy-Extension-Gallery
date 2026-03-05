class CryptoEncodingExtension {
  getInfo() {
    return {
      id: "cryptoencoding",
      name: "Crypto & Encoding",
      color1: "#37474f",
      color2: "#90a4ae",
      color3: "#102027",
      blocks: [
        {
          opcode: "base64Encode",
          blockType: Scratch.BlockType.REPORTER,
          text: "base64 encode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "base64Decode",
          blockType: Scratch.BlockType.REPORTER,
          text: "base64 decode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "aGVsbG8=" } }
        },
        {
          opcode: "rot13",
          blockType: Scratch.BlockType.REPORTER,
          text: "ROT13 [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "caesarEncrypt",
          blockType: Scratch.BlockType.REPORTER,
          text: "Caesar cipher encrypt [STR] shift [N]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" },
            N:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: "caesarDecrypt",
          blockType: Scratch.BlockType.REPORTER,
          text: "Caesar cipher decrypt [STR] shift [N]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "khoor" },
            N:   { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 }
          }
        },
        {
          opcode: "xorEncrypt",
          blockType: Scratch.BlockType.REPORTER,
          text: "XOR encrypt [STR] key [KEY]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" },
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "key" }
          }
        },
        {
          opcode: "simpleHash",
          blockType: Scratch.BlockType.REPORTER,
          text: "simple hash of [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "djb2Hash",
          blockType: Scratch.BlockType.REPORTER,
          text: "DJB2 hash of [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "hexEncode",
          blockType: Scratch.BlockType.REPORTER,
          text: "hex encode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hi" } }
        },
        {
          opcode: "hexDecode",
          blockType: Scratch.BlockType.REPORTER,
          text: "hex decode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "6869" } }
        },
        {
          opcode: "binaryEncode",
          blockType: Scratch.BlockType.REPORTER,
          text: "binary encode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hi" } }
        },
        {
          opcode: "binaryDecode",
          blockType: Scratch.BlockType.REPORTER,
          text: "binary decode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "01101000 01101001" } }
        },
        {
          opcode: "morseEncode",
          blockType: Scratch.BlockType.REPORTER,
          text: "morse code encode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "urlEncode",
          blockType: Scratch.BlockType.REPORTER,
          text: "URL encode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        },
        {
          opcode: "urlDecode",
          blockType: Scratch.BlockType.REPORTER,
          text: "URL decode [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello%20world" } }
        },
        {
          opcode: "atbashCipher",
          blockType: Scratch.BlockType.REPORTER,
          text: "Atbash cipher [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" } }
        },
        {
          opcode: "vigenerEncrypt",
          blockType: Scratch.BlockType.REPORTER,
          text: "Vigenere encrypt [STR] key [KEY]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello" },
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "key" }
          }
        },
        {
          opcode: "vigenerDecrypt",
          blockType: Scratch.BlockType.REPORTER,
          text: "Vigenere decrypt [STR] key [KEY]",
          arguments: {
            STR: { type: Scratch.ArgumentType.STRING, defaultValue: "rijvs" },
            KEY: { type: Scratch.ArgumentType.STRING, defaultValue: "key" }
          }
        },
        {
          opcode: "numberToBase",
          blockType: Scratch.BlockType.REPORTER,
          text: "number [N] to base [BASE]",
          arguments: {
            N:    { type: Scratch.ArgumentType.NUMBER, defaultValue: 255 },
            BASE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 16 }
          }
        },
        {
          opcode: "baseToNumber",
          blockType: Scratch.BlockType.REPORTER,
          text: "string [STR] from base [BASE] to decimal",
          arguments: {
            STR:  { type: Scratch.ArgumentType.STRING, defaultValue: "ff" },
            BASE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 16 }
          }
        },
        {
          opcode: "checksumLuhn",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [NUM] valid by Luhn algorithm?",
          arguments: { NUM: { type: Scratch.ArgumentType.STRING, defaultValue: "4539578763621486" } }
        },
        {
          opcode: "reverseWords",
          blockType: Scratch.BlockType.REPORTER,
          text: "reverse words in [STR]",
          arguments: { STR: { type: Scratch.ArgumentType.STRING, defaultValue: "hello world" } }
        }
      ]
    };
  }

  base64Encode(a) { try { return btoa(unescape(encodeURIComponent(a.STR))); } catch { return "N/A"; } }
  base64Decode(a) { try { return decodeURIComponent(escape(atob(a.STR))); } catch { return "N/A"; } }

  rot13(a) {
    return a.STR.replace(/[a-zA-Z]/g, c => {
      const base = c <= "Z" ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
    });
  }

  _caesarShift(str, n) {
    n = ((n % 26) + 26) % 26;
    return str.replace(/[a-zA-Z]/g, c => {
      const base = c <= "Z" ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + n) % 26) + base);
    });
  }

  caesarEncrypt(a) { return this._caesarShift(a.STR, a.N); }
  caesarDecrypt(a) { return this._caesarShift(a.STR, -a.N); }

  xorEncrypt(a) {
    return a.STR.split("").map((c, i) =>
      String.fromCharCode(c.charCodeAt(0) ^ a.KEY.charCodeAt(i % a.KEY.length))
    ).join("");
  }

  simpleHash(a) {
    let hash = 0;
    for (let i = 0; i < a.STR.length; i++) hash = (hash * 31 + a.STR.charCodeAt(i)) & 0xffffffff;
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  djb2Hash(a) {
    let hash = 5381;
    for (let i = 0; i < a.STR.length; i++) hash = (((hash << 5) + hash) + a.STR.charCodeAt(i)) & 0xffffffff;
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  hexEncode(a) { return a.STR.split("").map(c => c.charCodeAt(0).toString(16).padStart(2,"0")).join(""); }
  hexDecode(a) { return (a.STR.match(/.{1,2}/g) || []).map(h => String.fromCharCode(parseInt(h,16))).join(""); }

  binaryEncode(a) { return a.STR.split("").map(c => c.charCodeAt(0).toString(2).padStart(8,"0")).join(" "); }
  binaryDecode(a) { return a.STR.split(/\s+/).map(b => String.fromCharCode(parseInt(b,2))).join(""); }

  morseEncode(a) {
    const morse = {
      a:".-",b:"-...",c:"-.-.",d:"-..",e:".",f:"..-.",g:"--.",h:"....",i:"..",j:".---",
      k:"-.-",l:".-..",m:"--",n:"-.",o:"---",p:".--.",q:"--.-",r:".-.",s:"...",t:"-",
      u:"..-",v:"...-",w:".--",x:"-..-",y:"-.--",z:"--..",
      "0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....",
      "6":"-....","7":"--...","8":"---..","9":"----."," ":"/"
    };
    return a.STR.toLowerCase().split("").map(c => morse[c] || "?").join(" ");
  }

  urlEncode(a) { return encodeURIComponent(a.STR); }
  urlDecode(a) { try { return decodeURIComponent(a.STR); } catch { return "N/A"; } }

  atbashCipher(a) {
    return a.STR.replace(/[a-zA-Z]/g, c => {
      const base = c <= "Z" ? 65 : 97;
      return String.fromCharCode(base + (25 - (c.charCodeAt(0) - base)));
    });
  }

  _vigenere(str, key, encrypt) {
    key = key.toLowerCase().replace(/[^a-z]/g,"");
    if (!key.length) return str;
    let ki = 0;
    return str.replace(/[a-zA-Z]/g, c => {
      const base = c <= "Z" ? 65 : 97;
      const shift = key.charCodeAt(ki % key.length) - 97;
      ki++;
      const n = encrypt
        ? (c.charCodeAt(0) - base + shift) % 26
        : (c.charCodeAt(0) - base - shift + 26) % 26;
      return String.fromCharCode(base + n);
    });
  }

  vigenerEncrypt(a) { return this._vigenere(a.STR, a.KEY, true); }
  vigenerDecrypt(a) { return this._vigenere(a.STR, a.KEY, false); }

  numberToBase(a) {
    const base = Math.min(36, Math.max(2, Math.floor(a.BASE)));
    return Math.floor(Math.abs(a.N)).toString(base);
  }

  baseToNumber(a) {
    const base = Math.min(36, Math.max(2, Math.floor(a.BASE)));
    const n = parseInt(a.STR, base);
    return isNaN(n) ? "N/A" : n;
  }

  checksumLuhn(a) {
    const digits = a.NUM.replace(/\D/g,"").split("").map(Number);
    let sum = 0;
    for (let i = digits.length - 1; i >= 0; i--) {
      let d = digits[i];
      if ((digits.length - 1 - i) % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
    }
    return sum % 10 === 0;
  }

  reverseWords(a) { return a.STR.trim().split(/\s+/).reverse().join(" "); }
}

Scratch.extensions.register(new CryptoEncodingExtension());
