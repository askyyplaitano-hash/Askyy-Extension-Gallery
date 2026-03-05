(function (Scratch) {
  'use strict';
  if (!Scratch.extensions.unsandboxed) {
    throw new Error('This extension must be run unsandboxed');
  }

  class SpaceAstronomy {

    getInfo() {
      return {
        id: 'spaceastronomy',
        name: 'Space & Astronomy',
        color1: '#4a148c',
        color2: '#7b1fa2',
        color3: '#311b92',
        blocks: [
          // PLANETS
          { opcode: 'gravity',        blockType: Scratch.BlockType.REPORTER, text: 'gravity of [PLANET]',              arguments: { PLANET: { type: Scratch.ArgumentType.STRING, menu: 'PLANET' } } },
          { opcode: 'radius',         blockType: Scratch.BlockType.REPORTER, text: 'radius of [PLANET]',              arguments: { PLANET: { type: Scratch.ArgumentType.STRING, menu: 'PLANET' } } },
          { opcode: 'mass',           blockType: Scratch.BlockType.REPORTER, text: 'mass of [PLANET]',                arguments: { PLANET: { type: Scratch.ArgumentType.STRING, menu: 'PLANET' } } },
          { opcode: 'escape',         blockType: Scratch.BlockType.REPORTER, text: 'escape velocity of [PLANET] (km/s)', arguments: { PLANET: { type: Scratch.ArgumentType.STRING, menu: 'PLANET' } } },
          // DISTANCES
          { opcode: 'planetDistance', blockType: Scratch.BlockType.REPORTER, text: 'distance from [A] to [B] (million km)', arguments: {
            A: { type: Scratch.ArgumentType.STRING, menu: 'PLANET' },
            B: { type: Scratch.ArgumentType.STRING, menu: 'PLANET' }
          }},
          // GALAXIES
          { opcode: 'galaxyType',     blockType: Scratch.BlockType.REPORTER, text: 'galaxy type [GALAXY]',            arguments: { GALAXY: { type: Scratch.ArgumentType.STRING, menu: 'GALAXY' } } },
          { opcode: 'galaxyDistance', blockType: Scratch.BlockType.REPORTER, text: 'distance from Milky Way to [GALAXY] (ly)', arguments: { GALAXY: { type: Scratch.ArgumentType.STRING, menu: 'GALAXY' } } },
          { opcode: 'galaxyStars',    blockType: Scratch.BlockType.REPORTER, text: 'number of stars in [GALAXY]',     arguments: { GALAXY: { type: Scratch.ArgumentType.STRING, menu: 'GALAXY' } } },
          // STAR SYSTEMS
          { opcode: 'systemStars',    blockType: Scratch.BlockType.REPORTER, text: 'number of stars in [SYSTEM]',     arguments: { SYSTEM: { type: Scratch.ArgumentType.STRING, menu: 'SYSTEM' } } },
          { opcode: 'systemDistance', blockType: Scratch.BlockType.REPORTER, text: 'distance from Earth to [SYSTEM] (ly)', arguments: { SYSTEM: { type: Scratch.ArgumentType.STRING, menu: 'SYSTEM' } } },
          { opcode: 'systemPlanets',  blockType: Scratch.BlockType.REPORTER, text: 'known planets in [SYSTEM]',       arguments: { SYSTEM: { type: Scratch.ArgumentType.STRING, menu: 'SYSTEM' } } },
          // EXOPLANETS
          { opcode: 'exoMass',        blockType: Scratch.BlockType.REPORTER, text: 'exoplanet mass [EXO] (Earth masses)', arguments: { EXO: { type: Scratch.ArgumentType.STRING, menu: 'EXO' } } },
          { opcode: 'exoTemp',        blockType: Scratch.BlockType.REPORTER, text: 'exoplanet temperature [EXO] (°C)', arguments: { EXO: { type: Scratch.ArgumentType.STRING, menu: 'EXO' } } },
          { opcode: 'exoHab',         blockType: Scratch.BlockType.BOOLEAN,  text: 'is exoplanet habitable? [EXO]',   arguments: { EXO: { type: Scratch.ArgumentType.STRING, menu: 'EXO' } } },
          // COSMOLOGY
          { opcode: 'universeAge',    blockType: Scratch.BlockType.REPORTER, text: 'age of universe (billion years)' },
          { opcode: 'universeRadius', blockType: Scratch.BlockType.REPORTER, text: 'observable universe radius (billion ly)' },
          { opcode: 'darkEnergy',     blockType: Scratch.BlockType.REPORTER, text: 'dark energy percentage' }
        ],

        menus: {
          PLANET: {
            acceptReporters: true,
            items: ['Mercury','Venus','Earth','Moon','Mars','Jupiter','Saturn','Uranus','Neptune']
          },
          GALAXY: {
            acceptReporters: true,
            items: ['Milky Way','Andromeda','Triangulum','Sombrero','Whirlpool','Messier 87']
          },
          SYSTEM: {
            acceptReporters: true,
            items: ['Solar System','Alpha Centauri','TRAPPIST-1','Sirius']
          },
          EXO: {
            acceptReporters: true,
            items: ['Proxima b','TRAPPIST-1e','Kepler-452b','WASP-12b']
          }
        }
      };
    }

    // Planet data: g = surface gravity (m/s²), r = radius (km), m = mass (10^24 kg)
    planets = {
      Mercury: { g: 3.7,   r: 2440,   m: 0.33  },
      Venus:   { g: 8.87,  r: 6052,   m: 4.87  },
      Earth:   { g: 9.81,  r: 6371,   m: 5.97  },
      Moon:    { g: 1.62,  r: 1737,   m: 0.073 },
      Mars:    { g: 3.71,  r: 3389,   m: 0.642 },
      Jupiter: { g: 24.79, r: 69911,  m: 1898  },
      Saturn:  { g: 10.44, r: 58232,  m: 568   },
      Uranus:  { g: 8.69,  r: 25362,  m: 86.8  },
      Neptune: { g: 11.15, r: 24622,  m: 102   }
    };

    // Average distances from the Sun in million km (to compute planet-to-planet distances)
    distFromSun = {
      Mercury: 57.9,
      Venus:   108.2,
      Earth:   149.6,
      Moon:    149.98, // approx Earth + 384,400 km
      Mars:    227.9,
      Jupiter: 778.5,
      Saturn:  1432,
      Uranus:  2867,
      Neptune: 4515
    };

    galaxies = {
      'Milky Way': { type: 'barred spiral', dist: 0,         stars: '100–400 billion' },
      Andromeda:   { type: 'spiral',        dist: 2537000,   stars: '1 trillion'      },
      Triangulum:  { type: 'spiral',        dist: 3000000,   stars: '40 billion'      },
      Sombrero:    { type: 'elliptical',    dist: 29000000,  stars: '800 billion'     },
      Whirlpool:   { type: 'spiral',        dist: 23000000,  stars: '100 billion'     },
      'Messier 87':{ type: 'elliptical',    dist: 53000000,  stars: '1 trillion'      }
    };

    systems = {
      'Solar System':   { stars: 1, dist: 0,    planets: 8 },
      'Alpha Centauri': { stars: 3, dist: 4.37, planets: 2 },
      'TRAPPIST-1':     { stars: 1, dist: 39.6, planets: 7 },
      Sirius:           { stars: 2, dist: 8.6,  planets: 0 }
    };

    exoplanets = {
      'Proxima b':    { mass: 1.27, temp: -39,  hab: true  },
      'TRAPPIST-1e':  { mass: 0.62, temp: -22,  hab: true  },
      'Kepler-452b':  { mass: 5,    temp: 20,   hab: true  },
      'WASP-12b':     { mass: 450,  temp: 2500, hab: false }
    };

    gravity(a)  { return this.planets[a.PLANET]?.g ?? 'N/A'; }
    radius(a)   { return this.planets[a.PLANET]?.r ?? 'N/A'; }
    mass(a)     { return this.planets[a.PLANET]?.m ?? 'N/A'; }

    // FIX: correct escape velocity formula: v = sqrt(2 * G * M / r)
    // G = 6.674e-11 N·m²/kg², M in kg, r in meters → result in m/s → convert to km/s
    escape(a) {
      const p = this.planets[a.PLANET];
      if (!p) return 'N/A';
      const G = 6.674e-11;
      const M = p.m * 1e24;       // kg
      const r = p.r * 1e3;        // meters
      return (Math.sqrt(2 * G * M / r) / 1000).toFixed(2); // km/s
    }

    // FIX: now works for any two planets using Sun distances, not just from Earth
    planetDistance(a) {
      const dA = this.distFromSun[a.A];
      const dB = this.distFromSun[a.B];
      if (dA === undefined || dB === undefined) return 'N/A';
      if (a.A === a.B) return 0;
      // Simple absolute difference (average distance, not orbital calculation)
      return Math.abs(dA - dB).toFixed(1);
    }

    galaxyType(a)     { return this.galaxies[a.GALAXY]?.type  ?? 'N/A'; }
    galaxyDistance(a) { return this.galaxies[a.GALAXY]?.dist  ?? 'N/A'; }
    galaxyStars(a)    { return this.galaxies[a.GALAXY]?.stars ?? 'N/A'; }

    systemStars(a)    { return this.systems[a.SYSTEM]?.stars   ?? 'N/A'; }
    systemDistance(a) { return this.systems[a.SYSTEM]?.dist    ?? 'N/A'; }
    systemPlanets(a)  { return this.systems[a.SYSTEM]?.planets ?? 'N/A'; }

    exoMass(a) { return this.exoplanets[a.EXO]?.mass ?? 'N/A'; }
    exoTemp(a) { return this.exoplanets[a.EXO]?.temp ?? 'N/A'; }
    exoHab(a)  { return this.exoplanets[a.EXO]?.hab  ?? false; }

    universeAge()    { return 13.8; }
    universeRadius() { return 46.5; }
    darkEnergy()     { return 68;   }
  }

  Scratch.extensions.register(new SpaceAstronomy());
})(Scratch);
