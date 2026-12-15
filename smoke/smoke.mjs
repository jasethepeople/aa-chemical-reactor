// <define:import.meta.env>
var define_import_meta_env_default = {};

// src/data/reactions.ts
var REACTOR_CONFIGS = [
  {
    type: "batch",
    name: "Batch Reactor",
    description: "Classic stirred-tank reactor. Good for general synthesis and observation.",
    maxPressure: 10,
    maxTemperature: 800,
    volume: 1,
    rateMultiplier: 1,
    equilibriumShift: 0,
    specialEffects: ["gentle-bubbling"],
    unlockRequirement: void 0
  },
  {
    type: "flow",
    name: "Continuous Flow Reactor",
    description: "Reactants flow through continuously. Higher throughput, precise control.",
    maxPressure: 50,
    maxTemperature: 1200,
    volume: 0.5,
    rateMultiplier: 1.5,
    equilibriumShift: 0.2,
    specialEffects: ["stream-lines"],
    unlockRequirement: "complete_5_reactions"
  },
  {
    type: "pressure-vessel",
    name: "Pressure Vessel",
    description: "High-pressure environment shifts equilibrium toward denser products.",
    maxPressure: 200,
    maxTemperature: 900,
    volume: 0.8,
    rateMultiplier: 0.8,
    equilibriumShift: 0.5,
    specialEffects: ["pressure-gauge"],
    unlockRequirement: "complete_10_reactions"
  },
  {
    type: "vacuum",
    name: "Vacuum Chamber",
    description: "Low pressure favors gas evolution and volatile products.",
    maxPressure: 1e-3,
    maxTemperature: 600,
    volume: 2,
    rateMultiplier: 0.6,
    equilibriumShift: -0.3,
    specialEffects: ["vapor-trails"],
    unlockRequirement: "complete_15_reactions"
  },
  {
    type: "plasma",
    name: "Plasma Reactor",
    description: "Extreme temperatures ionize gases. Enables reactions impossible at lower energy.",
    maxPressure: 5,
    maxTemperature: 5e3,
    volume: 0.3,
    rateMultiplier: 3,
    equilibriumShift: 0.8,
    specialEffects: ["electric-arc", "ion-glow"],
    unlockRequirement: "complete_25_reactions"
  },
  {
    type: "nano",
    name: "Nano-Reactor",
    description: "Confined nanoscale environment. Surface effects dominate. Ultra-selective catalysis.",
    maxPressure: 100,
    maxTemperature: 1500,
    volume: 1e-3,
    rateMultiplier: 5,
    equilibriumShift: 0,
    specialEffects: ["quantum-glow"],
    unlockRequirement: "complete_40_reactions"
  }
];
var REACTION_RULES = [
  {
    id: "neutralization-strong",
    name: "Strong Acid-Strong Base Neutralization",
    description: "H\u207A from acid reacts with OH\u207B from base to form water and a salt.",
    reactantPattern: {
      compoundIds: ["hydrogen-chloride", "sodium-hydroxide"],
      stoichiometry: [1, 1]
    },
    products: [
      { compoundId: "water", stoichiometry: 1 },
      { compoundId: "sodium-chloride", stoichiometry: 1 }
    ],
    enthalpyChange: -57.3,
    activationEnergy: 5,
    preExponential: 1e10,
    visualEffects: [
      { type: "color-change", color: "#FFFFFF", intensity: "low", duration: 2e3 },
      { type: "bubbles", intensity: "low", duration: 3e3 }
    ],
    learningNote: "Neutralization reactions are exothermic. The heat released is called the enthalpy of neutralization."
  },
  {
    id: "neutralization-bicarbonate",
    name: "Acid + Bicarbonate",
    description: "Acid reacts with bicarbonate to produce salt, water, and carbon dioxide gas.",
    reactantPattern: {
      compoundIds: ["hydrogen-chloride", "sodium-bicarbonate"],
      stoichiometry: [1, 1]
    },
    products: [
      { compoundId: "sodium-chloride", stoichiometry: 1 },
      { compoundId: "water", stoichiometry: 1 },
      { compoundId: "carbon-dioxide", stoichiometry: 1 }
    ],
    enthalpyChange: -45,
    activationEnergy: 10,
    preExponential: 8e9,
    visualEffects: [
      { type: "gas-evolution", intensity: "medium", duration: 4e3 },
      { type: "bubbles", intensity: "high", duration: 4e3 }
    ],
    learningNote: "Baking soda (sodium bicarbonate) reacts with acid to produce CO\u2082 \u2014 the chemistry behind baking and volcanoes."
  },
  {
    id: "combustion-methane",
    name: "Methane Combustion",
    description: "Complete combustion of methane yields carbon dioxide and water.",
    reactantPattern: {
      compoundIds: ["methane", "oxygen"],
      stoichiometry: [1, 2],
      minTemp: 800
    },
    products: [
      { compoundId: "carbon-dioxide", stoichiometry: 1 },
      { compoundId: "water", stoichiometry: 2 }
    ],
    enthalpyChange: -890.4,
    activationEnergy: 50,
    preExponential: 1e12,
    visualEffects: [
      { type: "glow", color: "#FF4500", intensity: "high", duration: 3e3 },
      { type: "sparks", intensity: "medium", duration: 2e3 }
    ],
    learningNote: "Combustion is a highly exothermic redox reaction. The negative \u0394H means substantial heat release."
  },
  {
    id: "decomposition-calcium-carbonate",
    name: "Thermal Decomposition of Calcium Carbonate",
    description: "Heat drives off CO\u2082, leaving calcium oxide (quicklime).",
    reactantPattern: {
      compoundIds: ["calcium-carbonate"],
      stoichiometry: [1],
      minTemp: 1100
    },
    products: [
      { compoundId: "calcium-oxide", stoichiometry: 1 },
      { compoundId: "carbon-dioxide", stoichiometry: 1 }
    ],
    enthalpyChange: 178.3,
    activationEnergy: 120,
    preExponential: 1e8,
    visualEffects: [
      { type: "gas-evolution", intensity: "medium", duration: 6e3 },
      { type: "color-change", color: "#FFFFFF", intensity: "low", duration: 4e3 }
    ],
    learningNote: "This is an endothermic decomposition. Energy input is required to break the strong ionic and covalent bonds."
  },
  {
    id: "decomposition-hydrogen-peroxide",
    name: "Catalytic Decomposition of H\u2082O\u2082",
    description: "Hydrogen peroxide decomposes to water and oxygen, especially with catalysts.",
    reactantPattern: {
      compoundIds: ["hydrogen-peroxide"],
      stoichiometry: [2]
    },
    products: [
      { compoundId: "water", stoichiometry: 2 },
      { compoundId: "oxygen", stoichiometry: 1 }
    ],
    enthalpyChange: -196,
    activationEnergy: 75,
    preExponential: 2e7,
    visualEffects: [
      { type: "gas-evolution", intensity: "high", duration: 5e3 },
      { type: "bubbles", intensity: "high", duration: 5e3 }
    ],
    learningNote: "H\u2082O\u2082 is thermodynamically unstable relative to H\u2082O + \xBDO\u2082. Catalysts like MnO\u2082 dramatically lower the activation barrier."
  },
  {
    id: "synthesis-water",
    name: "Hydrogen + Oxygen \u2192 Water",
    description: "Direct synthesis of water from its elements. Highly exothermic.",
    reactantPattern: {
      compoundIds: ["hydrogen", "oxygen"],
      stoichiometry: [2, 1],
      minTemp: 600
    },
    products: [
      { compoundId: "water", stoichiometry: 2 }
    ],
    enthalpyChange: -571.6,
    activationEnergy: 40,
    preExponential: 1e11,
    visualEffects: [
      { type: "glow", color: "#4488FF", intensity: "high", duration: 2e3 },
      { type: "sparks", intensity: "high", duration: 1500 }
    ],
    learningNote: "The Hindenburg disaster demonstrated this reaction. The activation energy is provided by a spark; once started, it is self-sustaining."
  },
  {
    id: "haber-bosch",
    name: "Haber-Bosch Process",
    description: "Catalytic synthesis of ammonia from nitrogen and hydrogen.",
    reactantPattern: {
      compoundIds: ["nitrogen", "hydrogen"],
      stoichiometry: [1, 3],
      minTemp: 673,
      requiresCatalyst: "iron-catalyst"
    },
    products: [
      { compoundId: "ammonia", stoichiometry: 2 }
    ],
    enthalpyChange: -92.4,
    activationEnergy: 80,
    preExponential: 1e9,
    visualEffects: [
      { type: "color-change", color: "#CCFFCC", intensity: "low", duration: 5e3 },
      { type: "bubbles", intensity: "low", duration: 5e3 }
    ],
    learningNote: "The Haber-Bosch process feeds half the world. High pressure and moderate temperature with an iron catalyst maximize ammonia yield."
  },
  {
    id: "quicklime-slaking",
    name: "Slaking of Quicklime",
    description: "Calcium oxide reacts vigorously with water to form calcium hydroxide.",
    reactantPattern: {
      compoundIds: ["calcium-oxide", "water"],
      stoichiometry: [1, 1]
    },
    products: [
      { compoundId: "calcium-hydroxide", stoichiometry: 1 }
    ],
    enthalpyChange: -65.2,
    activationEnergy: 8,
    preExponential: 1e10,
    visualEffects: [
      { type: "glow", color: "#FFAA00", intensity: "medium", duration: 4e3 },
      { type: "smoke", color: "#FFFFFF", intensity: "medium", duration: 3e3 }
    ],
    learningNote: "This reaction is so exothermic that it can produce steam. It was historically used in lime kilns and self-heating cans."
  },
  {
    id: "photosynthesis",
    name: "Photosynthesis (Simplified)",
    description: "Plants convert CO\u2082 and water to glucose using light energy.",
    reactantPattern: {
      compoundIds: ["carbon-dioxide", "water"],
      stoichiometry: [6, 6],
      minTemp: 280
    },
    products: [
      { compoundId: "glucose", stoichiometry: 1 },
      { compoundId: "oxygen", stoichiometry: 6 }
    ],
    enthalpyChange: 2803,
    activationEnergy: 0,
    preExponential: 1e6,
    visualEffects: [
      { type: "glow", color: "#00FF00", intensity: "medium", duration: 6e3 },
      { type: "bubbles", intensity: "medium", duration: 6e3 }
    ],
    learningNote: "Photosynthesis is endothermic \u2014 it stores solar energy in chemical bonds. The reverse process (cellular respiration) releases that energy."
  }
];

