# Chapter 6 — Long Run

> Running (10K -> half marathon), gym, padel, [GIRLFRIEND], friends, FC and card nights.
> New mechanic: *Pace run* (rhythm mini-game). Mostly Memories, one optional Bug.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "Danau Kampus" (one map, 4 zones)
```
+-------------------------------------------+
|  LAKE TRACK (loop around the campus lake)  |
|   [RUN_CLUB_KAK]   km markers 1..5    (*)  |
|                                           |
|  PADEL COURT          GYM (corner, small)  |
|   [BEST_FRIEND]        [GYM_BRO]           |
|                                           |
|  GAME NIGHT ROOM  (TV, controllers, cards) |
|   [GIRLFRIEND] [FRIEND_A] [FRIEND_B]       |
|                                           |
|  RACE START / FINISH ARCH (locked until    |
|   3 Memories collected)                    |
+-------------------------------------------+
```
- Start: Lake track, 5:30 a.m. Edith now lives on his watch.
- Same campus as Chapter 1, seen at dawn. Palette is warm again.
- Optional Bug: the watch shows the wrong verdict (Bug: **Worth It?**, Break it).
- Race arch opens after 3 Memories (track, padel, game night).

## Scene 1 — First run (lake track)
[Dawn. Mist on the lake. Sayyid stretches, badly.]
EDITH: Good morning. I'm on your wrist now. Very intimate.
EDITH: Goal today: 2K. Don't look at me like that.
SAYYID: 2K? I used to walk this lake to class every day.
EDITH: Walking. This is running. Different genre.

### Pace run (rhythm mini-game, ~40 s)
- Footsteps scroll on the bottom screen. Tap A on the beat.
- Too fast: breath bar turns red, Sayyid slows down by himself.
- Steady beat: breath bar stays blue, km markers pass.
- No fail state. Stopping early ends the run with a softer line.
EDITH (hint): Slower. Talk-speed. If you can't talk, too fast.

[Run ends at the 2K marker. Sayyid bent over, laughing.]
RUN_CLUB_KAK: First time? You're smiling. That's rare at 2K.
RUN_CLUB_KAK: Come Sundays. We run slow and eat bubur after.
SAYYID: Slow is allowed?
RUN_CLUB_KAK: Slow is the whole point. Fast comes later.
[Memory card: "First 2K". Spark +2. Quest added: "Run 10K".]

## Scene 2 — Padel court (and the gym)
[BEST_FRIEND spinning a padel racket.]
BEST_FRIEND: The founder is alive! You still pitching?
SAYYID: Thinking. Running. Thinking while running.
BEST_FRIEND: Good. Now think about losing. Serve.
[Padel rally: 3 returns, tap A when the ball glows. No score kept.]
EDITH: You lost 6-2. I'm not saying it. I'm displaying it.
BEST_FRIEND: Same time next week? Revenge is healthy.
[Walk past the gym corner.]
GYM_BRO: Bro! Leg day? Every day is leg day if you run.
EDITH: That's not how it works. Don't tell him.
[Memory card: "Padel, 6-2". Spark +1.]

## Scene 3 — Optional Bug: Worth It? (lake track, km 3)
[Sayyid finishes a slow Sunday run with the club. Bubur after.
 His watch screen glitches: "RUN RATING: NOT WORTH IT".]
EDITH: That's not me. Something's crawling in my code.
[A Bug hops off the watch: a tiny critter holding a stopwatch.
 Name card: "WORTH IT?".]

### Micro-puzzle: "Break the Rule" (Break it type, ~20 s)
- Top screen: `worth_it(run) = pace < target_pace`.
- Property claimed: "Every good run is worth_it."
- 4 run tiles: "PB, alone", "Fast, bored", "Slow, with friends, bubur",
  "Fast, phone in hand".
- Player drops "Slow, with friends, bubur": a good run that returns false.
- Wrong tile: function shrugs, Edith hint.
EDITH (hint): Find a good run the function calls bad.
EDITH (hint): Which one would you do again tomorrow?

[Solved. The function rewrites itself: `worth_it(run) = you_want_more(run)`.]
EDITH: Caught. Skill learned: **Not Everything Is Speed**.
SAYYID: Not every good thing shows up in the numbers.
EDITH: Says the man who checks his pace every 200 meters.
[Spark +1. Bug Log: Worth It?.]

