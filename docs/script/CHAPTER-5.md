# Chapter 5 — Saturated

> Burnout from coding. Business with data, an SME startup idea, the family café.
> Puzzles are optional. Talk-heavy. The Spark meter matters most here.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "Gang Kopi" (one map, 4 zones)
```
+-------------------------------------------+
|  SAYYID'S ROOM  (laptop: 47 unread)        |
|                                           |
|  [FAMILY_CAFE]  (counter, 6 tables)        |
|   [MOTHER] [FATHER] [REGULAR]  queue (*)   |
|                                           |
|  WARUNG STREET                             |
|   [WARUNG_OWNER] (stock in a notebook)     |
|   [OJOL] (same one from Chapter 1)         |
|                                           |
|  PITCH ROOM (coworking, borrowed)          |
|   [BEST_FRIEND]  whiteboard, 1 marker      |
+-------------------------------------------+
```
- Start: Sayyid's room, morning. Palette is one step grey (from Chapter 4).
- Spark starts low. Every zone has a way to refill it. No zone forces work.
- Bug location: café order queue, skips every third order (Bug: **Queue Ghost**).
  Optional. The chapter can be finished without catching it.

## Scene 1 — 47 unread (Sayyid's room)
[Morning. Laptop open. Sayyid does not move. Hold 3 seconds.]
EDITH: 47 unread. 12 tagged "urgent". 3 are actually urgent.
EDITH: Want me to summarize?
SAYYID: No. Yes. I don't know.
EDITH: That's three answers. I'll pick "later".
SAYYID: Edith, I used to love opening this laptop.
EDITH: I know. I was there. You built me at 3 a.m.
SAYYID: Now it feels like opening a fridge I already know.
EDITH: Okay. New rule today. No tickets. Go outside.
EDITH: That's not advice. I locked your IDE. Bye.
[Quest added: "A day without tickets." Laptop interaction disabled.]

