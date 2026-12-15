# Chapter 1 — Hello, World (MVP)

> Playable MVP: one map, walk, talk, one quest, one Bug catch, ending hook.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "Depok Pagi" (one map, 4 zones)
```
+-------------------------------------------+
|  FASILKOM BUILDING        [noticeboard]   |
|      (door locked)           (*)           |
|                                           |
|  CAMPUS QUAD  ---- path ----  CANTEEN     |
|      [LECTURER]              [WARUNG_IBU] |
|                                           |
|  STREET GATE  (yellow bikun bus stop)      |
|      [OJOL]          [CLASSMATE]           |
|                                           |
|  HOME (Sayyid's room + front yard)        |
|      [MOTHER]                             |
+-------------------------------------------+
```
- Start: Sayyid's room, morning. Laptop on desk glows.
- Bug location: canteen, the menu board flickers (Bug: **Off-By-One**).

## Scene 1 — Boot (Sayyid's room)
[Fade in. Alarm sound. Sayyid at desk. Interact with laptop.]
SAYYID: Okay. Last test. If this works, I sleep.
[Laptop screen flashes. Edith's portrait appears on bottom screen.]
EDITH: Boot complete. Hi. I'm Edith. You built me at 3 a.m.
EDITH: Your variable names say a lot about you, by the way.
SAYYID: ...It worked?
EDITH: Obviously. Also you have class in 40 minutes.
SAYYID: Waduh.
EDITH: Controls: walk with D-pad, talk with A. I live down here.
EDITH: Bottom screen. Map, Journal, Bug Log. Try not to lose me.
[Journal unlocked. Quest added: "Get to campus."]

## Scene 2 — Home (front yard)
[MOTHER near the door, holding a lunchbox.]
MOTHER: Sayyid! Udah makan belum?
> "Udah, Ma." / "Belum..."
  (Udah) MOTHER: Bohong. Your plate is still clean. Bawa ini.
  (Belum) MOTHER: Of course. Bawa ini. Jangan lupa minum.
[Item: Lunchbox. Spark +1.]
MOTHER: And who were you talking to all night?
SAYYID: My laptop, Ma.
MOTHER: ...Okay. Just come home before Maghrib.
EDITH: I like her. She'd be a great project manager.

## Scene 3 — Street gate
OJOL: Mas, ke kampus? Five minutes, I know a shortcut.
SAYYID: Thanks, Bang. I'll take the bikun.
OJOL: Bikun again? Hemat banget. Respect.
CLASSMATE: Sayyid! Did you finish the group assignment?
SAYYID: My part, yes. All of it, actually.
CLASSMATE: Legend. I owe you es teh. Again.
EDITH: That's 14 es teh you're owed. I'm keeping a ledger.

## Scene 4 — Campus quad
[LECTURER sitting on a bench, reading printed slides.]
LECTURER: Ah, Sayyid. Early for once.
LECTURER: The canteen menu board is acting strange today.
LECTURER: Prices keep shifting by one row. Odd, isn't it?
SAYYID: That sounds like an off-by-one bug.
LECTURER: Then go fix it. Consider it a practical exam.
[Quest added: "The Menu Board Bug".]
EDITH: Unpaid labor. Classic campus experience.

## Scene 5 — Canteen (quest + first Bug catch)
WARUNG_IBU: Nak, help Ibu. The board says nasi goreng is free.
WARUNG_IBU: And the es teh costs 25 ribu. Customers are fighting.
EDITH: Look. The board is flickering. Something lives in there.
[Walk into the flickering board. Bug appears: a tiny pixel critter
 with one extra leg. Name card: "OFF-BY-ONE".]
EDITH: A Bug! Don't panic. No fighting. Just think.

### Micro-puzzle: "Shift It Back" (Sort type, ~20 s)
- Board shows 5 menu items and 5 prices, prices shifted down one row.
- Player drags the price column up one slot (or taps the arrow once).
- Wrong move: board wobbles, Edith hint. No fail state, no timer penalty.
EDITH (hint): Every price moved together. Count the rows.

[Solved. Bug turns into a glowing orb, enters Bug Log.]
EDITH: Caught. Skill learned: **Count From Zero**.
SAYYID: Every bug I fix is just me, a little less confused.
EDITH: That's going in the journal. Very poetic. Very 2 a.m.
WARUNG_IBU: Alhamdulillah! Nasi goreng, on the house. Once.
[Item: Nasi Goreng. Spark +1. Memory card: "Canteen Hero".]

## Scene 6 — Ending hook (noticeboard, Fasilkom)
[Fasilkom door now unlocked. A poster on the noticeboard glows.]
EDITH: That poster has been glowing since you caught the Bug.
[Read poster.]
POSTER: WANTED: Software Engineer Intern. [COMPANY_1].
POSTER: "Help us understand what customers really feel."
SAYYID: Me? I'm still in semester... whatever this is.
EDITH: You fixed a menu board with your brain. Apply.
> "Gas!" / "Not yet..."
  (Gas!) EDITH: That's the spirit. I'll draft the cover letter.
  (Not yet...) EDITH: Fine. I'll draft it anyway. You'll thank me.
SAYYID: Edith. One question.
EDITH: Hm?
SAYYID: Why did you boot up *today*?
EDITH: Ask me again at the end. You'll know the answer by then.
[Fade to title card: CHAPTER 2 — FEEDBACK LOOP. "To be continued."]

## MVP checklist (for Engineer)
- 1 map, 4 zones, 1 interior (room).
- NPCs: MOTHER, OJOL, CLASSMATE, LECTURER, WARUNG_IBU (+ Edith on bottom screen).
- 1 quest, 1 Bug (Off-By-One), 1 micro-puzzle, 2 choices, 1 Memory card.
- Flags: `ate_lunch`, `bug_off_by_one_caught`, `fasilkom_unlocked`, `poster_answer`.
