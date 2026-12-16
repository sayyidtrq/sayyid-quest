# Chapter 4 — Prove It

> SDE intern at [COMPANY_3] (HRIS) + TA for Database Systems at Fasilkom.
> New mechanics: *Break it*, *Mutant*, and spec gates that open only if a rule is true.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "Lab Tower" (one map, 4 zones)
```
+-------------------------------------------+
|  LAB TOWER 7F   (Sayyid's desk, 3 monitors)|
|      [MENTOR_3]                            |
|                                           |
|  CI CONVEYOR  ===>===>===>  [green lamp]   |
|   (code boxes ride past, tests stamp them) |
|          (*) mutant box                    |
|                                           |
|  SPEC GATES corridor   [G1] [G2] [G3]      |
|                                           |
|  FASILKOM CLASSROOM (TA)  [STUDENT] [LECTURER]|
|      (same building as Chapter 1)          |
+-------------------------------------------+
```
- Start: Lab Tower desk, Monday. Edith now lives on his phone too.
- Spec gates: each shows one rule. It opens only when the rule is true.
- Bug 1: leave calculator at the desk (**Negative Leave**, Break it).
- Bug 2: CI conveyor, one box passes every test but is wrong (**Mutant**).

## Scene 1 — The desk (Lab Tower)
[Three monitors. A mug that says "IT WORKS ON MY MACHINE".]
MENTOR_3: Welcome. Here, "it works" is not an answer.
MENTOR_3: "It works for every input" is an answer.
MENTOR_3: And then we prove it. Formally. With math.
SAYYID: Like... actual proofs? From actual lectures?
MENTOR_3: Ya. The ones you said you'd never use.
EDITH: He's been waiting all week to say that line.
MENTOR_3: Your task: the leave calculator. HR app.
MENTOR_3: It says one employee has minus three days off.
[Quest added: "Minus Three Days".]

## Scene 2 — Bug 1: Negative Leave (desk)
[Open the calculator. The number "-3" crawls off the screen as a Bug:
 a tiny critter walking backwards. Name card: "NEGATIVE LEAVE".]
EDITH: It walks backwards. Like your sleep schedule.

### Micro-puzzle: "Make It Fail" (Break it type, ~20 s)
- Top screen shows a "function": `leave_left(taken) = 12 - taken`
  and a property: "leave_left is never below 0".
- Bottom: 4 input tiles: `taken = 0`, `taken = 5`, `taken = 12`, `taken = 15`.
- Player drops the tile that breaks the property: `taken = 15` (12 - 15 = -3).
- Wrong tile: function runs, property holds, Edith hint. No fail state.
EDITH (hint): Don't prove it works. Find where it doesn't.
EDITH (hint): What if someone takes more than they have?

[Solved. A guard appears in the code: `max(0, 12 - taken)`.]
EDITH: Caught. Skill learned: **Try to Break It**.
SAYYID: The best way to trust code is to attack it first.
EDITH: Also works on people. Please don't attack people.
[Spark +1. Bug Log: Negative Leave.]

## Scene 3 — CI conveyor + Bug 2: Mutant
[Boxes of code ride the belt. Test stamps hit them: PASS, PASS, PASS.]
MENTOR_3: Here's a trick. We break our own code on purpose.
MENTOR_3: Small changes. Mutants. If tests still pass...
SAYYID: ...the tests are weak, not the code.
MENTOR_3: Good. One mutant slipped through today. Find it.
[Three near-identical boxes stop on the belt. One glows. "MUTANT".]
EDITH: Three clones. One is evil. Very sinetron.

### Micro-puzzle: "Spot the Mutant" (Mutant type, ~20 s)
- Three sprites of the same rule: `can_apply(days) = days >= 3`.
- Mutant versions: A `days >= 3`, B `days > 3`, C `days >= 3`.
- Tiny visual tell on B: one pixel missing on the "=" in its icon.
- Player taps B. Then adds the missing test: `days = 3` (stamp turns red on B).
- Wrong pick: box shakes, Edith hint.
EDITH (hint): Look at the edges. Three days exactly. Who says no?
EDITH (hint): One of them is missing a single line. Zoom in.

