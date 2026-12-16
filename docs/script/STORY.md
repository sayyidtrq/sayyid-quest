# Sayyid Quest — Story Bible

> Draft v0.2: rebuilt as a two-world fantasy RPG (Sayyid's feedback, 2026-12-16).
> Every real person and company is a placeholder until Sayyid approves the real name in
> writing (see AGENTS.md). Open points live in `QUESTIONS.md`.

## Logline
A Fasilkom student builds a tiny RPG for his Game Development class, and the game pulls
him in. Every time real life teaches him something, the game opens a harder level.
Seven levels, seven bosses, and at the end, the dragon: **the Dragon of Doom and Despair**.

## The two worlds
| | **Depok** (real world) | **Aksara** (game world) |
|---|---|---|
| What it is | Sayyid's life: home, campus, work, the people | The RPG he coded, now alive. "Aksara" = script, letters |
| Play style | Walk and talk overworld (DS top-down, the current build) | Real-time action RPG levels: fight, dodge, explore, boss |
| Job in the game | **Base.** Heal, upgrade, learn skills, recruit allies | **Challenge.** Quests, enemies, bosses, loot, level ups |
| Look | Warm "Sore di Depok" palette | Same palette, pushed: brighter, glitch shimmer at the edges |
| Danger | None. Nobody fights in Depok | HP can hit zero. You wake up at the last save point |

**The cycle (every chapter):**
1. **Depok, day:** Sayyid learns something real (a class, a job, a burnout, a run).
2. **The pull:** a glitch drags him into Aksara. Edith comes with him.
3. **Aksara, level N:** the new level is built out of what he just learned.
   He fights through it, learns a skill from it, beats the boss.
4. **Back in Depok:** he wakes up where he left. He goes home, eats, tells Mama.
   Mama heals him. Bases upgrade. The next chapter's door opens.

The real-life story stays true. The fantasy is how it feels from the inside.

## Bases in Depok (where Sayyid upgrades himself)
| Base | Who | What it does |
|---|---|---|
| **Home** | [MOTHER] | Full heal + save. Mama's food = healing items to bring into Aksara |
| **Campus** | [LECTURER] | Learn and upgrade skills (the skill tree). Ch1 starts it |
| **Squad spot** | [CLASSMATE] + friends | Recruit allies: each friend becomes a one-button assist in fights |
| **Warung** | [WARUNG_IBU] | Buff food before a level (speed, defence) |
| **Ojol stop** | [OJOL] | Fast travel between bases (and later, between Aksara levels) |
| **Office** (ch2+) | [MENTOR_1..3] | Craft and upgrade gear from what each job taught |

New bases open as life goes on: the office (ch2), the family café [FAMILY_CAFE] (ch5),
the lake track and padel court (ch6).

## Combat (not turn-based)
- **Real-time, top-down**, like a small action RPG. Top screen = the fight, bottom = HP, Semangat, skills.
- **Z** attack (Sayyid's weapon: the **Kursor**, a pixel blade shaped like a text cursor).
  **X** dodge roll. **C** skill. **Shift** run. Edith is automatic support.
- **Enemies are Bugs**: glitch monsters made from a real bug type (Off-By-One, Null, Race Condition...).
  Every boss has a gimmick you beat by *understanding* it, not by grinding.
- **Semangat** (spirit) = energy for skills. It refills in Depok: food, people, rest.
  This is the saturation theme as a mechanic. When Sayyid only grinds, Semangat drains.
- **Level up** after each boss: more HP, one new skill, one new base upgrade.
- **Losing** = wake up at home. Mama: "Makan dulu." No game over screen.

## Edith (companion)
- An AI Sayyid built at 3 a.m. Lives in his laptop in Depok. In Aksara she is a small floating
  spirit (the current sprite) and the only one who remembers both worlds.
- Combat role: **Scan** (shows the boss's weak point), hints, revives once per level.
- Sharp, witty peer, not a servant. Roasts him, then backs him up.
- **Her mystery:** why did she boot up the same day the game pulled him in?
  Answer (ch7): she did not open Aksara. *He* did. Aksara is how his mind solves problems,
  and she is the part of him that asks questions. She waited until he was ready to hear one.

## Chapter outline
| # | Chapter | Depok (real) | Aksara level | Boss | New skill / upgrade |
|---|---|---|---|---|---|
| 1 | **Hello, World** | Fasilkom student. Game Development class, makes a tiny RPG | **Desa Awal**, tutorial village | **Off-By-One**, a centipede with one segment too many | Kursor basics, dodge, Edith Scan. Home + Campus bases |
| 2 | **Feedback Loop** | First job at [COMPANY_1]: CRM, sentiment, daily standup | **Rawa Rasa**, a marsh where voices become weather | **Unread**, a storm made of ignored messages | **Read the Room**: see each enemy's next move. Office base |
| 3 | **Gudang Raya** | [COMPANY_2]: ERP, procurement, warehouse | **Labirin Gudang**, an endless warehouse dungeon | **Stok Golem**, made of miscounted crates | **Trace**: draw the true path through mazes. Ojol travel |
| 4 | **Prove It** | SDE intern at [COMPANY_3]: HRIS, testing, formal specs. TA for Database Systems | **Menara Bukti**, a tower that only opens to true statements | **The Mutant**, a boss that copies itself; one copy is real | **Assert**: a shield that breaks lies. Squad assists |
| 5 | **Saturated** | Burnout from coding. Business with data, startup idea, the family café | **Aksara Kelabu**, Aksara gone grey; levels repeat | **The Grind**, endless. It cannot be beaten by fighting | **Rest**: leaving the fight is a move. Café base |
| 6 | **Long Run** | Running 10K to half marathon, gym, padel, [GIRLFRIEND], friends, game nights | **Jalur Panjang**, one long road with stamina, not HP | **The Wall**, a giant that walks beside you at km 18 | **Second Wind** + full squad. Letter from the UK |
| 7 | **What's Next?** | IELTS, UK MSc, AI research. A dinner in the UK | **Puncak Aksara**, every past level stitched together | **The Dragon of Doom and Despair** | None. Edith steps back; Sayyid chooses |

## The final boss: the Dragon of Doom and Despair
- Every fear Sayyid carried through the chapters, grown up: "you're not good enough",
  "you'll burn out again", "it's too far from home". It speaks in his own doubts.
  Each phase uses one old boss's move, so every chapter's skill matters.
- **It cannot be killed, only answered.** The last phase is a question, not an attack:
  "So what do you actually want?" The player's answer ends the fight.
- Then he wakes up at the dinner table in the UK, someone is saying his name,
  and on his phone: a message from Mama. "Udah makan belum?"

## Tone
- **Witty + heartfelt.** Jokes first, then one quiet line that lands.
- **Indonesian-flavored English.** Short DS text boxes (max ~60 chars). Light Bahasa where natural
  (*"Udah makan?"*, *"Gas!"*, *"Santai aja"*). Never needs a translation to follow the plot.
- Dev jokes a non-coder still gets from context. Boss names are bug names because
  bugs are what scared him; nobody needs to know what "off-by-one" means to beat it.

## Cast (placeholders)
Sayyid (hero) · Edith (AI) · [MOTHER] · [FATHER] · [SIBLING] · [GIRLFRIEND] · [BEST_FRIEND] ·
[LECTURER] · [MENTOR_1..3] per company · [CLASSMATE] · [UK_UNI] · Depok NPCs (ojol driver,
warung owner) who are fully fictional.

In Aksara, some Depok people have **mirrors**: fantasy versions who don't know Sayyid
(the lecturer is the village Sage, Ibu Warung runs the inn). Sayyid recognizes them; they don't.

## Changes
- v0.2 (2026-12-16): rebuilt from "puzzle life sim" to a two-world fantasy RPG with real-time combat,
  levels and bosses. Depok became the base layer; the Bug micro-puzzles became boss gimmicks;
  Spark meter became Semangat (skill energy).
