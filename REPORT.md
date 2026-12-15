# AA Chemical Reactor — Completion Report

**Date:** 2026-12-15
**Source:** GitHub repo `jasethepeople/aa-chemical-reactor`, head **e8cb3bb8d327a70f5c5896008da1e1961249ef89**, fetched read-only via the GitHub connector (`get_file_contents`). No clone was made; the repo-inspect copy was not touched.
**Working tree:** `~/workspace/aa-chemical-reactor-build/`
**Verdict: the app builds clean, the engine passes all three smoke tests, and the production build serves correctly. Not deployed, nothing pushed.**

---

## 1. Files fetched (16, byte-identical text, saved under `src/`)

| File | Bytes | Repo blob SHA (prefix) |
|---|---|---|
| components/MoleculeViewer/BallStick3D.tsx | 6,891 | 8a7e741a |
| components/MoleculeViewer/FormulaView.tsx | 1,654 | cf4ff7c9 |
| components/MoleculeViewer/LewisView.tsx | 4,720 | 9dd85d1e |
| components/MoleculeViewer/MoleculeViewer.tsx | 3,175 | 7f518782 |
| components/ReactorLab/ReactorLab.css | 6,939 | 8dbc3a80 |
| components/ReactorLab/ReactorLab.tsx | 9,746 | a877f73d |
| data/compounds.ts | 39,947 | be9abd41 |
| data/elements.ts | 8,688 | caa37c76 |
| data/reactions.ts | 9,343 | 893f8c96 |
| engine/ReactionEngine.ts | 9,811 | 94cb4fcb |
| engine/SafetyGuard.ts | 1,683 | 006f7477 |
| engine/Thermodynamics.ts | 2,170 | 4101f2c3 |
| hooks/useAuth.ts → renamed (see §3) | 1,817 | 2d786c98 |
| hooks/useLicense.ts | 1,168 | bd920fad |
| lib/api.ts | 1,240 | 476b6db7 |
| types/index.ts | 4,102 | c6357937 |

## 2. Shell files created (all new, none existed in the repo)

- `package.json` — react/react-dom ^19.1, three ^0.180; dev: vite ^6.3.5, @vitejs/plugin-react, typescript ^5.8.3, @types/react, @types/react-dom, @types/three. Scripts: dev / build (`tsc && vite build`) / typecheck / preview.
- `vite.config.ts` — React plugin only.
- `tsconfig.json` — strict, bundler module resolution, `vite/client` types.
- `index.html` — title "AA Chemical Reactor — Virtual Chemistry Lab", `<div id="root">`, loads `/src/main.tsx`.
- `src/main.tsx` — standard React 19 root render.
- `src/App.tsx` — renders a small header plus the fetched `ReactorLab` component as the whole app.
- `smoke/smoke.ts` (+ bundled `smoke/smoke.mjs`) — the engine verification harness described in §5.

`npm install`: 77 packages, clean, no registry problems.

## 3. Source changes to fetched files (4, all minimal, no chemistry touched)

1. **`src/hooks/useAuth.ts` → renamed to `src/hooks/useAuth.tsx`** (content unchanged). The file contains JSX (`<AuthContext.Provider>`) in a `.ts` file, which TypeScript cannot parse (8 syntax errors). A file with JSX must be `.tsx`; every import path is extensionless, so nothing else changes.
2. **`src/engine/ReactionEngine.ts` — added the missing `log` method** (4 lines):
   ```ts
   private log(message: string): void {
     this.logs.push(message);
   }
   ```
   The class called `this.log(...)` in 11 places (including inside `fail()`) but never defined it — 11 compile errors, and the engine could not have run anywhere as fetched. Every result object returns `logs: this.logs`, so a push-to-`this.logs` helper is unambiguously what the call sites assume. No logic altered.
3. **`src/engine/Thermodynamics.ts` line 34 — destructure from `compound.properties`:**
   `const { meltingPoint, boilingPoint } = compound;` → `= compound.properties;`
   The `Compound` type has no top-level `meltingPoint`/`boilingPoint`; they live under `properties` (and the rest of the codebase — `compound.properties.phaseAtSTP`, `c.properties.entropy` — uses that path). As fetched, `determinePhase` would have read `undefined` and misclassified every phase. No data changed; the reference now points at the data that exists.
4. **`src/hooks/useLicense.ts` — type-only fix in `checkFeature`** (zero runtime change). The `features` object mixes numbers (`maxCompounds`, `maxReactors`) and booleans, so the declared `boolean` return was `number | boolean` — a compile error. The parameter is now restricted, via a mapped type, to the boolean-valued feature keys. Dormant code (see §4), fixed so the tree typechecks honestly rather than with a cast.

**No reaction rules, compounds, elements, engine logic, or any chemistry content were added, removed, or altered.**

## 4. Wiring and stubs — none needed, and why

- `ReactorLab.tsx` imports only the engine, the data tables, `MoleculeViewer`, and its CSS. **Nothing in the lab imports `useAuth`, `useLicense`, or `lib/api`** (verified by grep across the tree). The lab was already fully client-side and ungated.
- Therefore App.tsx renders `ReactorLab` directly. **No fake login, no fake paywall, no stubbed gate was introduced** — there was no gate wired in to stub.
- The dormant pieces remain in the tree, untouched in behavior: `useAuth`/`AuthProvider` expect a backend at `/api/auth/*`, `lib/api.ts` expects `/api/recipes`, `/api/license`, `/api/audit` (base URL `VITE_API_URL`, default same-origin). **No such backend exists in the repo.** If they are ever wired in, those calls will fail; today they are never called. `useLicense` on its own defaults to a local "free" tier from localStorage and works standalone.
- `SafetyGuard` maintains a local audit queue in `localStorage` (last 100 entries) — client-side only, nothing is transmitted by the lab as built.

