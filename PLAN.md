# Dungeon Courier

A dungeon delivery game where the player acts as a courier delivering packages to NPCs inside dangerous, procedurally generated dungeons.

---

# High Concept

The player enters a dungeon floor carrying packages that must be delivered to various NPCs before time runs out. Monsters roam the halls, forcing the player to fight, sneak, or bribe their way to the destination.

Each floor is randomly generated, making every run different.

---

# Core Gameplay Loop

1. Enter dungeon floor.
2. Receive delivery requests.
3. Explore the dungeon.
4. Avoid or defeat monsters.
5. Deliver packages.
6. Reach the exit.
7. Descend to the next floor.
8. Repeat with increasing difficulty.

---

# Development Phases

## Phase 1: Prototype

Goal: Determine if the core gameplay is fun.

Features:

* Player movement.
* Single dungeon floor.
* One package.
* One NPC.
* Exit staircase.

Ignore:

* Combat.
* Inventory limits.
* Multiple floors.
* Advanced AI.

Flow:

```text
Start
↓
Pick up package
↓
Find NPC
↓
Deliver package
↓
Reach exit
```

---

## Phase 2: Dungeon Generation

Tile types:

* Floor
* Wall
* Door
* Exit
* NPC spawn
* Monster spawn

Generation:

* Rectangular rooms.
* Connected corridors.
* Exit placed far from the player.

Goals:

* Easy navigation.
* Good exploration.
* Replayability.

---

## Phase 3: Delivery System

Deliveries contain:

* Item.
* Receiver.
* Reward.
* Time bonus.

Example:

* Bread → Merchant
* Potion → Wizard
* Letter → Prisoner

Example interface:

```ts
interface Delivery {
    itemId: string;
    receiverId: string;
    reward: number;
    timeBonus: number;
}
```

---

## Phase 4: Inventory System

Features:

* Pick up items.
* Carry multiple packages.
* Limited inventory space.
* Drop items.

Example:

```text
[Bread]
[Potion]
[Letter]
```

Player decisions:

* Carry many deliveries.
* Make multiple trips.
* Prioritize valuable deliveries.

---

## Phase 5: Time System

The timer creates tension.

Options:

* Real-time countdown.
* Turn-based time.
* Action-based time costs.

Example:

```text
Move = 1 minute
Attack = 3 minutes
Talk = 1 minute
```

---

## Phase 6: Monster AI

### Rat

* Wanders randomly.

### Guard

* Patrols corridors.

### Slime

* Slowly chases the player.

Behavior:

1. Patrol.
2. Detect player.
3. Chase.
4. Search.
5. Return to patrol.

---

## Phase 7: Player Solutions

### Combat

* Sword
* Dagger
* Magic

### Stealth

* Hide.
* Sneak.
* Avoid enemies.

### Bribery

* Coins.
* Food.
* Valuable items.

Example:

```text
Goblin:
"Pay 5 gold and pass."
```

---

# Difficulty Progression

| Floor | Changes        |
| ----- | -------------- |
| 1     | One delivery   |
| 2     | More monsters  |
| 3     | Two deliveries |
| 4     | Less time      |
| 5     | Locked doors   |
| 6     | Elite enemies  |

Increase complexity rather than enemy health.

---

# Game Systems

```text
Game
│
├── DungeonManager
├── FloorGenerator
├── DeliveryManager
├── NPCManager
├── EnemyManager
├── InventoryManager
├── TimeManager
└── UIManager
```

Entity hierarchy:

```text
Entity
├── Player
├── NPC
└── Enemy
```

---

# Stretch Features

* Shops.
* Equipment upgrades.
* Reputation system.
* Secret rooms.
* Special deliveries.
* Random events.
* Boss floors.
* Mimic packages.

Example event:

> "The lower floors are flooding."

---

# Art Scope

* 16x16 or 32x32 tiles.
* Four-direction movement.
* Small sprite sheets.
* Minimal animations.

Estimated content:

* 20–30 tiles.
* 10 enemies.
* 20 items.
* 15 NPCs.

---

# Minimum Viable Game

Required:

* Procedural dungeon.
* Player movement.
* Delivery system.
* Timer.
* One enemy type.
* Exit staircase.

Optional:

* Combat.
* Stealth.
* Shops.
* Multiple enemy types.

---

# Recommended Development Order

1. Movement
2. Camera
3. Dungeon generation
4. Player spawning
5. NPC spawning
6. Delivery system
7. Timer
8. Enemy AI
9. Combat and stealth
10. Multiple floors
11. UI polish
12. Audio and visual effects

---

# Success Criteria

The game is successful if:

* Delivering packages feels satisfying.
* Exploration is enjoyable.
* The player makes meaningful decisions.
* Different strategies are viable.
* Each run feels different.
