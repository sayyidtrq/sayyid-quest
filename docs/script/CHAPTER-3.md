# Chapter 3 — Warehouse of Everything

> [COMPANY_2]: ERP for procurement and warehouse. New mechanic: *Trace* + pushing crates.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "Gudang Raya" (one map, 4 zones)
```
+-------------------------------------------+
|  PROCUREMENT DESK        [PROCUREMENT]     |
|   (printer that only prints page 2)        |
|                                           |
|  WAREHOUSE MAZE  aisles A | B | C | D      |
|   [WAREHOUSE_LEAD]   crates (pushable)     |
|          shelf C-07 (*)  empty             |
|                                           |
|  LOADING DOCK  [FORKLIFT_PAK] [MENTOR_2]   |
|      (truck, scanner gun on a hook)        |
|                                           |
|  BREAK ROOM (rest stop: kopi sachet, TV)   |
|  EXIT DOOR (locked until ending)           |
+-------------------------------------------+
```
- Start: Procurement desk, first week at [COMPANY_2].
- Crates in aisle B block the way to C. Push them (Sokoban-lite, 3 moves).
- Bug location: shelf C-07, screen says 40 boxes, shelf is empty (Bug: **Phantom Stock**).

## Scene 1 — Procurement desk
[PROCUREMENT surrounded by paper. Phone ringing, ignored.]
PROCUREMENT: You're the new dev? Thank God. Look at this.
PROCUREMENT: System says we have 40 boxes of masking tape.
PROCUREMENT: Warehouse says zero. Someone is lying.
SAYYID: Maybe nobody is lying. Maybe the data is.
PROCUREMENT: Data doesn't get yelled at by the boss. I do.
EDITH: Fair. Let's go find 40 boxes of tape.
EDITH: Most exciting treasure hunt of your career so far.
[Quest added: "The Missing Forty".]

