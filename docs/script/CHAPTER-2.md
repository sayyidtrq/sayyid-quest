# Chapter 2 — Feedback Loop

> Beat sheet (v0.2). Full dialogue after Sayyid approves the beats.
> Depok: first job at [COMPANY_1], a CRM with a sentiment module. Daily standup.
> Aksara: level 2, **Rawa Rasa** (the marsh of feelings). Boss: **Unread**.

## Depok — first week at [COMPANY_1]
- **Lobby, first day.** New base unlocks: **Office** ([MENTOR_1]). Gear crafting starts here.
  MENTOR_1: Welcome. Rule one: standup is fifteen minutes. Rule two: it never is.
- **Standup.** Three NPCs give updates in one line each; Sayyid's turn is a choice.
  > "Yesterday I set up my laptop." / "Yesterday I fixed four bugs."
  (four bugs) EDITH: You fixed four bugs *inside a video game*. Leave that out.
- **The task:** the sentiment tagger. Thousands of customer messages, sorted happy, angry, neutral.
  SAYYID: So I'm teaching a computer to read moods.
  MENTOR_1: You're teaching it which ones need a human. Big difference.
- **Night, desk.** Sayyid reads raw messages. One from a small kerupuk shop: angry, ignored for weeks.
  [The monitor ripples. Letters lift off the screen.] EDITH: Oh no. Monday. Here we go.

## Aksara — Rawa Rasa
- A marsh where every voice becomes weather. Happy messages = sunlight patches,
  angry ones = rain, ignored ones = fog that hides enemies.
- **Enemies:** Mood Toads (change colour = change attack), Noise Wisps (only harmless ones are loud).
- **New skill: Read the Room.** Enemies show a small icon of their next move. Learned from the
  marsh Oracle (mirror of [MENTOR_1]): "Listen first. Swing second."
- **Side quest:** a fog-locked hut. Inside, a pixel shopkeeper who looks like the kerupuk lady.
  "Nobody answers." Clearing the fog around her hut = escort mission.
- **Boss: UNREAD.** A storm cloud stuffed with sealed envelopes. Each envelope is an attack.
  **Gimmick:** hitting the cloud does nothing. Opening envelopes (walk into them while Read the Room
  shows them calm) shrinks it. Angry envelopes explode if ignored too long.
  EDITH: It's not attacking you. It's asking to be read.
- **Reward:** Level 3. Gear: **Earpiece** (craft at Office, longer Read the Room).

## Depok — after
- Sayyid wakes at his desk. Deployed overnight. Phone: the kerupuk shop got a reply from support.
  TOKO_OWNER (review): Someone finally answered my complaint. Makasih.
  EDITH: Your code read her, Sayyid. A real person.
  SAYYID: I thought I was just moving words into boxes.
  EDITH: The boxes have people in them. Turns out.
- **Home.** Tells Mama about the marsh and the shop. MOTHER: So you're a postman now? Heal + save.
- **Hook.** Months pass. Email from another company: "We need someone who can find things."
  The laptop: LEVEL 3 UNLOCKED. CONDITION: THE WAREHOUSE.

## Build notes
- Aksara map: marsh with fog layer, 2 enemy types, 1 boss, 1 escort side quest.
- Flags: `office_unlocked`, `aksara_2_clear`, `kerupuk_answered`.