## Scene 2 — [FAMILY_CAFE]
[Warm café. Coffee steam. MOTHER at the counter, FATHER fixing a chair.]
MOTHER: Sayyid! Udah makan? You look like a tired kerupuk.
SAYYID: Thanks, Ma. Very specific.
FATHER: Since you're here, help. Saturday is busy.
REGULAR: Same as always, ya. The one with the leaf on top.
[Mini task: carry 3 orders to tables. No timer. Spark +1.]
MOTHER: The queue screen keeps losing orders, you know.
MOTHER: Table four waited forever. They still smiled. Kasihan.
EDITH: A Bug. In your mom's café. Personal now.
EDITH: You don't have to. I'm just pointing at it.
> "I'll take a look." / "Not today."
  (I'll take a look.) [Go to optional Bug, Scene 3.]
  (Not today.) EDITH: Good. That's allowed. Look at that, growth.
  (Not today.) FATHER: Leave it. We have paper. Paper never crashes.
  (Not today.) [Spark +1. Skip to Scene 4.]

## Scene 3 — Optional Bug: Queue Ghost (café counter)
[The queue screen flickers. A see-through critter eats every third
 order ticket. Name card: "QUEUE GHOST".]
EDITH: It's eating tickets. Honestly? Relatable.

### Micro-puzzle: "Who Ordered First?" (Sort type, ~20 s)
- 6 order tickets with times: 10:02, 10:05, 10:05, 10:07, 10:09, 10:11.
- Drag them into the queue in time order. Two share 10:05: the one with
  the smaller table number goes first (tie rule shown on the screen).
- The ghost hides the third ticket. Tap the gap to reveal it, then place it.
- Wrong order: ticket slides back, Edith hint.
EDITH (hint): Same time, two tickets. Read the rule on the screen.
EDITH (hint): Something's missing between 10:05 and 10:07.

[Solved. Queue screen stops flickering.]
EDITH: Caught. Skill learned: **First Come, First Served**.
SAYYID: That was fun. Why was that fun?
EDITH: Because nobody assigned it. You chose it.
MOTHER: Table four is getting their coffee! Anak Mama pinter.
[Spark +2. Bug Log: Queue Ghost.]

## Scene 4 — Warung street
[WARUNG_OWNER writing stock in a notebook. Pages full of numbers.]
WARUNG_OWNER: Mas, you're good with computers, kan?
WARUNG_OWNER: I never know what sells. I just feel it.
WARUNG_OWNER: Rainy day, more indomie. Payday, more kopi sachet.
SAYYID: That's data, Bu. You're already doing analytics.
WARUNG_OWNER: Analytics? Wah. I thought I was just tired.
OJOL: Mas! Bikun guy! Long time. Still coding?
SAYYID: Kind of. Not today.
OJOL: Good. You look lighter already, Mas.
EDITH: Hey. Every shop on this street keeps a notebook.
EDITH: Every notebook is a small database nobody reads.
SAYYID: ...Someone could build something for them.
EDITH: Someone. Hm. Who could that be. Truly a mystery.
[Memory card: "Warung Analytics". Spark +1.]

## Scene 5 — Pitch room
[BEST_FRIEND sitting backwards on a chair, playing investor.]
BEST_FRIEND: Okay, Mr. Founder. Pitch me. Two minutes.
SAYYID: Small shops have data. They just don't see it.
SAYYID: A simple app. Snap your notebook, see what sells.
BEST_FRIEND: Hmm. And who builds it?
SAYYID: Me, probably.
BEST_FRIEND: So you're tired of coding... so you'll code more?
SAYYID: ...
EDITH: Oof. He's good. Hire him as the investor.
> "It's different. It's for people." / "Maybe I'm running away."
  (It's different...) BEST_FRIEND: Okay. Then lead with the people.
  (It's different...) BEST_FRIEND: You lit up talking about the warung.
  (Maybe I'm running away.) BEST_FRIEND: Maybe. Or running toward.
  (Maybe I'm running away.) BEST_FRIEND: You only know after you run.
BEST_FRIEND: Either way. You talked for ten minutes. Not two.
BEST_FRIEND: First time in months you talked that long.
[Spark +1. Flag: `pitch_answer`.]

## Scene 6 — Night (Sayyid's room) + ending hook
[Night. Laptop closed. Edith's portrait small in the corner.]
SAYYID: Edith. Fix me. You fix everything.
EDITH: I can summarize, sort, schedule, and roast you.
EDITH: I can't fix this one. It's not a bug.
SAYYID: Then what is it?
EDITH: It's a signal. Your brain is saying "enough input".
(Spark low) EDITH: You've been running on fumes for a while.
(Spark high) EDITH: Today you laughed four times. I counted.
SAYYID: So what do I do?
EDITH: I don't know. Something with no screen. Your call.
[Sayyid looks at the old running shoes by the door. Dusty.]
> "Go for a run." / "Go to sleep."
  (Go for a run.) EDITH: Finally. I'll be on your wrist. Quietly.
  (Go to sleep.) EDITH: Fine. Shoes are still there tomorrow.
  (Go to sleep.) [Next morning. Same shoes. He goes for a run.]
[Sayyid closes the laptop fully. Steps out into Depok at night.
 Palette warms up by one step as the door opens.]
[Fade to title card: CHAPTER 6 — LONG RUN.]

## MVP checklist (for Engineer)
- 1 map, 4 zones (Room, [FAMILY_CAFE], Warung Street, Pitch Room).
- NPCs: MOTHER, FATHER, REGULAR, WARUNG_OWNER, OJOL (reused), BEST_FRIEND.
- Laptop disabled all chapter. No forced quests; all zones open from start.
- 1 optional Bug (Queue Ghost), 1 Sort micro-puzzle, 4 choices.
- Spark-gated lines in Scene 6 (low vs high). Palette: grey -> warm at end.
- 1 Memory card ("Warung Analytics"). Spark: +1 orders, +2 bug or +1 skip, +1, +1.
- Flags: `bug_queue_ghost_caught`, `queue_skipped`, `pitch_answer`, `ran_tonight`.