## Scene 4 — Game night room
[TV with a football game. Cards on the floor. Snacks everywhere.]
FRIEND_A: Sayyid! Controller's yours. Loser buys martabak.
FRIEND_B: He hasn't played in months. Easy martabak.
[FC mini-match: 30 s, one button shoots. Result does not matter.]
> "Play to win." / "Play to have fun."
  (Play to win.) FRIEND_A: Okay, okay. Running made you scary.
  (Play to have fun.) FRIEND_B: He scored an own goal. Iconic.
[Cards round. [GIRLFRIEND] beats everyone. Twice.]
GIRLFRIEND: You're laughing more lately. Did you notice?
SAYYID: Edith said the same thing. She counts.
GIRLFRIEND: She counts? Okay. I'm not jealous of a watch.
EDITH: She should be a little jealous. I'm very supportive.
GIRLFRIEND: Race is in two weeks, kan? We'll be at km 18.
GIRLFRIEND: That's the hard part. We'll be loud.
[Memory card: "Game Night". Spark +2. Race arch unlocks.]

## Scene 5 — Race day (start arch to finish)
[Start arch. Crowd. Sayyid's bib flaps in the wind.]
EDITH: 21.1 km. You trained for this. I have the graphs.
SAYYID: Any last advice?
EDITH: Yes. I'm going quiet now. Listen to yourself.
[Edith's portrait dims on the bottom screen. First time ever.]

### Pace run: race (rhythm mini-game, ~90 s, 3 stages)
- Stage 1 (km 1–10): easy beat. Crowd cheers.
- Stage 2 (km 11–17): beat gets irregular. Breath bar matters.
- Stage 3 (km 18–21): [GIRLFRIEND], [BEST_FRIEND], friends and the run club
  line the road. Their shouts become the beat. Tap on their voices.
- No fail state. If the player stops, a friend runs beside him for 3 beats.
[km 18. Banner made from a pizza box: "GAS, SAYYID!"]
BEST_FRIEND: GAAAS! Founder legs! Founder legs!
GIRLFRIEND: Three more! You're almost there!
RUN_CLUB_KAK: Slow is the whole point! Now go fast!
[Finish arch. Sayyid crosses. Sits on the curb. Silence. Then laughter.]
SAYYID: I didn't think about work once. Not once.
EDITH: I know. I was quiet. It was very hard for me.
[Memory card: "Finish Line". Spark +3 (meter full, max glow).]

## Scene 6 — Ending hook (home, evening)
[Home. MOTHER at the door, holding an envelope.]
MOTHER: Sayyid! Udah makan? Also, a letter came.
MOTHER: From... the UK? Why is the UK writing to you?
SAYYID: Ma, it's... I'll explain. Probably.
[Read envelope. Only the logo is visible. It glows like the
 noticeboard poster from Chapter 1.]
EDITH: That's the same glow as the poster in Chapter 1.
EDITH: Sorry. "As the poster. Years ago." I'm being normal.
SAYYID: I applied as a maybe. I forgot I applied.
EDITH: You didn't forget. You were scared it'd say yes.
> "Open it." / "Not yet..."
  (Open it.) EDITH: Not here. Open it where it all started.
  (Not yet...) EDITH: Fair. Same answer as Chapter 1. Classic you.
[Fade to title card: CHAPTER 7 — WHAT'S NEXT?]

## MVP checklist (for Engineer)
- 1 map, 4 zones (Lake Track, Padel + Gym, Game Night Room, Race Arch) + Home door.
- NPCs: RUN_CLUB_KAK, BEST_FRIEND, GYM_BRO, FRIEND_A, FRIEND_B, GIRLFRIEND, MOTHER.
- Pace run mini-game (tap on beat, breath bar, no fail), used twice (2K, race).
- Padel rally + FC mini-match: one-button, results cosmetic.
- 1 optional Bug (Worth It?), 1 Break it micro-puzzle, 2 choices.
- 4 Memory cards (First 2K, Padel 6-2, Game Night, Finish Line). Spark ends full.
- Edith portrait "dimmed" state during the race.
- Flags: `ran_2k`, `bug_worth_it_caught`, `game_night_answer`, `race_finished`,
  `letter_answer`.
