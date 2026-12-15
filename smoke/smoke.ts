// Harness shim ONLY (the app itself targets browsers): SafetyGuard's audit
// log uses localStorage/sessionStorage, which Node lacks. In-memory stand-ins
// let the unmodified engine run here. No source files were changed for this.
class MemStorage {
  private m = new Map<string, string>();
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
}
(globalThis as any).localStorage = new MemStorage();
(globalThis as any).sessionStorage = new MemStorage();

import { ReactionEngine } from "../src/engine/ReactionEngine";
import type { ReactionConditions, ReactionResult } from "../src/types";

function show(label: string, res: ReactionResult) {
  console.log(`===== ${label} =====`);
  console.log(JSON.stringify(res, null, 2));
}

// (a) Rule that should fire: Strong Acid-Strong Base Neutralization
//     HCl + NaOH -> H2O + NaCl, batch reactor, 298 K, 1 atm, 60 s
{
  const conditions: ReactionConditions = { temperature: 298, pressure: 1.0, reactorType: "batch", catalysts: [], time: 60 };
  const engine = new ReactionEngine(conditions);
  engine.addSubstance("hydrogen-chloride", 0.5);
  engine.addSubstance("sodium-hydroxide", 0.5);
  show("(a) HCl + NaOH @ 298K batch", engine.run());
}

// (b) No matching rule: methane alone (combustion rule needs oxygen too)
{
  const conditions: ReactionConditions = { temperature: 298, pressure: 1.0, reactorType: "batch", catalysts: [], time: 60 };
  const engine = new ReactionEngine(conditions);
  engine.addSubstance("methane", 0.5);
  show("(b) methane alone @ 298K batch", engine.run());
}

// (c) Over-limit: batch reactor maxTemperature is 800 K; run at 1000 K
{
  const conditions: ReactionConditions = { temperature: 1000, pressure: 1.0, reactorType: "batch", catalysts: [], time: 60 };
  const engine = new ReactionEngine(conditions);
  engine.addSubstance("hydrogen-chloride", 0.5);
  engine.addSubstance("sodium-hydroxide", 0.5);
  show("(c) HCl + NaOH @ 1000K batch (over limit)", engine.run());
}