[Solved. Mutant box goes red, rolls off the belt.]
EDITH: Caught. Skill learned: **Test the Edge**.
SAYYID: Bugs live at the border. Exactly 3. Exactly 12.
EDITH: Exactly midnight. Exactly before a deadline.
[Spark +1. Bug Log: Mutant.]

## Scene 4 — Spec gates corridor
[Three gates. Each shows a rule. Rules must be true to open.]
GATE G1: "Every employee has exactly one manager."
[G1 stays shut. A record in the wall shows one employee with two.
 Player removes the duplicate link. G1 opens.]
GATE G2: "Leave left is never below zero."
[G2 opens instantly (fixed in Scene 2). Edith reacts.]
EDITH: Your fix from this morning. Already paying rent.
GATE G3: "Sayyid is happy with his work."
[G3 does not open. Nothing to fix. No hint appears.]
SAYYID: Edith, gate three is broken.
EDITH: The gate isn't broken. It's checking the rule.
SAYYID: ...We'll come back to it.
EDITH: Noted. In the journal. In bold.
[G3 stays shut until Chapter 7. Flag: `gate3_seen`.]

## Scene 5 — Fasilkom classroom (TA)
[Evening. Same Fasilkom building as Chapter 1. Sayyid at the front.]
LECTURER: Sayyid. You were my student. Now you're my TA.
LECTURER: I feel old. Teach them joins. Gently.
STUDENT: Kak, why do I need normalization? It's just a table.
> "Explain with data." / "Explain with nasi goreng."
  (Explain with data.) SAYYID: One fact, one place. Change it once, done.
  (Explain with data.) STUDENT: ...Okay that actually makes sense.
  (Explain with nasi goreng.) SAYYID: Remember the canteen menu board? Same bug.
  (Explain with nasi goreng.) SAYYID: Price written twice, changed once. Chaos.
  (Explain with nasi goreng.) STUDENT: Wait, that was YOU? Kakak legend.
STUDENT: Kak, you seem to really like this stuff.
SAYYID: I... do? I think I do.
EDITH: "I think." Interesting choice of words.
[Spark +2. Memory card: "From Student to TA".]

## Scene 6 — Late night (Lab Tower) + ending hook
[Lab Tower, 11 p.m. All tests green. Edith's portrait flickers.]
EDITH: Switching to calm brain. One moment.
EDITH (calm): Hello. Every test passed. The mutants are dead.
EDITH (calm): Your mentor called your proof "clean".
SAYYID: Why do you sound like a meditation app?
EDITH: Because I'm about to ask a real question.
EDITH: You are very good at this. Are you happy?
> "Yes." / "...Next question."
  (Yes.) EDITH: Then why didn't gate three open?
  (...Next question.) EDITH: That is not a valid input.
[Silence. Sayyid looks at the green lamp on the conveyor.]
SAYYID: I'm good at it. I know that much.
EDITH: That's not what I asked. Switching back. Hi again.
EDITH: Okay. Go home. Gate three will wait.
[Fade to title card: CHAPTER 5 — SATURATED. Palette greys one step.]

## MVP checklist (for Engineer)
- 1 map, 4 zones (Lab Tower desk, CI Conveyor, Spec Gates, Fasilkom Classroom).
- NPCs: MENTOR_3, STUDENT, LECTURER (reused from Ch1), 3 GATES (signs).
- 2 Bugs: Negative Leave (Break it), Mutant (Mutant), 2 micro-puzzles.
- Spec gate system: gate open = rule true. G3 never opens this chapter.
- Edith "calm brain" portrait variant (same art, softer palette).
- 1 Memory card ("From Student to TA"). Spark: +1, +1, +2.
- Choices: 2. Ending sets palette to grey step 1 for Chapter 5.
- Flags: `bug_negative_leave_caught`, `bug_mutant_caught`, `gate1_open`,
  `gate3_seen`, `ta_answer`, `happy_answer`.
