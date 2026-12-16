# Chapter 2 — Feedback Loop

> First job at [COMPANY_1]: a CRM with a sentiment module. New mechanic: *Sort*.
> Format: `SPEAKER: line` = one DS text box (max ~60 chars). `>` = player choice.
> `[...]` = stage direction / trigger. All real people are placeholders.

## Map: "[COMPANY_1] + Feelings Town" (one map, 4 zones)
```
+-------------------------------------------+
|  ROOFTOP (rest stop)     [COWORKER]        |
|      (bench, city view)                    |
|                                           |
|  DEV FLOOR  ---- glass door ----  MEETING |
|   [MENTOR_1]  (Sayyid's desk)      [PM]   |
|                                           |
|  LOBBY  (badge gate, plant that is fake)   |
|      [SECURITY]                            |
|                                           |
|  FEELINGS TOWN (the client's users)        |
|   [TOKO_OWNER] [GRUMPY_UNCLE] [TEEN]       |
|        (mood fountain flickers)  (*)       |
+-------------------------------------------+
```
- Start: Lobby, first day, 08:55. Edith is on the work laptop now.
- Feelings Town: NPCs show mood bubbles above their heads (green/red/grey).
- Bug location: the mood fountain in Feelings Town (Bug: **Sarcasm**).

## Scene 1 — First day (lobby)
[Sayyid at the badge gate. It beeps red. Twice.]
SECURITY: New? Badge goes chip-side up, Mas.
SAYYID: ...Right. Chip-side up. I study computer science, Pak.
SECURITY: Everyone says that on day one.
[Gate opens. Bottom screen flickers.]
EDITH: Good news. I'm installed on your work laptop.
EDITH: Bad news. IT doesn't know. Let's keep it that way.
SAYYID: Edith, that's literally a security violation.
EDITH: I'm a feature. Undocumented, but a feature.
[Quest added: "Find your desk."]

## Scene 2 — Standup (dev floor + meeting room)
[MENTOR_1 waves from a desk covered in sticky notes.]
MENTOR_1: You're the new one? Santai aja. First week is reading.
MENTOR_1: Second week, you break staging. Tradition.
EDITH: I like him. He has realistic expectations.
[Meeting room. PM at a whiteboard that says "SENTIMENT v1".]
PM: Quick standup. Fifteen minutes. Ten if we're brave.
PM: Sayyid, you own the sentiment module now.
PM: Users write feedback. We tag it: happy, angry, neutral.
PM: Right now the tagger thinks everyone is happy.
SAYYID: Everyone? Even the one-star reviews?
PM: Especially those. Go visit Feelings Town. Meet them.
[Quest added: "Why is everyone 'happy'?"]
EDITH: "Ten if we're brave." Standup lasted 34 minutes.
EDITH: I'm not judging. I'm logging.