## Scene 2 — Loading dock
[FORKLIFT_PAK reversing very slowly. Beep. Beep. Beep.]
FORKLIFT_PAK: Mas IT! You're the one who fixes the screen?
FORKLIFT_PAK: The screen says unload. Then it says load.
FORKLIFT_PAK: I just drive in circles. Like a screensaver.
MENTOR_2: Ignore him, he loves it. I'm your senior here.
MENTOR_2: Rule one: the system is never the truth.
MENTOR_2: The shelf is the truth. Go look at the shelf.
> "Yes, senior." / "Isn't the system our job?"
  (Yes, senior.) MENTOR_2: Good. You'll last longer than the last guy.
  (Isn't the system our job?) MENTOR_2: Exactly. So it has to match the shelf.
EDITH: He talks like a fortune cookie. A useful one.
[Item: Scanner Gun.]

## Scene 3 — Warehouse maze (crate push)
[Aisle B. Three crates block the path to aisle C.]
WAREHOUSE_LEAD: Careful, those crates are heavy. And labeled wrong.
WAREHOUSE_LEAD: That one says "tissue". It's motor oil.
SAYYID: Who labels motor oil as tissue?
WAREHOUSE_LEAD: Someone in a hurry. Everybody here is in a hurry.

### Crate push (not a Bug, ~20 s)
- 3 crates, 3 pushes to open a path. Crates only move forward, never pull.
- Stuck? Press B to reset the aisle. Edith hint after 2 resets.
EDITH (hint): Push the left one first. Trust me. I did the math.

## Scene 4 — Bug catch (shelf C-07)
[Shelf C-07 is empty. A wall screen next to it says "STOCK: 40".]
EDITH: The screen insists. The shelf disagrees. Classic.
[Scan the shelf. The screen glitches. A Bug crawls out: a
 see-through critter carrying an invisible box. "PHANTOM STOCK".]
EDITH: A ghost that only exists in the database. Spooky.

### Micro-puzzle: "Follow the Tape" (Trace type, ~25 s)
- A pipe diagram on the top screen: PURCHASE ORDER -> TRUCK -> DOCK SCAN
  -> PUT-AWAY -> SHELF, and in parallel PURCHASE ORDER -> SYSTEM STOCK.
- The player traces the data line node by node. One node is dark:
  DOCK SCAN never fired. The system counted the boxes when the order was made,
  not when the truck arrived.
- Tap the dark node to reconnect it. Wrong node: it sparks, Edith hint.
EDITH (hint): The boxes were ordered. Did anyone see them arrive?
EDITH (hint): Follow the line until the light goes out.

[Solved. Screen updates: "STOCK: 0. INCOMING: 40 (truck 3)."]
EDITH: Caught. Skill learned: **Trust the Shelf**.
SAYYID: Never count what you haven't seen. Code or otherwise.
EDITH: Put that on a mug. Sell it to the procurement team.
[Spark +1. Bug Log: Phantom Stock.]
FORKLIFT_PAK: The screen says unload! And only unload!
FORKLIFT_PAK: Mas, I'm driving straight now. Like a real man.

## Scene 5 — Break room (rest stop, night of stock opname)
[Midnight. Everyone counting boxes by hand for the yearly stock count.
 Kopi sachet on the table. TV plays a football replay.]
MENTOR_2: Stock opname. Once a year, we count everything.
MENTOR_2: Every box. By hand. That's how you find the truth.
SAYYID: We could automate this.
MENTOR_2: You already did half of it. Look how fast we're going.
> "Help count boxes." / "Fix one more ticket."
  (Help count boxes.) FORKLIFT_PAK: Mas IT counts! Somebody film this!
  (Help count boxes.) [Spark +1. Memory card: "Stock Opname at Midnight".]
  (Fix one more ticket.) EDITH: It's midnight. The ticket can wait.
  (Fix one more ticket.) [Spark -1. Memory card still drops, greyer.]
EDITH: Hey. You've gotten very fast at this.
SAYYID: Thanks?
EDITH: Faster than you're getting curious. Just noting it.
SAYYID: Edith, that's a weird thing to note at midnight.
EDITH: Midnight is when I note things. That's my whole brand.

## Scene 6 — Last day (exit door) + ending hook
[Months later. Desk boxed up. PROCUREMENT hands over a card.]
PROCUREMENT: No more phantom tape. Nobody yells at me now.
PROCUREMENT: Well. Less. Thank you, Sayyid.
MENTOR_2: Remember. The system is never the truth.
SAYYID: The shelf is the truth.
MENTOR_2: And you're not a shelf. Go find what's true for you.
[EXIT DOOR unlocks. Behind it: no hallway, only a giant pixel "?".]
SAYYID: Edith. Why is the door a question mark?
EDITH: Your next offer is from [COMPANY_3]. Engineering intern.
EDITH: Testing. Specs. Proving code is correct. Your nerd era.
SAYYID: That's not a question. That's a job.
EDITH: The job isn't the question. The door is. Walk through.
> "Walk through." / "Look back once."
  (Walk through.) EDITH: No hesitation. Concerning. Impressive.
  (Look back once.) FORKLIFT_PAK: [honks twice] Hati-hati, Mas IT!
[Fade to title card: CHAPTER 4 — PROVE IT.]

## MVP checklist (for Engineer)
- 1 map, 4 zones (Procurement, Warehouse Maze, Loading Dock, Break Room) + Exit Door.
- NPCs: PROCUREMENT, FORKLIFT_PAK, MENTOR_2, WAREHOUSE_LEAD.
- Crate push: 3 pushable crates, reset with B, no pulling.
- 1 quest, 1 Bug (Phantom Stock), 1 Trace micro-puzzle, 3 choices.
- 1 Memory card ("Stock Opname at Midnight", greyer variant if Spark -1).
- Spark: +1 bug, +/-1 stock opname.
- Flags: `crates_solved`, `bug_phantom_stock_caught`, `counted_boxes`,
  `exit_door_open`, `looked_back`.