## 5. Engine verification (Node, unmodified engine, esbuild bundle)

Harness note: `SafetyGuard.auditLog` uses the browser globals `localStorage`/`sessionStorage`, which Node lacks, so the harness (`smoke/smoke.ts`) supplies in-memory stand-ins and defines `import.meta.env` for the bundle. **Harness-only; no source file was changed for the test.** First un-shimmed run failed with `ReferenceError: sessionStorage is not defined` — evidence the engine assumes a browser, which is its target.

### (a) A rule that fires — HCl + NaOH, batch, 298 K, 1 atm, 60 s (rule `neutralization-strong`)

```json
{
  "success": true,
  "message": "Reaction completed with 50.0% conversion.",
  "reactants": [
    { "compoundId": "hydrogen-chloride", "moles": 0.49990775883159644 },
    { "compoundId": "sodium-hydroxide", "moles": 0.49990775883159644 }
  ],
  "products": [
    { "compoundId": "water", "moles": 0.49990775883159644 },
    { "compoundId": "sodium-chloride", "moles": 0.49990775883159644 }
  ],
  "energyChange": -57.28942916210095,
  "energyPerMole": -57.3,
  "isExothermic": true,
  "phaseChanges": [],
  "visualEffects": [
    { "type": "color-change", "color": "#FFFFFF", "intensity": "low", "duration": 2000 },
    { "type": "bubbles", "intensity": "low", "duration": 3000 }
  ],
  "logs": [
    "Reactor: Batch Reactor",
    "Conditions: 298 K, 1 atm",
    "Contents: Hydrogen Chloride (0.500 mol), Sodium Hydroxide (0.500 mol)",
    "Reaction identified: Strong Acid-Strong Base Neutralization",
    "Description: H⁺ from acid reacts with OH⁻ from base to form water and a salt.",
    "Extent of reaction: 50.0%",
    "Energy change: -57.29 kJ (exothermic)",
    "Heat released to surroundings."
  ],
  "safetyFlags": [],
  "learningUnlocks": [
    "Neutralization reactions are exothermic. The heat released is called the enthalpy of neutralization."
  ]
}
```

### (b) No matching rule — methane alone, batch, 298 K (combustion rule also requires oxygen)

```json
{
  "success": true,
  "message": "No reaction occurred under these conditions. Substances remain mixed.",
  "reactants": [
    { "compoundId": "methane", "moles": 0.5 }
  ],
  "products": [],
  "energyChange": 0,
  "energyPerMole": 0,
  "isExothermic": false,
  "phaseChanges": [],
  "visualEffects": [],
  "logs": [
    "Reactor: Batch Reactor",
    "Conditions: 298 K, 1 atm",
    "Contents: Methane (0.500 mol)"
  ],
  "safetyFlags": [],
  "learningUnlocks": []
}
```

### (c) Over-limit — HCl + NaOH at 1000 K in the batch reactor (max 800 K)

```json
{
  "success": false,
  "message": "Reactor maximum temperature (800 K) exceeded.",
  "reactants": [
    { "compoundId": "hydrogen-chloride", "moles": 0.5 },
    { "compoundId": "sodium-hydroxide", "moles": 0.5 }
  ],
  "products": [],
  "energyChange": 0,
  "energyPerMole": 0,
  "isExothermic": false,
  "phaseChanges": [],
  "visualEffects": [
    { "type": "smoke", "color": "#FF0000", "intensity": "low", "duration": 2000 }
  ],
  "logs": [
    "FAILED: Reactor maximum temperature (800 K) exceeded."
  ],
  "safetyFlags": [
    "Reactor maximum temperature (800 K) exceeded."
  ],
  "learningUnlocks": []
}
```

All three match the expected behavior exactly: the rule fires with correct products (water + sodium chloride) and the textbook enthalpy of neutralization (−57.3 kJ/mol); the unmatched mixture returns the engine's no-reaction result; the over-limit run fails with the engine's own limit message.

## 6. Production build + serving check

- `npm run build` (tsc + vite build): **clean**. Output: `dist/index.html` 0.43 kB, CSS 5.45 kB, JS 772.98 kB (gzip 207 kB). Vite prints its standard ">500 kB chunk" advisory — that is three.js in one bundle; cosmetic, fixable later with code-splitting, not a defect.
- `vite preview` on port 4173: `GET /` → **HTTP 200**, page title `AA Chemical Reactor — Virtual Chemistry Lab`, `<div id="root">` present, the JS asset also returned **200**. Server stopped afterward.

## 7. Observations — broken, unfinished, or surprising in the fetched code

1. **The engine could not have run as fetched.** A missing `log` method (11 call sites) and the `Thermodynamics.determinePhase` property-path bug meant the scaffold was never executed end-to-end by its author. Both are fixed (§3) with the smallest changes that make the existing call sites true.
2. **A numbers quirk in case (a), left exactly as-is:** the log reports "Extent of reaction: 50.0%" / "50.0% conversion", yet ~0.4999 of the 0.5 mol of each reactant was consumed and produced. The reported conversion percentage and the mole amounts come from different quantities inside `executeReaction`/`findMatchingRules` and don't agree. It's the author's math, not a build defect, and per instructions no engine logic was altered — flagging it here for a future chemistry-accuracy pass.
3. **A whole backend-shaped layer exists with no backend:** auth context, license tiers (free/education/pro/ent
...[truncated 1901 chars]