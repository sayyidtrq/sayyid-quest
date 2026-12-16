# Sayyid Quest — Story Bible

> Draft v0.1. Every real person and company is a placeholder until Sayyid approves the
> real name in writing (see AGENTS.md). Open points live in `QUESTIONS.md`.

## Logline
A Depok kid with a laptop catches the bugs of his own life, one tiny puzzle at a time,
while his sharp-tongued AI sidekick Edith asks the question he keeps dodging:
*"Okay, you can build anything. So what do you actually want?"*

## Tone
- **Witty + heartfelt.** Jokes first, then one quiet line that lands.
- **Indonesian-flavored English.** Short DS text boxes. Light Bahasa where it is natural
  (*"Udah makan?"*, *"Gas!"*, *"Santai aja"*, *"wkwk"*). Never need a translation to follow the plot.
- Self-aware about dev life (deploys, standups, flaky tests), never gatekeep-y.
  A non-coder should still get every joke from context.

## Core theme
**Saturation vs. curiosity.** Sayyid is good at shipping, and slowly forgets *why* he
started. The game is about turning "what's next?" from anxiety into curiosity.
Closing line candidate: *"Not every bug needs fixing. Some are just questions."*

## Edith (companion / guide)
- An AI Sayyid built himself (in-world: lives in his laptop, later his phone, later "everywhere").
- Sharp, witty peer, not a servant. Roasts him, then backs him up.
- Gameplay role: hint system, journal narrator, quest tracker on the bottom screen.
- Arc: starts as a tool ("Edith, summarize this"), ends as the voice that asks him what
  *he* thinks. In the finale she refuses to decide for him.
- Inspired by Sayyid's real project EdithOS (one app, many AI models). In-game she sometimes
  "switches brains" for a joke (calmer voice, chattier voice), no real model names needed.

## Game loop (narrative terms)
1. **Walk** the overworld (top screen). Bottom screen: map, journal, Bug Log.
2. **Talk** to people. They give context, jokes, and small quests.
3. **Catch Bugs.** Bugs are small glitch critters (original designs) hiding in the world:
   flickering tiles, a vending machine that gives the wrong snack, an NPC looping one line.
   Walk into one -> a 10–30 second **micro-puzzle** (no turns, no HP):
   - *Trace*: follow a wire/data path to the broken node.
   - *Break it*: pick the input that makes a "function" fail (property-testing joke).
   - *Sort*: drag rows into the right table (Database Systems TA joke).
   - *Mutant*: spot which of 3 near-identical sprites is the mutant (mutation testing).
   Solve -> the Bug becomes a **Skill** in the Bug Log, with a one-line memory from Sayyid.
4. **Memories.** Key story beats drop a **Memory** card (photo-style pixel art + 2 lines).
   Skills unlock paths; Memories unlock chapter endings.
5. **Rest stops**: running track, gym, padel court, café. Optional mini-games that
   refill a "Spark" meter (see below).

**Spark meter (light, not punishing):** drops when Sayyid only grinds work quests, refills
at rest stops and with people he cares about. Low Spark = greyer palette and drier Edith
lines, never game over. This *is* the saturation theme, played.

## Chapter outline
| # | Chapter | Life arc | Hub / maps | New mechanic | Ending hook |
|---|---|---|---|---|---|
| 1 | **Hello, World (Depok)** | Fasilkom UI student, first steps | Home street in Depok, campus quad, Fasilkom building, canteen | Walk, talk, first Bug catch, Edith boots up | A job posting glows on the noticeboard |
| 2 | **Feedback Loop** | First job at [COMPANY_1], CRM, sentiment module | [COMPANY_1] office, client town of "feelings" | *Sort* puzzles: tag feedback happy/angry/neutral | A user review makes Sayyid realize his code touches real people |
| 3 | **Warehouse of Everything** | [COMPANY_2], ERP procurement/warehouse | Giant warehouse maze, loading dock, procurement desk | *Trace* puzzles on stock flows; pushing crates | Last day at [COMPANY_2]; the exit door opens on a "?" |
| 4 | **Prove It** | SDE intern at [COMPANY_3], HRIS, PBT, mutation testing, formal specs; TA for Database Systems | Lab tower, CI pipeline "conveyor", TA classroom | *Break it* + *Mutant* puzzles; spec "gates" that only open if the rule is true | Edith: "You are very good at this. Are you happy?" |
| 5 | **Saturated** | Burnout from coding, exploring business/BD with data, startup idea for SMEs, family café | Family café [FAMILY_CAFE], warung street, a pitch room | Puzzles get optional; talk-heavy chapter, Spark meter matters most | Sayyid closes the laptop and goes for a run |
| 6 | **Long Run** | Running (10K -> half marathon), gym, padel, [GIRLFRIEND], friends, FC and card nights | Track around campus lake, padel court, game night room | Rhythm/pace run mini-game; no Bugs, only Memories | Finish line. A letter arrives from the UK |
| 7 | **What's Next?** (finale) | IELTS, UK MSc applications, AI research dream, thesis choice | Airport/departure gate as a memory gallery of all chapters | All puzzle types mixed; Edith steps back | Player picks Sayyid's next "quest". Credits over Depok at night |

Chapters 5–7 are the emotional core; order of 5/6 can swap after the Q&A session.

## Cast (placeholders)
Sayyid (hero) · Edith (AI) · [MOTHER] · [FATHER] · [SIBLING] · [GIRLFRIEND] ·
[BEST_FRIEND] · [LECTURER] · [MENTOR_1..3] per company · [CLASSMATE] · random Depok NPCs
(ojol driver, warung owner, angkot passenger) who are fully fictional.

## Changes
- Ch6: added one optional Bug (*Worth It?*, Break it) so every chapter has a Bug; still Memory-led.
