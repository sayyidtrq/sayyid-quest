# Chapter 1 — Hello, World

> Depok: introduce the people and the bases. Aksara: the tutorial level.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Part A — Depok, morning (walk and talk; already playable)

### Scene 1 — Boot (Sayyid's room)
[Alarm. Sayyid at his desk. The laptop glows.]
SAYYID: Okay. Last test. If this works, I sleep.
[Edith's portrait flickers onto the bottom screen.]
EDITH: Boot complete. Hi. I'm Edith. You built me at 3 a.m.
EDITH: Your variable names say a lot about you, by the way.
SAYYID: ...It worked?
EDITH: Obviously. Also you have class in 40 minutes.
SAYYID: Waduh.
EDITH: Walk with the arrows, talk with Z. I'll tag along.
[Quest: "Get to Game Dev class."]

### Scene 2 — Home (front yard) · base: HOME
MOTHER: Sayyid! Udah makan belum?
> "Udah, Ma." / "Belum..."
  (Udah) MOTHER: Bohong. Your plate is still clean. Bawa ini.
  (Belum) MOTHER: Of course. Bawa ini. Jangan lupa minum.
[Item: **Bekal Mama** (heals full HP once). Tutorial pop-up: "Home heals you."]
MOTHER: Who were you talking to all night?
SAYYID: My laptop, Ma.
MOTHER: ...Okay. Just come home before Maghrib.
EDITH: I like her. She'd be a great project manager.

### Scene 3 — Street gate · base: OJOL STOP (locked until Part C)
OJOL: Mas, ke kampus? Five minutes, I know a shortcut.
SAYYID: Thanks, Bang. I'll take the bikun.
OJOL: Bikun again? Hemat banget. Respect.
OJOL: Anytime you need to be somewhere fast, I'm here.
EDITH: Noted. Fast travel, unlocked later.

### Scene 4 — Bikun stop · base: SQUAD SPOT
CLASSMATE: Sayyid! You ready for Game Dev? We demo today.
SAYYID: My game runs. Mostly. It has a village and one enemy.
CLASSMATE: One enemy? Bro, that's a screensaver.
CLASSMATE: If it crashes during demo, I'm saying I don't know you.
EDITH: Loyal. Keep this one.

### Scene 5 — Warung · base: WARUNG
WARUNG_IBU: Nak, es teh? You look like you slept two hours.
SAYYID: Three, Bu. Practically a vacation.
WARUNG_IBU: Ya Allah. Take this gorengan. Brain food.
[Item: **Gorengan** (+speed for one level).]

### Scene 6 — Campus quad · base: CAMPUS
LECTURER: Ah, Sayyid. Early for once.
LECTURER: Today you show me a world you built yourself.
LECTURER: A game is a promise: "if you press this, that happens."
LECTURER: Keep your promises, and players will trust you.
SAYYID: And if my game breaks its promise?
LECTURER: Then you go inside and find out why. Ha. Figure of speech.
EDITH: He said it like it isn't one.

### Scene 7 — Fasilkom lab (the pull)
[Sayyid sits, opens his project. Title on the monitor: AKSARA v0.1.]
SAYYID: Okay. Press start, nothing breaks, I graduate.
[Press start. The screen fills with letters. The pixels crawl off the monitor.]
EDITH: Sayyid. Your game is looking at us.
SAYYID: Games don't look at—
[White flash. Room falls away. Music cuts out.]

## Part B — Aksara, level 1: Desa Awal (tutorial)

### Scene 8 — Wake up in his own game
[A pixel village. Same palette, brighter. Sayyid is his own sprite. Edith floats beside him.]
SAYYID: This is my village. I drew that tree. Badly.
EDITH: You also drew the sky one shade too purple.
EDITH: Good news: I came with you. Bad news: so did your bugs.
[Bottom screen switches to: HP, Semangat, skills. Level 1.]

### Scene 9 — The Sage (mirror of LECTURER)
SAGE: A traveler! Welcome to Desa Awal, stranger.
SAYYID: Pak? It's me. Sayyid. Your student?
SAGE: Student of what? I am the Sage. I have always been here.
EDITH: He's an NPC you wrote. He only knows his lines.
SAGE: Take this. The Kursor. It cuts through what is wrong.
[Weapon: **Kursor**. Tutorial: Z attack.]
SAGE: Our village has a pest. It counts wrong. Everything breaks.

### Scene 10 — Tutorial field
[Glitchlings: small flickering blobs. Fight 3.]
EDITH: Z to swing. They're slow. You're slower, but try.
[After 3: tutorial X dodge as a Glitchling charges.]
EDITH: X to roll. Dodge first, be brave later.
[After dodging: Semangat bar fills. Tutorial C: Edith Scan.]
EDITH: Hold C. I'll scan. Weak points glow.
EDITH: Costs Semangat. You get it back in Depok. Food, people, sleep.
SAYYID: So, basically the things I skip.
EDITH: I didn't say it. You did.

### Scene 11 — The inn (mirror of WARUNG_IBU)
INNKEEPER: Rest, traveler? Room is free for heroes.
SAYYID: Bu? You sell es teh near Fasilkom.
INNKEEPER: Es... teh? Is that a spell?
[Save point. HP refill. Tutorial: "Inns save. Depok heals more."]

### Scene 12 — Boss: OFF-BY-ONE (village gate)
[A long centipede made of numbered segments, 0 to 9. One extra segment: 10.]
EDITH: Scanning. Ten segments. No. Eleven. It keeps one extra.
EDITH: Hit the head and it regrows. Hit the *last* one.
SAYYID: Last one is 10, not 9. Count from zero.
**Gimmick:** the boss shuffles segment order each phase; only the extra tail segment takes damage.
Hitting any other segment makes it grow. 3 phases, ~90 s. Scan shows the real tail.
[Boss falls apart into numbers. Numbers fall into place, 0 to 9.]
EDITH: Caught. That bug haunted your first-year code for months.
SAYYID: It's always the last one. Every time.
[LEVEL UP: Level 2. Skill learned: **Count From Zero** (Scan lasts longer).]
SAGE: The village is whole again. Who are you, stranger?
SAYYID: Honestly, Pak? Still figuring that out.

## Part C — Back in Depok

### Scene 13 — The lab, two hours later
[Sayyid at his desk. Lab is empty. Screen: "LEVEL 1 CLEAR".]
CLASSMATE: Bro. You stared at your screen for two hours.
CLASSMATE: The demo's done. Pak said yours was "unusually alive".
SAYYID: ...Yeah. It was.
EDITH: Check your phone.
[Bottom screen: Level 2. HP and skills kept. It was real.]

### Scene 14 — Home, Maghrib (ending)
[Sayyid walks home. Ojol stop unlocked on the way: fast travel tutorial.]
MOTHER: Kamu pulang telat. Makan dulu.
SAYYID: Ma. If I said I went inside a game today...
MOTHER: Did you eat inside the game?
SAYYID: No.
MOTHER: Then eat now. Tell me while you eat.
[Full heal. Semangat full. Save.]
SAYYID: And there was a bug, and it counted wrong, and I fixed it.
MOTHER: Of course you fixed it. You fix everything except your sleep.
EDITH: She's right, and she's not even scanning.

### Scene 15 — Night (hook)
[Sayyid's room. The laptop wakes up by itself.]
AKSARA SCREEN: LEVEL 2 UNLOCKED. CONDITION: MONDAY.
SAYYID: What happens Monday?
EDITH: Your first day at [COMPANY_1].
SAYYID: How does my game know that?
EDITH: Why did I boot up today? Same question. Ask me at the end.
[Title card: CHAPTER 2 — FEEDBACK LOOP.]

## Build notes (for Engineer)
- **Part A is the current build.** Dialogue changes: Scene 6 (lecturer, no more menu-board quest),
  Scene 4/5 new lines. New flag: `talked_lecturer` opens the lab door.
- **Part B is new:** one Aksara map (village + field + gate), combat (Z/X/C), 1 enemy type, 1 boss,
  HP + Semangat on the bottom screen, inn save. This is milestone M2.
- **Part C:** fade back to the Depok map, home heal, ojol fast travel stub, chapter card.
- Flags: `ate_lunch`, `talked_lecturer`, `aksara_1_clear`, `told_mama_ch1`.
- Old M2 plan (Off-By-One micro-puzzle in the canteen) is replaced by the boss fight.