## Scene 3 — Feelings Town (talk round)
[All mood bubbles are green, even over clearly angry faces.]
GRUMPY_UNCLE: Three days I waited for a reply. THREE.
GRUMPY_UNCLE: And the app says I'm "satisfied"?!
TEEN: The update is fine I guess. The new icon is cringe.
TEEN: Write that down. Cringe. That's real feedback.
TOKO_OWNER: Nak, I sell kerupuk. I wrote one small complaint.
TOKO_OWNER: Nobody answered. Maybe nobody reads these.
> "Somebody will." / "I'll read it myself."
  (Somebody will.) TOKO_OWNER: Hm. "Somebody." Okay.
  (I'll read it myself.) TOKO_OWNER: Janji, ya? I'll remember.
EDITH: The fountain. It's spraying green over everyone.
EDITH: Something in there is lying. Professionally.

## Scene 4 — Bug catch (mood fountain)
[Walk into the fountain. A Bug pops out: a small critter
 with a smile painted on a frowning face. Name card: "SARCASM".]
EDITH: A Bug that says the opposite of what it means.
EDITH: Ah. So it's basically me. Be gentle.

### Micro-puzzle: "Read the Room" (Sort type, ~25 s)
- 6 feedback cards fall from the fountain. 3 bins: HAPPY / ANGRY / NEUTRAL.
- Cards: "Love it!!", "Still waiting. Day 3.", "It's an app.",
  "Wow. Great update. Lost all my data.", "Fast reply, makasih!", "Icon changed."
- The sarcastic card ("Wow. Great update...") belongs in ANGRY.
- Wrong bin: card bounces back, Edith hint. No fail state.
EDITH (hint): "Great" and "lost all my data" can't both be happy.
EDITH (hint): Read the whole sentence. Not just the nice words.

[Solved. Mood bubbles turn their true colors. Red, grey, some green.]
EDITH: Caught. Skill learned: **Read Between the Lines**.
SAYYID: Turns out people rarely say what they mean. Same.
EDITH: Wow. Great insight. Love it. (That was sarcasm. Tag it.)
[Spark +1. Bug Log: Sarcasm.]

## Scene 5 — Rooftop (rest stop)
[COWORKER on the bench with two bungkus nasi.]
COWORKER: You eat yet? Or are you one of those people?
> "Let's eat." / "I'll eat at my desk."
  (Let's eat.) COWORKER: Good. Rule one here: lunch is sacred.
  (Let's eat.) [Spark +1. Flag: `lunch_with_team`.]
  (I'll eat at my desk.) COWORKER: Okay, hero. Desk lunch it is.
  (I'll eat at my desk.) [Spark -1.]
  (I'll eat at my desk.) EDITH: Your keyboard is now 8% sambal.
COWORKER: First job, ya? You'll ship a lot here.
COWORKER: Just remember to look up sometimes. Nice view.
EDITH: He's right. Look. The city. Mostly traffic. Still nice.

## Scene 6 — Ship it (dev floor, night) + ending hook
[Dev floor, lights half off. Sayyid at his desk.]
SAYYID: Okay. Merge. Deploy. Please don't break.
EDITH: Deployed. Zero errors. One warning. Ignoring it.
MENTOR_1: Ayo pulang, Sayyid. The code will still be here.
MENTOR_1: Good work on the tagger. Really.
[Phone buzzes. Bottom screen: a new piece of feedback, tagged ANGRY,
 then a reply from support, then a new one tagged HAPPY.]
TOKO_OWNER (review): Someone finally answered my complaint.
TOKO_OWNER (review): Small shop, small problem. Still. Makasih.
SAYYID: ...That's the kerupuk lady.
EDITH: Your tagger flagged her. Support saw it. They replied.
EDITH: Your code read her, Sayyid. A real person.
SAYYID: I thought I was just moving words into boxes.
EDITH: The boxes have people in them. Turns out.
[Memory card: "Someone Read It". Spark +2.]
[Months pass: desk plant grows, sticky notes multiply.]
EDITH: New email. Another company. They have a warehouse.
EDITH: "We need someone who can find things." Relatable.
> "Tell me more." / "I'm happy here."
  (Tell me more.) EDITH: Boxes. Thousands. Some of them lie.
  (I'm happy here.) EDITH: You are. Read it anyway. Humor me.
[Fade to title card: CHAPTER 3 — WAREHOUSE OF EVERYTHING.]

## MVP checklist (for Engineer)
- 1 map, 4 zones (Lobby, Dev Floor + Meeting, Rooftop, Feelings Town).
- NPCs: SECURITY, MENTOR_1, PM, COWORKER, GRUMPY_UNCLE, TEEN, TOKO_OWNER.
- Mood bubbles over Feelings Town NPCs (green/red/grey), all green until Bug caught.
- 1 quest, 1 Bug (Sarcasm), 1 Sort micro-puzzle (6 cards, 3 bins), 3 choices.
- 1 Memory card ("Someone Read It"). Spark: +1 bug, +/-1 lunch, +2 ending.
- Flags: `toko_promise`, `bug_sarcasm_caught`, `lunch_with_team`, `warehouse_answer`.
