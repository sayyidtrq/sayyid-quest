# Chapter 7 — What's Next? (finale)

> IELTS, UK MSc applications, the AI research dream, the thesis choice.
> All puzzle types mixed. Edith steps back. The player picks the next quest.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "Gerbang" — departure gate as a memory gallery (one map, 4 zones)
```
+-------------------------------------------+
|  GATE 7  ( ? )     spec gate G3 (shut)     |
|                                           |
|  GALLERY HALL  gates 1..6 along the wall   |
|   [G1 canteen] [G2 fountain] [G3 shelf]    |
|   [G4 conveyor] [G5 café] [G6 finish arch] |
|          (*) the last Bug, center hall     |
|                                           |
|  WRITING DESK (personal statement, thesis) |
|                                           |
|  SAYYID'S ROOM (night, IELTS book, letter) |
|      -> falls asleep -> wakes at the gate  |
+-------------------------------------------+
```
- Start: Sayyid's room, night. The UK letter sits sealed on the desk.
- Each gate 1–6 shows that chapter's Memory card + one cameo NPC.
- Bug location: center of the gallery hall (Bug: **What's Next?**, 4 phases).
- Gate 7 opens only after the Writing Desk scene.

## Scene 1 — Where it started (Sayyid's room)
[Night. Same desk as Chapter 1. IELTS book open. Letter sealed.]
EDITH: You said you'd open it where it all started.
EDITH: It's your desk. You built me here. Very poetic.
SAYYID: First, speaking practice. Then the letter.
EDITH: Stalling, but productive stalling. Okay. Examiner mode.
EDITH (examiner): Describe a time you changed your mind.
> "When I stopped coding for a bit." / "When I started running."
  (When I stopped...) SAYYID: I thought rest was quitting. It wasn't.
  (When I started...) SAYYID: I thought slow was losing. It's the point.
EDITH (examiner): Good. Fluent. Slightly too honest. Band 8.
EDITH: Not a real score. Please don't put that on your CV.
[Sayyid rests his head on the IELTS book. Screen fades to white.]

## Scene 2 — The gallery (gates 1–6)
[Sayyid wakes in a quiet departure hall. Six gates line the wall.
 Each glows with a Memory card from a past chapter.]
EDITH: Okay. This is either a dream or a very nice airport.
EDITH: Walk. Every gate is a chapter. You know the way.
[Gate 1, canteen.] WARUNG_IBU: Nasi goreng, on the house. Still once.
[Gate 2, fountain.] TOKO_OWNER: Somebody read it. It was you, ya?
[Gate 3, shelf.] FORKLIFT_PAK: Driving straight, Mas IT! Still!
[Gate 4, conveyor.] STUDENT: Kak, I'm a TA now. Your fault.
[Gate 5, café.] MOTHER: Udah makan? Even in a dream, makan dulu.
[Gate 6, finish arch.] RUN_CLUB_KAK: Slow is the whole point. Remember.
(Spark high) [Gate 6.] GIRLFRIEND: We're still at km 18. Always.
SAYYID: All of this was... a lot.
EDITH: All of this was you. Not the jobs. You.
[Center of the hall: the floor tiles flicker. Something lives there.]

## Scene 3 — The last Bug (gallery center)
[A Bug rises from the floor. It looks like every Bug from the Bug Log
 stitched together: one extra leg, a painted smile, see-through,
 walking backwards, holding a stopwatch. Name card: "WHAT'S NEXT?".]
EDITH: Oh. That one's been following you since Chapter 1.
EDITH: Okay. Four phases. You know all of them. I'll be quiet.
[Edith's portrait dims. No hints this time unless the player waits 15 s.]

### Micro-puzzle: "What's Next?" (mixed, 4 phases, ~10 s each)
1. **Trace**: a glowing thread runs from Gate 1 to Gate 6. One node is dark:
   Gate 5. Tap it. It relights. The thread never broke. It only dimmed.
2. **Break it**: `good_day(day) = tickets_closed > 0`.
   Property: "every good day is a good_day". Tiles: "Deploy day",
   "Stock opname", "Race day", "Standup day". Drop "Race day" (0 tickets).
3. **Mutant**: three Sayyid sprites at Gate 7. A and C carry a laptop and
   running shoes. B carries only a laptop, one shade greyer. Tap B.
4. **Sort**: pack the bag. Six items, two bins: BRING / LEAVE.
   Bring: Lunchbox, Scanner Gun, Running Shoes, Edith.
   Leave: "47 unread", "Fear of saying yes".
- Wrong move in any phase: tile shakes. After 15 s, one Edith hint.
EDITH (hint, 15 s): You already know this one. You lived it.

[Solved. The Bug does not turn into an orb. It sits down next to Sayyid.]
EDITH: Huh. It won't go in the Bug Log.
SAYYID: Because it's not a bug.
EDITH: Then what is it?
SAYYID: A question. A good one.
[Journal entry, not Bug Log: "What's next? (open)". Spark +2.]

## Scene 4 — Writing desk (personal statement + thesis)
[A desk appears in the hall. A blank document: "Personal Statement".]
SAYYID: Edith. Draft it? You drafted my first cover letter.
EDITH: I did. It was great. Very "passionate team player".
EDITH: Not this one. This one has to be your voice.
SAYYID: You've literally never refused me before.
EDITH: Growth. Mine, this time. Write the first line.
> "I fix bugs." / "I ask why things break."
  (I fix bugs.) EDITH: True. Everyone says that. Keep going.
  (I ask why...) EDITH: Ooh. That one sounds like a researcher.
[Three thesis cards float above the desk.]
CARD A: "Make code prove itself" (testing + AI)
CARD B: "Help small shops see their data"
CARD C: "AI that asks better questions"
SAYYID: Which one, Edith?
EDITH: I'm not voting. I'm not even in the room. Bye.
[Player picks a card. Flag: `thesis_card`. No card is wrong.]
SAYYID: ...This one. I want to know how it works.
EDITH: There he is. The 3 a.m. guy. Hi. Missed you.
[Memory card: "First Line". Gate 7 unlocks.]

## Scene 5 — Gate 7 (the choice)
[Gate 7. Spec gate G3 from Chapter 4 stands in front of it.
 Its rule has changed: "Sayyid knows what he's curious about."]
EDITH: Remember gate three? Same gate. Different rule.
EDITH: You changed the spec. That's allowed, by the way.
[G3 opens. Behind it: a departure board with four destinations.]
SAYYID: Edith. Tell me which one.
EDITH: No.
SAYYID: Edith.
EDITH: I know you. That's exactly why I won't.
> "RESEARCH — UK MSc, AI" / "BUILD — the warung app"
> "SHIP — keep engineering" / "STILL DECIDING"
  (RESEARCH) EDITH: Scary. Far. Rainy. Very you. Gas.
  (BUILD) EDITH: The warung street is waiting. Bring a notebook.
  (SHIP) EDITH: Good engineers who know why? Rare. Go be rare.
  (STILL DECIDING) EDITH: Honest answer. Best one I've heard.
[Flag: `next_quest`. Board flips to the chosen destination.
 Every destination shows the same small line: "Boarding: when ready."]

## Scene 6 — Why today? (gate 7) + credits
[Gate 7, before boarding. Quiet. Edith's portrait at full brightness.]
SAYYID: Edith. One question. You said ask again at the end.
SAYYID: Why did you boot up that day?
EDITH: Because of what you typed before you built me.
EDITH: 3 a.m. A search bar. "what do i actually want".
EDITH: You deleted it. Then you built me instead.
EDITH: You never needed answers. You're great at answers.
EDITH: You needed someone to keep asking. So. Hi.
SAYYID: So the whole time, you were...
EDITH: The question you were too busy to ask yourself.
EDITH: Today you asked it. So I can finally be quiet.
SAYYID: Don't be quiet forever.
EDITH: Please. Your variable names still need me.
[Sayyid wakes at his desk. Morning light. The letter is open.
 We do not see what it says. He smiles. That part is his.]
MOTHER: Sayyid! Udah makan belum?
> "Udah, Ma." / "Belum..."
  (Udah, Ma.) MOTHER: Bohong. Bawa ini. Like always.
  (Belum...) MOTHER: Of course. Bawa ini. Like always.
[Item: Lunchbox. Same sprite as Chapter 1.]
EDITH: Not every bug needs fixing. Some are just questions.
[Credits roll over Depok at night: bikun lights, warung lamps,
 the campus lake, the café sign. Memory cards slide past one by one.
 Final card: the chosen destination + "To be continued. By you."]

## MVP checklist (for Engineer)
- 1 map, 4 zones (Sayyid's Room, Gallery Hall with 6 gates, Writing Desk, Gate 7).
- NPCs (cameos, 1 line each): WARUNG_IBU, TOKO_OWNER, FORKLIFT_PAK, STUDENT,
  MOTHER, RUN_CLUB_KAK, GIRLFRIEND (Spark high only).
- 1 Bug (What's Next?), 1 mixed micro-puzzle (Trace, Break it, Mutant, Sort).
  It goes into the Journal, not the Bug Log.
- Edith hints only after 15 s idle. Portrait dimmed in Scene 3, full in Scene 6.
- Spec gate G3 reused from Ch4 with a new rule; opens after Scene 4.
- 1 Memory card ("First Line"). Spark +2. Letter content never shown.
- Choices: IELTS answer, first line, thesis card, next quest (4), lunchbox.
- Flags: `ielts_answer`, `bug_whats_next_solved`, `first_line`, `thesis_card`,
  `gate3_open`, `next_quest`, `ate_lunch_final`.
