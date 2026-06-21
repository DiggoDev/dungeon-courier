# Dungeon Courier — Architecture

## Principle

Start with a **minimal but structured codebase**, not a fully abstracted framework and not a flat prototype.

We only introduce structure when it is justified by complexity (duplication, confusion, or file size).

---

## Initial Structure (MVP Phase)

The project starts with a small number of focused modules:

```text
src/
├── main.ts        # PixiJS bootstrap + entry point
├── game.ts        # Core game state + loop coordination
├── world.ts       # Dungeon generation + tile data
├── player.ts      # Movement, input, inventory (initially simple)
├── npc.ts         # NPC interactions + deliveries
└── ui.ts          # Basic HUD (timer, inventory display)
```

---

## Design Rules

### 1. No premature abstraction

Do NOT create systems or managers unless:

* logic is duplicated
* responsibility is unclear
* file becomes hard to reason about

---

### 2. Keep logic close to usage

Early development favors locality:

* Player logic stays in `player.ts`
* World logic stays in `world.ts`

We only split when needed.

---

### 3. Extract when complexity appears

We introduce folders only when required:

```text
systems/   → inventory, AI, combat, time
entities/  → player, npc, enemy classes
world/     → generation, pathfinding, tiles
ui/        → HUD, menus, overlays
core/      → game loop, shared utilities
```

---

## Evolution Strategy

### Phase 1: Vertical Slice

Everything playable in minimal files.

### Phase 2: First Refactor

Split out:

* inventory system
* enemy AI
* dungeon generator

### Phase 3: Stabilization

Move toward full structure only after mechanics are proven fun.

---

## Key Rule

> Structure follows gameplay, not the other way around.
