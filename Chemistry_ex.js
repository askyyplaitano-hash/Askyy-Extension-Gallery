class ChemistryExtension {
  constructor() {
    this.data = null;
  }

  getInfo() {
    return {
      id: "chemistry",
      name: "Chemistry",
      color1: "#2ecc71",
      color2: "#7bed9f",
      color3: "#1e8449",
      menus: {
        ELEMENTS: {
          acceptReporters: true,
          items: [
            "Hydrogen","Helium","Lithium","Beryllium","Boron","Carbon","Nitrogen","Oxygen",
            "Fluorine","Neon","Sodium","Magnesium","Aluminum","Silicon","Phosphorus","Sulfur",
            "Chlorine","Argon","Potassium","Calcium","Scandium","Titanium","Vanadium","Chromium",
            "Manganese","Iron","Cobalt","Nickel","Copper","Zinc","Gallium","Germanium","Arsenic",
            "Selenium","Bromine","Krypton","Rubidium","Strontium","Yttrium","Zirconium",
            "Niobium","Molybdenum","Technetium","Ruthenium","Rhodium","Palladium","Silver",
            "Cadmium","Indium","Tin","Antimony","Tellurium","Iodine","Xenon","Cesium","Barium",
            "Lanthanum","Cerium","Praseodymium","Neodymium","Promethium","Samarium","Europium",
            "Gadolinium","Terbium","Dysprosium","Holmium","Erbium","Thulium","Ytterbium","Lutetium",
            "Hafnium","Tantalum","Tungsten","Rhenium","Osmium","Iridium","Platinum","Gold",
            "Mercury","Thallium","Lead","Bismuth","Polonium","Astatine","Radon","Francium",
            "Radium","Actinium","Thorium","Protactinium","Uranium","Neptunium","Plutonium",
            "Americium","Curium","Berkelium","Californium","Einsteinium","Fermium","Mendelevium",
            "Nobelium","Lawrencium","Rutherfordium","Dubnium","Seaborgium","Bohrium","Hassium",
            "Meitnerium","Darmstadtium","Roentgenium","Copernicium","Nihonium","Flerovium",
            "Moscovium","Livermorium","Tennessine","Oganesson"
          ]
        }
      },
      blocks: [
        {
          opcode: "symbol",
          blockType: Scratch.BlockType.REPORTER,
          text: "symbol of [ELEMENT]",
          arguments: { ELEMENT: { type: Scratch.ArgumentType.STRING, menu: "ELEMENTS" } }
        },
        {
          opcode: "atomicNumber",
          blockType: Scratch.BlockType.REPORTER,
          text: "atomic number of [ELEMENT]",
          arguments: { ELEMENT: { type: Scratch.ArgumentType.STRING, menu: "ELEMENTS" } }
        },
        {
          opcode: "atomicMass",
          blockType: Scratch.BlockType.REPORTER,
          text: "atomic mass of [ELEMENT]",
          arguments: { ELEMENT: { type: Scratch.ArgumentType.STRING, menu: "ELEMENTS" } }
        },
        {
          opcode: "category",
          blockType: Scratch.BlockType.REPORTER,
          text: "category of [ELEMENT]",
          arguments: { ELEMENT: { type: Scratch.ArgumentType.STRING, menu: "ELEMENTS" } }
        },
        {
          opcode: "isMetal",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [ELEMENT] a metal?",
          arguments: { ELEMENT: { type: Scratch.ArgumentType.STRING, menu: "ELEMENTS" } }
        },
        {
          opcode: "radioactive",
          blockType: Scratch.BlockType.BOOLEAN,
          text: "is [ELEMENT] radioactive?",
          arguments: { ELEMENT: { type: Scratch.ArgumentType.STRING, menu: "ELEMENTS" } }
        }
      ]
    };
  }

  async loadData() {
    if (this.data) return;
    const r = await fetch("https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json");
    const j = await r.json();
    this.data = j.elements;
  }

  async getElement(name) {
    await this.loadData();
    return this.data.find(e => e.name === name);
  }

  async symbol(a) {
    const e = await this.getElement(a.ELEMENT);
    return e?.symbol ?? "N/A";
  }

  async atomicNumber(a) {
    const e = await this.getElement(a.ELEMENT);
    return e?.number ?? "N/A";
  }

  async atomicMass(a) {
    const e = await this.getElement(a.ELEMENT);
    return e?.atomic_mass ?? "N/A";
  }

  async category(a) {
    const e = await this.getElement(a.ELEMENT);
    return e?.category ?? "N/A";
  }

  async isMetal(a) {
    const e = await this.getElement(a.ELEMENT);
    return e ? e.category.includes("metal") : false;
  }

  async radioactive(a) {
    const e = await this.getElement(a.ELEMENT);
    return e?.radioactive ?? false;
  }
}

Scratch.extensions.register(new ChemistryExtension());
