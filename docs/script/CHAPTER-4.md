# Chapter 4 — Prove It

> Beat sheet (v0.2). Full dialogue after Sayyid approves the beats.
> Depok: SDE intern at [COMPANY_3] (HRIS): property-based testing, mutation testing, formal specs.
> Also TA for Database Systems at Fasilkom. Busiest chapter.
> Aksara: level 4, **Menara Bukti** (the tower of proof). Boss: **The Mutant**.

## Depok — two jobs at once
- **Office, [MENTOR_3].** MENTOR_3: Don't tell me it works. Prove it can't fail.
- **The bug of the week:** an employee can take negative days of leave. Sayyid finds it by
  trying weird inputs on purpose. EDITH: You broke it on purpose. Character growth.
- **TA classroom.** Sayyid explains joins to sleepy students. Choice:
  > "Explain with data." / "Explain with nasi goreng."
  (nasi goreng) STUDENT: Wait. That made sense? Why did that make sense?
- **Squad unlocks.** [CLASSMATE] and friends now study at the squad spot. Each friend = an assist
  move in Aksara (one button, cooldown). EDITH: You have friends. Willingly. Wow.
- [11 p.m., all tests green. The test output scrolls up the wall.] EDITH: Tower. Tonight. Bring proof.

## Aksara — Menara Bukti
- A tower with one floor per rule. Doors only open when a statement written on them is true.
- **Enemies:** Liars (say "I'm harmless" before attacking), Edge Cases (tiny, appear in corners only).
- **Spec gates:** the player sets a lever, pushes a block or picks a statement to make the door's rule
  true (~15 s each). Gate three never opens. It reads: "SAYYID IS HAPPY." Hold this for ch5.
- **New skill: Assert.** A shield. Blocks any attack that lies about what it is (Liars, fake hits).
  Learned from the Tower Keeper (mirror of [MENTOR_3]).
- **Boss: THE MUTANT.** Splits into 4 copies that move the same. One copy is real.
  **Gimmick:** each copy has one pixel of difference. Scan + Assert reveal the real one; hitting a fake
  makes another copy. Squad assists can pin copies in place.
  EDITH: Same code. One changed line. Find it.
- **Reward:** Level 5. Gear: **Spec Scroll** (see enemy rules before a fight).

## Depok — after
- [Lab, 11 p.m. Edith switches to her calm voice.]
  EDITH: You are very good at this. Are you happy?
  > "Yes." / "...Next question."
  (Yes.) EDITH: Then why didn't gate three open?
  SAYYID: I'm good at it. I know that much.
  EDITH: That's not what I asked.
- **Home.** Sayyid gets home after Mama is asleep. Food covered on the table, a note: "Makan."
  Heal, but Semangat only refills halfway. First sign of ch5.
- **Hook.** Laptop: LEVEL 5 UNLOCKED. CONDITION: — (blank). The palette greys one step.

## Build notes
- Aksara map: 4 tower floors, spec gate puzzles, squad assist system, 1 boss with copies.
- Flags: `squad_unlocked`, `gate_three_open` (false until ch6), `aksara_4_clear`.
