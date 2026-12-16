# Chapter 3 — Gudang Raya

> Beat sheet (v0.2). Full dialogue after Sayyid approves the beats.
> Depok: [COMPANY_2], an ERP for procurement and the warehouse.
> Aksara: level 3, **Labirin Gudang** (endless warehouse dungeon). Boss: **Stok Golem**.

## Depok — the warehouse job
- **Procurement desk.** PROCUREMENT: The system says 300 boxes. The shelf says 12. Which one lies?
- **Loading dock.** [MENTOR_2] teaches the rule of the chapter:
  MENTOR_2: The system is never the truth. The shelf is the truth.
  > "Yes, senior." / "Isn't the system our job?"
- **Stock opname night.** Everyone counts boxes until 2 a.m. Choice:
  > "Help count boxes." / "Fix one more ticket."
  (Help count) [+Semangat, FORKLIFT_PAK becomes a friend: later a squad assist.]
- [Shelf C-07 flickers. A barcode crawls off a box.] EDITH: The warehouse is loading. Not this one.

## Aksara — Labirin Gudang
- A dungeon of shelves that rearrange when you look away. Floors are linked by conveyor belts.
- **Enemies:** Phantom Boxes (look like loot, bite), Barcode Bats (scramble your map).
- **Crate puzzles:** push crates to open paths (Sokoban-lite rooms, ~20 s each).
- **New skill: Trace.** Hold C on a floor: a line shows the true path to the exit, ignoring
  what the map claims. Learned from the Quartermaster (mirror of [MENTOR_2]).
- **New base upgrade:** Ojol stop now does fast travel between Depok bases.
  OJOL: Gudang? Ah, I know a shortcut. Of course I do.
- **Boss: STOK GOLEM.** A giant made of crates. Its health bar says 300. It isn't.
  **Gimmick:** the health bar lies. Hitting it lowers the fake number; Trace shows the 12 real crates
  that hold it together. Break those, ignore the rest.
  SAYYID: The bar is the system. The crates are the shelf.
- **Reward:** Level 4. Gear: **Kacamata Gudang** (Trace through walls).

## Depok — after
- **Last day.** PROCUREMENT: No more phantom boxes. Nobody yells at me now. Well. Less.
  MENTOR_2: You're not a shelf. Go find what's true for you.
- **Home.** MOTHER: You smell like cardboard. Makan dulu. Heal + save.
- **Hook.** The exit door at work opens on a giant pixel "?". An offer from [COMPANY_3]:
  engineering intern, testing, proving code is correct. Laptop: LEVEL 4 UNLOCKED. CONDITION: PROOF.

## Build notes
- Aksara map: 3 dungeon floors, crate rooms, 2 enemy types, 1 boss with a fake health bar.
- Flags: `ojol_travel`, `forklift_friend`, `aksara_3_clear`.