// src/data/compounds.ts
var COMPOUNDS = [
  {
    id: "water",
    name: "Water",
    formula: "H\u2082O",
    molecularMass: 18.015,
    atoms: [
      { id: "O1", element: "O", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "H1", element: "H", x: 0.96, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.24, y: 0.93, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [{ from: "O1", to: "H1", type: "single" }, { from: "O1", to: "H2", type: "single" }],
    properties: { meltingPoint: 273.15, boilingPoint: 373.15, phaseAtSTP: "liquid", color: "#AADDFF", acidity: "amphoteric", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -285.8, entropy: 69.9, restricted: false, tags: ["universal-solvent", "essential", "polar"] },
    geometryHints: { O1: { shape: "bent", bondAngle: 104.5 } }
  },
  {
    id: "carbon-dioxide",
    name: "Carbon Dioxide",
    formula: "CO\u2082",
    molecularMass: 44.01,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.16, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -1.16, y: 0, z: 0, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [{ from: "C1", to: "O1", type: "double" }, { from: "C1", to: "O2", type: "double" }],
    properties: { meltingPoint: 194.7, boilingPoint: 194.7, phaseAtSTP: "gas", color: "#E8E8E8", acidity: "acid", polarity: "nonpolar", solubilityInWater: "slightly", enthalpyOfFormation: -393.5, entropy: 213.7, restricted: false, tags: ["greenhouse-gas", "acidic-oxide"] },
    geometryHints: { C1: { shape: "linear", bondAngle: 180 } }
  },
  {
    id: "sodium-chloride",
    name: "Sodium Chloride",
    formula: "NaCl",
    molecularMass: 58.44,
    atoms: [
      { id: "Na1", element: "Na", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "Cl1", element: "Cl", x: 2.36, y: 0, z: 0, formalCharge: -1, lonePairs: 3 }
    ],
    bonds: [{ from: "Na1", to: "Cl1", type: "single" }],
    properties: { meltingPoint: 1074, boilingPoint: 1686, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "neutral", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -411.2, entropy: 72.1, restricted: false, tags: ["salt", "ionic-crystal", "electrolyte"] },
    geometryHints: {}
  },
  {
    id: "hydrogen",
    name: "Hydrogen",
    formula: "H\u2082",
    molecularMass: 2.016,
    atoms: [
      { id: "H1", element: "H", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: 0.74, y: 0, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [{ from: "H1", to: "H2", type: "single" }],
    properties: { meltingPoint: 13.99, boilingPoint: 20.27, phaseAtSTP: "gas", color: "#EEEEEE", acidity: "neutral", polarity: "nonpolar", solubilityInWater: "slightly", enthalpyOfFormation: 0, entropy: 130.7, restricted: false, tags: ["fuel", "diatomic", "lightest"] },
    geometryHints: {}
  },
  {
    id: "oxygen",
    name: "Oxygen",
    formula: "O\u2082",
    molecularMass: 32,
    atoms: [
      { id: "O1", element: "O", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: 1.21, y: 0, z: 0, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [{ from: "O1", to: "O2", type: "double" }],
    properties: { meltingPoint: 54.36, boilingPoint: 90.2, phaseAtSTP: "gas", color: "#CCDDFF", acidity: "neutral", polarity: "nonpolar", solubilityInWater: "slightly", enthalpyOfFormation: 0, entropy: 205.2, restricted: false, tags: ["oxidizer", "essential", "diatomic"] },
    geometryHints: {}
  },
  {
    id: "nitrogen",
    name: "Nitrogen",
    formula: "N\u2082",
    molecularMass: 28.01,
    atoms: [
      { id: "N1", element: "N", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 1 },
      { id: "N2", element: "N", x: 1.1, y: 0, z: 0, formalCharge: 0, lonePairs: 1 }
    ],
    bonds: [{ from: "N1", to: "N2", type: "triple" }],
    properties: { meltingPoint: 63.15, boilingPoint: 77.36, phaseAtSTP: "gas", color: "#DDEEFF", acidity: "neutral", polarity: "nonpolar", solubilityInWater: "slightly", enthalpyOfFormation: 0, entropy: 191.6, restricted: false, tags: ["inert", "diatomic", "atmosphere"] },
    geometryHints: {}
  },
  {
    id: "methane",
    name: "Methane",
    formula: "CH\u2084",
    molecularMass: 16.04,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H1", element: "H", x: 0.63, y: 0.63, z: 0.63, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.63, y: -0.63, z: 0.63, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -0.63, y: 0.63, z: -0.63, formalCharge: 0, lonePairs: 0 },
      { id: "H4", element: "H", x: 0.63, y: -0.63, z: -0.63, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "C1", to: "H1", type: "single" },
      { from: "C1", to: "H2", type: "single" },
      { from: "C1", to: "H3", type: "single" },
      { from: "C1", to: "H4", type: "single" }
    ],
    properties: { meltingPoint: 90.69, boilingPoint: 111.66, phaseAtSTP: "gas", color: "#DDDDDD", acidity: "neutral", polarity: "nonpolar", solubilityInWater: "slightly", enthalpyOfFormation: -74.6, entropy: 186.3, restricted: false, tags: ["fuel", "greenhouse-gas", "alkane"] },
    geometryHints: { C1: { shape: "tetrahedral", bondAngle: 109.5 } }
  },
  {
    id: "ammonia",
    name: "Ammonia",
    formula: "NH\u2083",
    molecularMass: 17.03,
    atoms: [
      { id: "N1", element: "N", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 1 },
      { id: "H1", element: "H", x: 0.94, y: 0, z: 0.38, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.47, y: 0.81, z: 0.38, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -0.47, y: -0.81, z: 0.38, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "N1", to: "H1", type: "single" },
      { from: "N1", to: "H2", type: "single" },
      { from: "N1", to: "H3", type: "single" }
    ],
    properties: { meltingPoint: 195.42, boilingPoint: 239.81, phaseAtSTP: "gas", color: "#CCFFCC", acidity: "base", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -45.9, entropy: 192.8, restricted: false, tags: ["base", "fertilizer", "polar"] },
    geometryHints: { N1: { shape: "trigonal-pyramidal", bondAngle: 107.8 } }
  },
  {
    id: "hydrogen-chloride",
    name: "Hydrogen Chloride",
    formula: "HCl",
    molecularMass: 36.46,
    atoms: [
      { id: "H1", element: "H", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "Cl1", element: "Cl", x: 1.27, y: 0, z: 0, formalCharge: 0, lonePairs: 3 }
    ],
    bonds: [{ from: "H1", to: "Cl1", type: "single" }],
    properties: { meltingPoint: 158.97, boilingPoint: 188.11, phaseAtSTP: "gas", color: "#EEFFEE", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -92.3, entropy: 186.9, restricted: false, tags: ["strong-acid", "electrolyte"] },
    geometryHints: {}
  },
  {
    id: "sulfuric-acid",
    name: "Sulfuric Acid",
    formula: "H\u2082SO\u2084",
    molecularMass: 98.079,
    atoms: [
      { id: "S1", element: "S", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.43, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -1.43, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O3", element: "O", x: 0, y: 1, z: 0.8, formalCharge: -1, lonePairs: 2 },
      { id: "O4", element: "O", x: 0, y: -1, z: 0.8, formalCharge: 0, lonePairs: 2 },
      { id: "H1", element: "H", x: 0.5, y: 1.5, z: 1.2, formalCharge: 1, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.5, y: -1.5, z: 1.2, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "S1", to: "O1", type: "double" },
      { from: "S1", to: "O2", type: "double" },
      { from: "S1", to: "O3", type: "single" },
      { from: "S1", to: "O4", type: "single" },
      { from: "O3", to: "H1", type: "single" },
      { from: "O4", to: "H2", type: "single" }
    ],
    properties: { meltingPoint: 283.46, boilingPoint: 610, phaseAtSTP: "liquid", color: "#FFFFCC", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -814, entropy: 156.9, restricted: false, tags: ["strong-acid", "diprotic", "industrial"] },
    geometryHints: { S1: { shape: "tetrahedral", bondAngle: 109.5 } }
  },
  {
    id: "sodium-hydroxide",
    name: "Sodium Hydroxide",
    formula: "NaOH",
    molecularMass: 40,
    atoms: [
      { id: "Na1", element: "Na", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "O1", element: "O", x: 2, y: 0, z: 0, formalCharge: -1, lonePairs: 3 },
      { id: "H1", element: "H", x: 2.96, y: 0, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [{ from: "O1", to: "H1", type: "single" }],
    properties: { meltingPoint: 596, boilingPoint: 1663, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -469.6, entropy: 75.9, restricted: false, tags: ["strong-base", "caustic", "industrial"] },
    geometryHints: {}
  },
  {
    id: "calcium-carbonate",
    name: "Calcium Carbonate",
    formula: "CaCO\u2083",
    molecularMass: 100.09,
    atoms: [
      { id: "Ca1", element: "Ca", x: 0, y: 0, z: 0, formalCharge: 2, lonePairs: 0 },
      { id: "C1", element: "C", x: 2.5, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 3.5, y: 0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O2", element: "O", x: 3.5, y: -0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O3", element: "O", x: 2.5, y: 0, z: 1.2, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [
      { from: "C1", to: "O1", type: "single" },
      { from: "C1", to: "O2", type: "single" },
      { from: "C1", to: "O3", type: "double" }
    ],
    properties: { meltingPoint: 1612, boilingPoint: 1612, phaseAtSTP: "solid", color: "#F5F5DC", acidity: "base", polarity: "ionic", solubilityInWater: "insoluble", enthalpyOfFormation: -1207.6, entropy: 91.7, restricted: false, tags: ["chalk", "limestone", "antacid"] },
    geometryHints: { C1: { shape: "trigonal-planar", bondAngle: 120 } }
  },
  {
    id: "calcium-oxide",
    name: "Calcium Oxide",
    formula: "CaO",
    molecularMass: 56.08,
    atoms: [
      { id: "Ca1", element: "Ca", x: 0, y: 0, z: 0, formalCharge: 2, lonePairs: 0 },
      { id: "O1", element: "O", x: 2, y: 0, z: 0, formalCharge: -2, lonePairs: 2 }
    ],
    bonds: [{ from: "Ca1", to: "O1", type: "single" }],
    properties: { meltingPoint: 2888, boilingPoint: 3123, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "slightly", enthalpyOfFormation: -635.5, entropy: 39.8, restricted: false, tags: ["quicklime", "strong-base", "industrial"] },
    geometryHints: {}
  },
  {
    id: "calcium-hydroxide",
    name: "Calcium Hydroxide",
    formula: "Ca(OH)\u2082",
    molecularMass: 74.09,
    atoms: [
      { id: "Ca1", element: "Ca", x: 0, y: 0, z: 0, formalCharge: 2, lonePairs: 0 },
      { id: "O1", element: "O", x: 2, y: 0.5, z: 0, formalCharge: -1, lonePairs: 3 },
      { id: "O2", element: "O", x: 2, y: -0.5, z: 0, formalCharge: -1, lonePairs: 3 },
      { id: "H1", element: "H", x: 2.96, y: 0.5, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: 2.96, y: -0.5, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [{ from: "O1", to: "H1", type: "single" }, { from: "O2", to: "H2", type: "single" }],
    properties: { meltingPoint: 853, boilingPoint: 1663, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "slightly", enthalpyOfFormation: -986.1, entropy: 83.4, restricted: false, tags: ["slaked-lime", "strong-base", "construction"] },
    geometryHints: {}
  },
  {
    id: "iron-oxide",
    name: "Iron(III) Oxide",
    formula: "Fe\u2082O\u2083",
    molecularMass: 159.69,
    atoms: [
      { id: "Fe1", element: "Fe", x: 0, y: 0, z: 0, formalCharge: 3, lonePairs: 0 },
      { id: "Fe2", element: "Fe", x: 3, y: 0, z: 0, formalCharge: 3, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.5, y: 1.5, z: 0, formalCharge: -2, lonePairs: 2 },
      { id: "O2", element: "O", x: 1.5, y: -1.5, z: 0, formalCharge: -2, lonePairs: 2 },
      { id: "O3", element: "O", x: 1.5, y: 0, z: 2, formalCharge: -2, lonePairs: 2 }
    ],
    bonds: [
      { from: "Fe1", to: "O1", type: "single" },
      { from: "Fe1", to: "O2", type: "single" },
      { from: "Fe2", to: "O1", type: "single" },
      { from: "Fe2", to: "O3", type: "single" }
    ],
    properties: { meltingPoint: 1838, boilingPoint: 3196, phaseAtSTP: "solid", color: "#8B4513", acidity: "amphoteric", polarity: "ionic", solubilityInWater: "insoluble", enthalpyOfFormation: -824.2, entropy: 87.4, restricted: false, tags: ["rust", "pigment", "ore"] },
    geometryHints: {}
  },
  {
    id: "copper-sulfate",
    name: "Copper(II) Sulfate",
    formula: "CuSO\u2084",
    molecularMass: 159.61,
    atoms: [
      { id: "Cu1", element: "Cu", x: 0, y: 0, z: 0, formalCharge: 2, lonePairs: 0 },
      { id: "S1", element: "S", x: 2.5, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 3.5, y: 0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O2", element: "O", x: 3.5, y: -0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O3", element: "O", x: 2.5, y: 0, z: 1.2, formalCharge: -1, lonePairs: 2 },
      { id: "O4", element: "O", x: 2.5, y: 0, z: -1.2, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [
      { from: "S1", to: "O1", type: "single" },
      { from: "S1", to: "O2", type: "single" },
      { from: "S1", to: "O3", type: "single" },
      { from: "S1", to: "O4", type: "double" }
    ],
    properties: { meltingPoint: 383, boilingPoint: 650, phaseAtSTP: "solid", color: "#1E90FF", acidity: "acid", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -771.4, entropy: 109.2, restricted: false, tags: ["blue-crystal", "fungicide", "electrolyte"] },
    geometryHints: { S1: { shape: "tetrahedral", bondAngle: 109.5 } }
  },
  {
    id: "hydrogen-peroxide",
    name: "Hydrogen Peroxide",
    formula: "H\u2082O\u2082",
    molecularMass: 34.01,
    atoms: [
      { id: "O1", element: "O", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: 1.48, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "H1", element: "H", x: -0.94, y: 0.75, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: 2.42, y: 0.75, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "O1", to: "O2", type: "single" },
      { from: "O1", to: "H1", type: "single" },
      { from: "O2", to: "H2", type: "single" }
    ],
    properties: { meltingPoint: 272.74, boilingPoint: 423.35, phaseAtSTP: "liquid", color: "#FFFFFF", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -187.8, entropy: 109.6, restricted: false, tags: ["oxidizer", "disinfectant", "bleach"] },
    geometryHints: { O1: { shape: "bent", bondAngle: 111.5 }, O2: { shape: "bent", bondAngle: 111.5 } }
  },
  {
    id: "sulfur-dioxide",
    name: "Sulfur Dioxide",
    formula: "SO\u2082",
    molecularMass: 64.07,
    atoms: [
      { id: "S1", element: "S", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 1 },
      { id: "O1", element: "O", x: 1.43, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -0.72, y: 1.24, z: 0, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [{ from: "S1", to: "O1", type: "double" }, { from: "S1", to: "O2", type: "double" }],
    properties: { meltingPoint: 197.65, boilingPoint: 263.15, phaseAtSTP: "gas", color: "#FFFFFF", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -296.8, entropy: 248.2, restricted: false, tags: ["pollutant", "acidic-oxide", "bleach"] },
    geometryHints: { S1: { shape: "bent", bondAngle: 119 } }
  },
  {
    id: "nitrogen-dioxide",
    name: "Nitrogen Dioxide",
    formula: "NO\u2082",
    molecularMass: 46.01,
    atoms: [
      { id: "N1", element: "N", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.2, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -1.2, y: 0, z: 0, formalCharge: -1, lonePairs: 2 }
    ],
    bonds: [{ from: "N1", to: "O1", type: "double" }, { from: "N1", to: "O2", type: "single" }],
    properties: { meltingPoint: 262.05, boilingPoint: 294.25, phaseAtSTP: "gas", color: "#FF5500", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: 33.2, entropy: 240.1, restricted: false, tags: ["pollutant", "brown-gas", "radical"] },
    geometryHints: { N1: { shape: "bent", bondAngle: 134 } }
  },
  {
    id: "carbon-monoxide",
    name: "Carbon Monoxide",
    formula: "CO",
    molecularMass: 28.01,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 1 },
      { id: "O1", element: "O", x: 1.13, y: 0, z: 0, formalCharge: -1, lonePairs: 2 }
    ],
    bonds: [{ from: "C1", to: "O1", type: "triple" }],
    properties: { meltingPoint: 68.15, boilingPoint: 81.65, phaseAtSTP: "gas", color: "#DDDDDD", acidity: "neutral", polarity: "polar", solubilityInWater: "slightly", enthalpyOfFormation: -110.5, entropy: 197.7, restricted: false, tags: ["toxic", "fuel", "reducing-agent"] },
    geometryHints: { C1: { shape: "linear", bondAngle: 180 } }
  },
  {
    id: "magnesium-oxide",
    name: "Magnesium Oxide",
    formula: "MgO",
    molecularMass: 40.3,
    atoms: [
      { id: "Mg1", element: "Mg", x: 0, y: 0, z: 0, formalCharge: 2, lonePairs: 0 },
      { id: "O1", element: "O", x: 2, y: 0, z: 0, formalCharge: -2, lonePairs: 2 }
    ],
    bonds: [{ from: "Mg1", to: "O1", type: "single" }],
    properties: { meltingPoint: 3125, boilingPoint: 3873, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "insoluble", enthalpyOfFormation: -601.6, entropy: 27, restricted: false, tags: ["refractory", "antacid", "insulator"] },
    geometryHints: {}
  },
  {
    id: "aluminum-oxide",
    name: "Aluminum Oxide",
    formula: "Al\u2082O\u2083",
    molecularMass: 101.96,
    atoms: [
      { id: "Al1", element: "Al", x: 0, y: 0, z: 0, formalCharge: 3, lonePairs: 0 },
      { id: "Al2", element: "Al", x: 3, y: 0, z: 0, formalCharge: 3, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.5, y: 1.5, z: 0, formalCharge: -2, lonePairs: 2 },
      { id: "O2", element: "O", x: 1.5, y: -1.5, z: 0, formalCharge: -2, lonePairs: 2 },
      { id: "O3", element: "O", x: 1.5, y: 0, z: 2, formalCharge: -2, lonePairs: 2 }
    ],
    bonds: [
      { from: "Al1", to: "O1", type: "single" },
      { from: "Al1", to: "O2", type: "single" },
      { from: "Al2", to: "O1", type: "single" },
      { from: "Al2", to: "O3", type: "single" }
    ],
    properties: { meltingPoint: 2345, boilingPoint: 3273, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "amphoteric", polarity: "ionic", solubilityInWater: "insoluble", enthalpyOfFormation: -1675.7, entropy: 50.9, restricted: false, tags: ["corundum", "refractory", "ceramic"] },
    geometryHints: {}
  },
  {
    id: "silicon-dioxide",
    name: "Silicon Dioxide",
    formula: "SiO\u2082",
    molecularMass: 60.08,
    atoms: [
      { id: "Si1", element: "Si", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.61, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -1.61, y: 0, z: 0, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [{ from: "Si1", to: "O1", type: "double" }, { from: "Si1", to: "O2", type: "double" }],
    properties: { meltingPoint: 1986, boilingPoint: 2503, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "acid", polarity: "nonpolar", solubilityInWater: "insoluble", enthalpyOfFormation: -910.7, entropy: 41.5, restricted: false, tags: ["quartz", "glass", "sand", "network-solid"] },
    geometryHints: { Si1: { shape: "linear", bondAngle: 180 } }
  },
  {
    id: "sodium-bicarbonate",
    name: "Sodium Bicarbonate",
    formula: "NaHCO\u2083",
    molecularMass: 84.01,
    atoms: [
      { id: "Na1", element: "Na", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "H1", element: "H", x: 2, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C1", element: "C", x: 3, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 4, y: 0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O2", element: "O", x: 4, y: -0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O3", element: "O", x: 3, y: 0, z: 1.2, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [
      { from: "C1", to: "O1", type: "single" },
      { from: "C1", to: "O2", type: "single" },
      { from: "C1", to: "O3", type: "double" },
      { from: "O1", to: "H1", type: "single" }
    ],
    properties: { meltingPoint: 543, boilingPoint: 851, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -950.8, entropy: 102.1, restricted: false, tags: ["baking-soda", "weak-base", "antacid"] },
    geometryHints: { C1: { shape: "trigonal-planar", bondAngle: 120 } }
  },
  {
    id: "sodium-carbonate",
    name: "Sodium Carbonate",
    formula: "Na\u2082CO\u2083",
    molecularMass: 105.99,
    atoms: [
      { id: "Na1", element: "Na", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "Na2", element: "Na", x: 3, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "C1", element: "C", x: 1.5, y: 1.5, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 2.5, y: 2.3, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O2", element: "O", x: 0.5, y: 2.3, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O3", element: "O", x: 1.5, y: 1.5, z: 1.2, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [
      { from: "C1", to: "O1", type: "single" },
      { from: "C1", to: "O2", type: "single" },
      { from: "C1", to: "O3", type: "double" }
    ],
    properties: { meltingPoint: 1124, boilingPoint: 1124, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -1130.7, entropy: 135, restricted: false, tags: ["washing-soda", "soluble", "strong-base"] },
    geometryHints: { C1: { shape: "trigonal-planar", bondAngle: 120 } }
  },
  {
    id: "potassium-hydroxide",
    name: "Potassium Hydroxide",
    formula: "KOH",
    molecularMass: 56.11,
    atoms: [
      { id: "K1", element: "K", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "O1", element: "O", x: 2, y: 0, z: 0, formalCharge: -1, lonePairs: 3 },
      { id: "H1", element: "H", x: 2.96, y: 0, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [{ from: "O1", to: "H1", type: "single" }],
    properties: { meltingPoint: 673, boilingPoint: 1593, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "base", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -424.8, entropy: 81.2, restricted: false, tags: ["strong-base", "caustic", "electrolyte"] },
    geometryHints: {}
  },
  {
    id: "nitric-acid",
    name: "Nitric Acid",
    formula: "HNO\u2083",
    molecularMass: 63.01,
    atoms: [
      { id: "N1", element: "N", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.21, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -0.6, y: 1.04, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O3", element: "O", x: -0.6, y: -1.04, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "H1", element: "H", x: -1.56, y: -1.04, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "N1", to: "O1", type: "double" },
      { from: "N1", to: "O2", type: "single" },
      { from: "N1", to: "O3", type: "single" },
      { from: "O3", to: "H1", type: "single" }
    ],
    properties: { meltingPoint: 231.55, boilingPoint: 356.15, phaseAtSTP: "liquid", color: "#FFFFCC", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -174.1, entropy: 155.6, restricted: false, tags: ["strong-acid", "oxidizer", "industrial"] },
    geometryHints: { N1: { shape: "trigonal-planar", bondAngle: 120 } }
  },
  {
    id: "hydrogen-sulfide",
    name: "Hydrogen Sulfide",
    formula: "H\u2082S",
    molecularMass: 34.08,
    atoms: [
      { id: "S1", element: "S", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "H1", element: "H", x: 1.34, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.67, y: 1.16, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [{ from: "S1", to: "H1", type: "single" }, { from: "S1", to: "H2", type: "single" }],
    properties: { meltingPoint: 187.63, boilingPoint: 213.55, phaseAtSTP: "gas", color: "#FFFFAA", acidity: "acid", polarity: "polar", solubilityInWater: "slightly", enthalpyOfFormation: -20.6, entropy: 205.8, restricted: false, tags: ["toxic", "rotten-egg", "weak-acid"] },
    geometryHints: { S1: { shape: "bent", bondAngle: 92.1 } }
  },
  {
    id: "phosphoric-acid",
    name: "Phosphoric Acid",
    formula: "H\u2083PO\u2084",
    molecularMass: 97.99,
    atoms: [
      { id: "P1", element: "P", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.51, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: -0.76, y: 1.31, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O3", element: "O", x: -0.76, y: -1.31, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O4", element: "O", x: 0, y: 0, z: 1.2, formalCharge: 0, lonePairs: 2 },
      { id: "H1", element: "H", x: 2.47, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -1.72, y: 1.31, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -1.72, y: -1.31, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "P1", to: "O1", type: "single" },
      { from: "P1", to: "O2", type: "single" },
      { from: "P1", to: "O3", type: "single" },
      { from: "P1", to: "O4", type: "double" },
      { from: "O1", to: "H1", type: "single" },
      { from: "O2", to: "H2", type: "single" },
      { from: "O3", to: "H3", type: "single" }
    ],
    properties: { meltingPoint: 315.45, boilingPoint: 484, phaseAtSTP: "liquid", color: "#FFFFEE", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -1288.3, entropy: 158.2, restricted: false, tags: ["triprotic", "fertilizer", "weak-acid"] },
    geometryHints: { P1: { shape: "tetrahedral", bondAngle: 109.5 } }
  },
  {
    id: "silver-nitrate",
    name: "Silver Nitrate",
    formula: "AgNO\u2083",
    molecularMass: 169.87,
    atoms: [
      { id: "Ag1", element: "Ag", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "N1", element: "N", x: 2.5, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "O1", element: "O", x: 3.5, y: 0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O2", element: "O", x: 3.5, y: -0.8, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "O3", element: "O", x: 2.5, y: 0, z: 1.2, formalCharge: -1, lonePairs: 2 }
    ],
    bonds: [
      { from: "N1", to: "O1", type: "single" },
      { from: "N1", to: "O2", type: "single" },
      { from: "N1", to: "O3", type: "double" }
    ],
    properties: { meltingPoint: 485, boilingPoint: 717, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "neutral", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -124.4, entropy: 140.9, restricted: false, tags: ["photo-sensitive", "oxidizer", "stain"] },
    geometryHints: { N1: { shape: "trigonal-planar", bondAngle: 120 } }
  },
  {
    id: "potassium-permanganate",
    name: "Potassium Permanganate",
    formula: "KMnO\u2084",
    molecularMass: 158.03,
    atoms: [
      { id: "K1", element: "K", x: 0, y: 0, z: 0, formalCharge: 1, lonePairs: 0 },
      { id: "Mn1", element: "Mn", x: 2.5, y: 0, z: 0, formalCharge: 7, lonePairs: 0 },
      { id: "O1", element: "O", x: 3.5, y: 0.8, z: 0, formalCharge: -2, lonePairs: 2 },
      { id: "O2", element: "O", x: 3.5, y: -0.8, z: 0, formalCharge: -2, lonePairs: 2 },
      { id: "O3", element: "O", x: 2.5, y: 0, z: 1.2, formalCharge: -2, lonePairs: 2 },
      { id: "O4", element: "O", x: 2.5, y: 0, z: -1.2, formalCharge: -2, lonePairs: 2 }
    ],
    bonds: [
      { from: "Mn1", to: "O1", type: "double" },
      { from: "Mn1", to: "O2", type: "double" },
      { from: "Mn1", to: "O3", type: "double" },
      { from: "Mn1", to: "O4", type: "double" }
    ],
    properties: { meltingPoint: 513, boilingPoint: 513, phaseAtSTP: "solid", color: "#800080", acidity: "neutral", polarity: "ionic", solubilityInWater: "soluble", enthalpyOfFormation: -837.2, entropy: 171.7, restricted: false, tags: ["oxidizer", "disinfectant", "purple", "strong-oxidizer"] },
    geometryHints: { Mn1: { shape: "tetrahedral", bondAngle: 109.5 } }
  },
  {
    id: "ethanol",
    name: "Ethanol",
    formula: "C\u2082H\u2085OH",
    molecularMass: 46.07,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C2", element: "C", x: 1.54, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 2.24, y: 1, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "H1", element: "H", x: -0.36, y: 1.03, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.36, y: -0.51, z: 0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -0.36, y: -0.51, z: -0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H4", element: "H", x: 1.9, y: -0.51, z: 0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H5", element: "H", x: 1.9, y: -0.51, z: -0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H6", element: "H", x: 2.84, y: 0.7, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "C1", to: "C2", type: "single" },
      { from: "C2", to: "O1", type: "single" },
      { from: "C1", to: "H1", type: "single" },
      { from: "C1", to: "H2", type: "single" },
      { from: "C1", to: "H3", type: "single" },
      { from: "C2", to: "H4", type: "single" },
      { from: "C2", to: "H5", type: "single" },
      { from: "O1", to: "H6", type: "single" }
    ],
    properties: { meltingPoint: 159.05, boilingPoint: 351.44, phaseAtSTP: "liquid", color: "#DDEEFF", acidity: "neutral", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -277.6, entropy: 160.7, restricted: false, tags: ["alcohol", "solvent", "fuel", "biofuel"] },
    geometryHints: { C1: { shape: "tetrahedral", bondAngle: 109.5 }, C2: { shape: "tetrahedral", bondAngle: 109.5 }, O1: { shape: "bent", bondAngle: 104.5 } }
  },
  {
    id: "acetic-acid",
    name: "Acetic Acid",
    formula: "CH\u2083COOH",
    molecularMass: 60.05,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C2", element: "C", x: 1.54, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 2.24, y: 1, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: 2.24, y: -1, z: 0, formalCharge: -1, lonePairs: 2 },
      { id: "H1", element: "H", x: -0.36, y: 1.03, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.36, y: -0.51, z: 0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -0.36, y: -0.51, z: -0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H4", element: "H", x: 2.84, y: 1, z: 0, formalCharge: 1, lonePairs: 0 }
    ],
    bonds: [
      { from: "C1", to: "C2", type: "single" },
      { from: "C2", to: "O1", type: "double" },
      { from: "C2", to: "O2", type: "single" },
      { from: "C1", to: "H1", type: "single" },
      { from: "C1", to: "H2", type: "single" },
      { from: "C1", to: "H3", type: "single" },
      { from: "O2", to: "H4", type: "single" }
    ],
    properties: { meltingPoint: 289.85, boilingPoint: 391.25, phaseAtSTP: "liquid", color: "#EEFFDD", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -484.5, entropy: 159.8, restricted: false, tags: ["weak-acid", "vinegar", "organic"] },
    geometryHints: { C1: { shape: "tetrahedral", bondAngle: 109.5 }, C2: { shape: "trigonal-planar", bondAngle: 120 } }
  },
  {
    id: "benzene",
    name: "Benzene",
    formula: "C\u2086H\u2086",
    molecularMass: 78.11,
    atoms: [
      { id: "C1", element: "C", x: 1.4, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C2", element: "C", x: 0.7, y: 1.21, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C3", element: "C", x: -0.7, y: 1.21, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C4", element: "C", x: -1.4, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C5", element: "C", x: -0.7, y: -1.21, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C6", element: "C", x: 0.7, y: -1.21, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H1", element: "H", x: 2.49, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: 1.25, y: 2.16, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -1.25, y: 2.16, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H4", element: "H", x: -2.49, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H5", element: "H", x: -1.25, y: -2.16, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H6", element: "H", x: 1.25, y: -2.16, z: 0, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "C1", to: "C2", type: "aromatic" },
      { from: "C2", to: "C3", type: "aromatic" },
      { from: "C3", to: "C4", type: "aromatic" },
      { from: "C4", to: "C5", type: "aromatic" },
      { from: "C5", to: "C6", type: "aromatic" },
      { from: "C6", to: "C1", type: "aromatic" },
      { from: "C1", to: "H1", type: "single" },
      { from: "C2", to: "H2", type: "single" },
      { from: "C3", to: "H3", type: "single" },
      { from: "C4", to: "H4", type: "single" },
      { from: "C5", to: "H5", type: "single" },
      { from: "C6", to: "H6", type: "single" }
    ],
    properties: { meltingPoint: 278.68, boilingPoint: 353.25, phaseAtSTP: "liquid", color: "#DDDDDD", acidity: "neutral", polarity: "nonpolar", solubilityInWater: "insoluble", enthalpyOfFormation: 49, entropy: 173.3, restricted: false, tags: ["aromatic", "solvent", "organic", "carcinogen"] },
    geometryHints: {
      C1: { shape: "trigonal-planar", bondAngle: 120 },
      C2: { shape: "trigonal-planar", bondAngle: 120 },
      C3: { shape: "trigonal-planar", bondAngle: 120 },
      C4: { shape: "trigonal-planar", bondAngle: 120 },
      C5: { shape: "trigonal-planar", bondAngle: 120 },
      C6: { shape: "trigonal-planar", bondAngle: 120 }
    }
  },
  {
    id: "glucose",
    name: "Glucose",
    formula: "C\u2086H\u2081\u2082O\u2086",
    molecularMass: 180.16,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C2", element: "C", x: 1.54, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C3", element: "C", x: 2.54, y: 1, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C4", element: "C", x: 3.54, y: 1, z: 1.54, formalCharge: 0, lonePairs: 0 },
      { id: "C5", element: "C", x: 2.54, y: 1, z: 3.08, formalCharge: 0, lonePairs: 0 },
      { id: "C6", element: "C", x: 1.54, y: 0, z: 3.08, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: -0.5, y: -1, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O2", element: "O", x: 1.54, y: 0, z: -1.5, formalCharge: 0, lonePairs: 2 },
      { id: "O3", element: "O", x: 2.54, y: 2, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "O4", element: "O", x: 4.54, y: 1, z: 1.54, formalCharge: 0, lonePairs: 2 },
      { id: "O5", element: "O", x: 2.54, y: 2, z: 3.08, formalCharge: 0, lonePairs: 2 },
      { id: "O6", element: "O", x: 0.54, y: 0, z: 3.08, formalCharge: 0, lonePairs: 2 }
    ],
    bonds: [
      { from: "C1", to: "C2", type: "single" },
      { from: "C2", to: "C3", type: "single" },
      { from: "C3", to: "C4", type: "single" },
      { from: "C4", to: "C5", type: "single" },
      { from: "C5", to: "C6", type: "single" },
      { from: "C6", to: "C1", type: "single" },
      { from: "C1", to: "O1", type: "single" },
      { from: "C2", to: "O2", type: "single" },
      { from: "C3", to: "O3", type: "single" },
      { from: "C4", to: "O4", type: "single" },
      { from: "C5", to: "O5", type: "single" },
      { from: "C6", to: "O6", type: "single" }
    ],
    properties: { meltingPoint: 419, boilingPoint: 603, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "neutral", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -1273.3, entropy: 212, restricted: false, tags: ["sugar", "carbohydrate", "energy", "biological"] },
    geometryHints: { C1: { shape: "tetrahedral", bondAngle: 109.5 }, C2: { shape: "tetrahedral", bondAngle: 109.5 } }
  },
  {
    id: "urea",
    name: "Urea",
    formula: "CO(NH\u2082)\u2082",
    molecularMass: 60.06,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.21, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "N1", element: "N", x: -0.6, y: 1.04, z: 0, formalCharge: 0, lonePairs: 1 },
      { id: "N2", element: "N", x: -0.6, y: -1.04, z: 0, formalCharge: 0, lonePairs: 1 },
      { id: "H1", element: "H", x: -1.67, y: 1.04, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H2", element: "H", x: -0.3, y: 1.67, z: 0.89, formalCharge: 0, lonePairs: 0 },
      { id: "H3", element: "H", x: -1.67, y: -1.04, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "H4", element: "H", x: -0.3, y: -1.67, z: 0.89, formalCharge: 0, lonePairs: 0 }
    ],
    bonds: [
      { from: "C1", to: "O1", type: "double" },
      { from: "C1", to: "N1", type: "single" },
      { from: "C1", to: "N2", type: "single" },
      { from: "N1", to: "H1", type: "single" },
      { from: "N1", to: "H2", type: "single" },
      { from: "N2", to: "H3", type: "single" },
      { from: "N2", to: "H4", type: "single" }
    ],
    properties: { meltingPoint: 406.85, boilingPoint: 465, phaseAtSTP: "solid", color: "#FFFFFF", acidity: "neutral", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: -333.5, entropy: 104.6, restricted: false, tags: ["fertilizer", "organic", "nitrogen-source"] },
    geometryHints: { C1: { shape: "trigonal-planar", bondAngle: 120 }, N1: { shape: "trigonal-pyramidal", bondAngle: 107 }, N2: { shape: "trigonal-pyramidal", bondAngle: 107 } }
  },
  {
    id: "hydrogen-cyanide",
    name: "Hydrogen Cyanide",
    formula: "HCN",
    molecularMass: 27.03,
    atoms: [
      { id: "H1", element: "H", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "C1", element: "C", x: 1.06, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "N1", element: "N", x: 2.27, y: 0, z: 0, formalCharge: 0, lonePairs: 1 }
    ],
    bonds: [{ from: "H1", to: "C1", type: "single" }, { from: "C1", to: "N1", type: "triple" }],
    properties: { meltingPoint: 259.85, boilingPoint: 298.85, phaseAtSTP: "gas", color: "#FFFFFF", acidity: "acid", polarity: "polar", solubilityInWater: "soluble", enthalpyOfFormation: 135.1, entropy: 201.8, restricted: true, tags: ["toxic", "weak-acid", "restricted-display-only"] },
    geometryHints: { C1: { shape: "linear", bondAngle: 180 } }
  },
  {
    id: "phosgene",
    name: "Phosgene",
    formula: "COCl\u2082",
    molecularMass: 98.92,
    atoms: [
      { id: "C1", element: "C", x: 0, y: 0, z: 0, formalCharge: 0, lonePairs: 0 },
      { id: "O1", element: "O", x: 1.21, y: 0, z: 0, formalCharge: 0, lonePairs: 2 },
      { id: "Cl1", element: "Cl", x: -0.6, y: 1.04, z: 0, formalCharge: 0, lonePairs: 3 },
      { id: "Cl2", element: "Cl", x: -0.6, y: -1.04, z: 0, formalCharge: 0, lonePairs: 3 }
    ],
    bonds: [
      { from: "C1", to: "O1", type: "double" },
      { from: "C1", to: "Cl1", type: "single" },
      { from: "C1", to: "Cl2", type: "single" }
    ],
    properties: { meltingPoint: 155.15, boilingPoint: 280.65, phaseAtSTP: "gas", color: "#FFFFFF", acidity: "neutral", polarity: "polar", solubilityInWater: "slightly", enthalpyOfFormation: -220.1, entropy: 283.5, restricted: true, tags: ["toxic", "war-gas", "restricted-display-only"] },
    geometryHints: { C1: { shape: "trigonal-planar", bondAngle: 120 } }
  }
];
var COMPOUND_MAP = new Map(COMPOUNDS.map((c) => [c.id, c]));

// src/engine/Thermodynamics.ts
var R = 8.314;
var Thermodynamics = class {
  static gibbsFreeEnergy(enthalpyChange, entropyChange, temperature) {
    return enthalpyChange - temperature * entropyChange / 1e3;
  }
  static arrheniusRate(preExponential, activationEnergy, temperature) {
    const eaJ = activationEnergy * 1e3;
    return preExponential * Math.exp(-eaJ / (R * temperature));
  }
  static equilibriumConstant(deltaG, temperature) {
    const deltaGJ = deltaG * 1e3;
    return Math.exp(-deltaGJ / (R * temperature));
  }
  static determinePhase(compound, temperature, pressure) {
    const { meltingPoint, boilingPoint } = compound.properties;
    const dhVap = 85 * boilingPoint;
    const tbCorrected = boilingPoint * (1 + R * boilingPoint / dhVap * Math.log(pressure));
    if (temperature < meltingPoint) return "solid";
    if (temperature < tbCorrected) return "liquid";
    if (temperature > 8e3) return "plasma";
    return "gas";
  }
  static reactionExtent(rateConstant, time, equilibriumConstant) {
    const kineticExtent = 1 - Math.exp(-rateConstant * time);
    if (equilibriumConstant === void 0) {
      return Math.min(kineticExtent, 1);
    }
    const eqExtent = equilibriumConstant / (1 + equilibriumConstant);
    return Math.min(kineticExtent, eqExtent);
  }
  static reactionEntropy(productIds, reactantIds) {
    let sProducts = 0;
    let sReactants = 0;
    for (const p of productIds) {
      const c = COMPOUND_MAP.get(p.compoundId);
      if (c) sProducts += p.stoichiometry * c.properties.entropy;
    }
    for (const r of reactantIds) {
      const c = COMPOUND_MAP.get(r.compoundId);
      if (c) sReactants += r.stoichiometry * c.properties.entropy;
    }
    return sProducts - sReactants;
  }
};

// src/engine/SafetyGuard.ts
var SafetyGuard = class {
  static validateReaction(reactants, products) {
    const flags = [];
    for (const r of reactants) {
      const compound = COMPOUND_MAP.get(r.compoundId);
      if (!compound) continue;
      if (compound.properties.restricted) {
        flags.push(`RESTRICTED: ${compound.name} is display-only and cannot be used in reactions.`);
      }
    }
    for (const p of products) {
      const compound = COMPOUND_MAP.get(p.compoundId);
      if (!compound) continue;
      if (compound.properties.restricted) {
        flags.push(`BLOCKED: Reaction would produce ${compound.name}, which is restricted.`);
        return { allowed: false, flags };
      }
    }
    if (flags.length > 0) return { allowed: false, flags };
    return { allowed: true, flags };
  }
  static auditLog(action, details) {
    const entry = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      action,
      details,
      sessionId: this.getSessionId()
    };
    const queue = JSON.parse(localStorage.getItem("aa-audit-queue") || "[]");
    queue.push(entry);
    localStorage.setItem("aa-audit-queue", JSON.stringify(queue.slice(-100)));
    if (define_import_meta_env_default.DEV) {
      console.log("[AUDIT]", entry);
    }
  }
  static getSessionId() {
    let id = sessionStorage.getItem("aa-session-id");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("aa-session-id", id);
    }
    return id;
  }
};

// src/engine/ReactionEngine.ts
var ReactionEngine = class {
  reactorConfig;
  conditions;
  reactants;
  logs = [];
  visualEffects = [];
  phaseChanges = [];
  learningUnlocks = [];
  constructor(conditions) {
    this.conditions = conditions;
    this.reactorConfig = REACTOR_CONFIGS.find((r) => r.type === conditions.reactorType) || REACTOR_CONFIGS[0];
    this.reactants = /* @__PURE__ */ new Map();
  }
  log(message) {
    this.logs.push(message);
  }
  addSubstance(compoundId, moles) {
    const current = this.reactants.get(compoundId) || 0;
    this.reactants.set(compoundId, current + moles);
  }
  run() {
    this.logs = [];
    this.visualEffects = [];
    this.phaseChanges = [];
    this.learningUnlocks = [];
    if (this.conditions.temperature > this.reactorConfig.maxTemperature) {
      return this.fail(`Reactor maximum temperature (${this.reactorConfig.maxTemperature} K) exceeded.`);
    }
    if (this.conditions.pressure > this.reactorConfig.maxPressure) {
      return this.fail(`Reactor maximum pressure (${this.reactorConfig.maxPressure} atm) exceeded.`);
    }
    this.log(`Reactor: ${this.reactorConfig.name}`);
    this.log(`Conditions: ${this.conditions.temperature} K, ${this.conditions.pressure} atm`);
    this.log(`Contents: ${this.describeContents()}`);
    const matches = this.findMatchingRules();
    if (matches.length === 0) {
      this.checkPhaseChanges();
      return {
        success: true,
        message: "No reaction occurred under these conditions. Substances remain mixed.",
        reactants: this.toSubstanceArray(),
        products: [],
        energyChange: 0,
        energyPerMole: 0,
        isExothermic: false,
        phaseChanges: this.phaseChanges,
        visualEffects: this.visualEffects,
        logs: this.logs,
        safetyFlags: [],
        learningUnlocks: []
      };
    }
    const result = this.executeReaction(matches[0]);
    SafetyGuard.auditLog("reaction_attempt", {
      reactants: Array.from(this.reactants.entries()),
      conditions: this.conditions,
      result: result.success
    });
    return result;
  }
  findMatchingRules() {
    const matches = [];
    for (const rule of REACTION_RULES) {
      const { reactantPattern } = rule;
      let hasAll = true;
      let limitingMoles = Infinity;
      for (let i = 0; i < reactantPattern.compoundIds.length; i++) {
        const id = reactantPattern.compoundIds[i];
        const needed = reactantPattern.stoichiometry[i];
        const available = this.reactants.get(id) || 0;
        if (available < needed * 1e-3) {
          hasAll = false;
          break;
        }
        limitingMoles = Math.min(limitingMoles, available / needed);
      }
      if (!hasAll) continue;
      if (reactantPattern.minTemp && this.conditions.temperature < reactantPattern.minTemp) continue;
      if (reactantPattern.maxTemp && this.conditions.temperature > reactantPattern.maxTemp) continue;
      if (reactantPattern.requiresCatalyst) {
        const hasCatalyst = this.conditions.catalysts.includes(reactantPattern.requiresCatalyst) || Array.from(this.reactants.keys()).includes(reactantPattern.requiresCatalyst);
        if (!hasCatalyst) limitingMoles *= 0.01;
      }
      const entropyChange = Thermodynamics.reactionEntropy(
        rule.products,
        rule.reactantPattern.compoundIds.map((id, i) => ({ compoundId: id, stoichiometry: rule.reactantPattern.stoichiometry[i] }))
      );
      const deltaG = Thermodynamics.gibbsFreeEnergy(rule.enthalpyChange, entropyChange, this.conditions.temperature);
      if (deltaG > 50) continue;
      const rate = Thermodynamics.arrheniusRate(rule.preExponential, rule.activationEnergy, this.conditions.temperature);
      const extent = Thermodynamics.reactionExtent(rate, this.conditions.time);
      const eqConstant = Thermodynamics.equilibriumConstant(deltaG, this.conditions.temperature);
      const eqExtent = eqConstant / (1 + eqConstant);
      const actualExtent = Math.min(extent, eqExtent);
      const score = actualExtent * limitingMoles * this.reactorConfig.rateMultiplier * (1 + this.reactorConfig.equilibriumShift * Math.sign(deltaG));
      if (actualExtent > 0.05) matches.push({ rule, score });
    }
    return matches.sort((a, b) => b.score - a.score);
  }
  executeReaction(match) {
    const { rule, score } = match;
    const extent = Math.min(score, 1);
    this.log(`Reaction identified: ${rule.name}`);
    this.log(`Description: ${rule.description}`);
    const consumed = /* @__PURE__ */ new Map();
    const produced = /* @__PURE__ */ new Map();
    for (let i = 0; i < rule.reactantPattern.compoundIds.length; i++) {
      const id = rule.reactantPattern.compoundIds[i];
      const stoich = rule.reactantPattern.stoichiometry[i];
      const available = this.reactants.get(id) || 0;
      const amount = Math.min(available, stoich * extent);
      consumed.set(id, amount);
      this.reactants.set(id, available - amount);
    }
    for (const p of rule.products) {
      const current = this.reactants.get(p.compoundId) || 0;
      const amount = p.stoichiometry * extent;
      produced.set(p.compoundId, amount);
      this.reactants.set(p.compoundId, current + amount);
    }
    const totalMolesReacted = Array.from(consumed.values()).reduce((a, b) => a + b, 0);
    const energyChange = rule.enthalpyChange * totalMolesReacted;
    const isExothermic = energyChange < 0;
    this.log(`Extent of reaction: ${(extent * 100).toFixed(1)}%`);
    this.log(`Energy change: ${energyChange.toFixed(2)} kJ (${isExothermic ? "exothermic" : "endothermic"})`);
    if (isExothermic) {
      this.log("Heat released to surroundings.");
      this.visualEffects.push(...rule.visualEffects);
      if (Math.abs(energyChange) > 100) {
        this.visualEffects.push({ type: "glow", color: "#FF4500", intensity: "high", duration: 5e3 });
      }
    } else {
      this.log("Heat absorbed from surroundings.");
      if (Math.abs(energyChange) > 50) {
        this.visualEffects.push({ type: "crystals", intensity: "medium", duration: 4e3 });
      }
    }
    this.checkPhaseChanges();
    const safety = SafetyGuard.validateReaction(
      Array.from(consumed.entries()).map(([id, moles]) => ({ compoundId: id, moles })),
      Array.from(produced.entries()).map(([id, moles]) => ({ compoundId: id, moles }))
    );
    if (!safety.allowed) return this.fail(`Safety block: ${safety.flags.join("; ")}`);
    if (rule.learningNote) this.learningUnlocks.push(rule.learningNote);
    if (extent > 0.9) {
      this.learningUnlocks.push(`Near-complete conversion achieved. Le Chatelier's principle: consider how T/P changes might improve yield further.`);
    }
    return {
      success: true,
      message: `Reaction completed with ${(extent * 100).toFixed(1)}% conversion.`,
      reactants: Array.from(consumed.entries()).map(([compoundId, moles]) => ({ compoundId, moles })),
      products: Array.from(produced.entries()).map(([compoundId, moles]) => ({ compoundId, moles })),
      energyChange,
      energyPerMole: totalMolesReacted > 0 ? energyChange / totalMolesReacted : 0,
      isExothermic,
      phaseChanges: this.phaseChanges,
      visualEffects: this.visualEffects,
      logs: this.logs,
      safetyFlags: safety.flags,
      learningUnlocks: this.learningUnlocks
    };
  }
  checkPhaseChanges() {
    for (const [compoundId, moles] of this.reactants.entries()) {
      if (moles < 1e-3) continue;
      const compound = COMPOUND_MAP.get(compoundId);
      if (!compound) continue;
      const newPhase = Thermodynamics.determinePhase(compound, this.conditions.temperature, this.conditions.pressure);
      const oldPhase = compound.properties.phaseAtSTP;
      if (newPhase !== oldPhase) {
        this.phaseChanges.push({ compoundId, from: oldPhase, to: newPhase, temperature: this.conditions.temperature });
        this.log(`Phase transition: ${compound.name} ${oldPhase} \u2192 ${newPhase}`);
        if (newPhase === "gas") this.visualEffects.push({ type: "gas-evolution", intensity: "medium", duration: 3e3 });
        else if (newPhase === "solid" && oldPhase === "liquid") this.visualEffects.push({ type: "crystals", intensity: "medium", duration: 5e3 });
      }
    }
  }
  fail(message) {
    this.log(`FAILED: ${message}`);
    return {
      success: false,
      message,
      reactants: this.toSubstanceArray(),
      products: [],
      energyChange: 0,
      energyPerMole: 0,
      isExothermic: false,
      phaseChanges: [],
      visualEffects: [{ type: "smoke", color: "#FF0000", intensity: "low", duration: 2e3 }],
      logs: this.logs,
      safetyFlags: [message],
      learningUnlocks: []
    };
  }
  describeContents() {
    return Array.from(this.reactants.entries()).filter(([, moles]) => moles > 1e-3).map(([id, moles]) => {
      const c = COMPOUND_MAP.get(id);
      return `${c?.name || id} (${moles.toFixed(3)} mol)`;
    }).join(", ");
  }
  toSubstanceArray() {
    return Array.from(this.reactants.entries()).filter(([, moles]) => moles > 1e-3).map(([compoundId, moles]) => ({ compoundId, moles }));
  }
};

// smoke/smoke.ts
var MemStorage = class {
  m = /* @__PURE__ */ new Map();
  getItem(k) {
    return this.m.has(k) ? this.m.get(k) : null;
  }
  setItem(k, v) {
    this.m.set(k, String(v));
  }
  removeItem(k) {
    this.m.delete(k);
  }
};
globalThis.localStorage = new MemStorage();
globalThis.sessionStorage = new MemStorage();
function show(label, res) {
  console.log(`===== ${label} =====`);
  console.log(JSON.stringify(res, null, 2));
}
{
  const conditions = { temperature: 298, pressure: 1, reactorType: "batch", catalysts: [], time: 60 };
  const engine = new ReactionEngine(conditions);
  engine.addSubstance("hydrogen-chloride", 0.5);
  engine.addSubstance("sodium-hydroxide", 0.5);
  show("(a) HCl + NaOH @ 298K batch", engine.run());
}
{
  const conditions = { temperature: 298, pressure: 1, reactorType: "batch", catalysts: [], time: 60 };
  const engine = new ReactionEngine(conditions);
  engine.addSubstance("methane", 0.5);
  show("(b) methane alone @ 298K batch", engine.run());
}
{
  const conditions = { temperature: 1e3, pressure: 1, reactorType: "batch", catalysts: [], time: 60 };
  const engine = new ReactionEngine(conditions);
  engine.addSubstance("hydrogen-chloride", 0.5);
  engine.addSubstance("sodium-hydroxide", 0.5);
  show("(c) HCl + NaOH @ 1000K batch (over limit)", engine.run());
}
