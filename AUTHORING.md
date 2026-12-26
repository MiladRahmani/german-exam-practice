# Writing a practice test

One file per test: `tests/<id>.js`, containing `registerTest({ ... });` with **strict JSON** inside.
`js/blueprint.js` defines the parts, counts, instructions and marking. Do not repeat the standard instructions in the test.
Check with `node tools/validate.mjs <id>`.

## Rules for content

- **Original only.** Never copy or closely paraphrase a published exam, model paper, textbook or website. Invent people, firms and events. Do not name real companies or brands.
- Correct, natural, current German (Germany standard, new spelling, ß/ä/ö/ü, German quotes „…“). Use `\"` only where JSON needs it.
- Stay on the level. A1: present tense, modal verbs, simple perfect at most, very short sentences. A2: perfect, war/hatte, weil/dass/wenn. B1: subordinate clauses, Präteritum, Konjunktiv II, everyday abstract topics. B2: complex, argued, nominal style in moderation.
- **Exactly one defensible answer per item.** Every wrong option must be clearly contradicted or unsupported by the text, yet plausible because the text mentions something related. An item must not be answerable without the text.
- Paraphrase in the question. Do not lift the key sentence word for word.
- Items follow the order of the text (except matching parts). Spread the correct answers over a/b/c and richtig/falsch.
- "No match" items (0 / x) must fail each option for a concrete reason. Every matching situation needs a condition that rules out the near misses.
- Richtig/falsch at A1–B1 is decided by the text, never by "not mentioned" ambiguity.
- Numbers, prices, dates and weekdays must be consistent within a text.
- `why`: one short English sentence giving the evidence, quoting the German words that decide it.

## Shape

```json
{ "id": "a1-01", "level": "A1", "format": "A1", "title": "German title (2-4 words)", "summary": "English, one line: the situations covered",
  "lesen": { "parts": [ PART, ... ] }, "hoeren": { "parts": [ PART, ... ] },
  "schreiben": { "tasks": [ TASK, ... ] }, "sprechen": { "tasks": [ TASK, ... ] } }
```

PART: `{ "context": "Sie lesen ... (German, one sentence; optional at A1)", "options": [OPTION], "example": {"q": "...", "answer": "d"}, "blocks": [BLOCK] }`
(`options` and `example` only where the blueprint says so.)

BLOCK (reading): `{ "texts": [ { "title": "optional", "body": "text, \n\n between paragraphs, \n for lines" } ], "items": [ITEM] }`
BLOCK (listening): `{ "audio": { "scene": "Am Bahnhof (short, shown to the candidate, must not give the answer away)", "lines": [ { "s": "Frau Berger", "v": "f1", "t": "spoken text" } ] }, "items": [ITEM] }`
Voices: `f1` `f2` female, `m1` `m2` male. One speaker keeps one voice. The text is read by speech synthesis: no brackets, abbreviations, emojis or symbols; write "zum Beispiel", "Euro", "Uhr". Spell phone numbers as groups of digits with spaces and commas.

ITEM: `{ "type": "rf", "q": "...", "answer": true, "why": "..." }`, `{ "type": "mc", "q": "...", "options": ["..."], "answer": 0, "why": "..." }` (index, no a/b/c prefix), `{ "type": "match", "q": "...", "answer": "c", "why": "..." }`
For Ja/Nein parts use `rf` (true = Ja). For `mix` parts each block has two items: first `rf`, then `mc`.
OPTION: `{ "key": "a", "title": "short", "text": "longer, optional", "icon": "one emoji, optional" }`

Gap parts: put `[[1]]` … `[[n]]` in the text body in order; items are in the same order and may omit `q`. No blank answers fit two gaps, check every remaining option in every gap.

TASK (form, A1 writing 1): `{ "prompt": "German instruction", "story": "text with the facts", "fields": [ {"label": "Familienname", "value": "Kadić"}, {"label": "Vorname", "answer": ["Mina"]} ] }` with exactly 5 blanks; `answer` lists every acceptable spelling.
TASK (text): `{ "prompt": "situation in German", "points": ["Inhaltspunkt", ...], "quote": "forum post or letter to answer (where needed)", "model": "model answer on level, within the word limit" }`
TASK (speak): `{ "prompt": "...", "cards": ["short cue", ...], "points": [...], "themes": [ {"title": "...", "points": [...]} ], "phrases": ["useful chunk", ...], "model": "sample answer or dialogue (A: … \n B: …)" }` — use the fields the part needs.

## Part by part

**A1** Hören 1: six short dialogues (40-60 words), options are short, give each an `icon`-free text of 1-4 words. Hören 2: four announcements (25-45 words). Hören 3: five phone messages (30-50 words). Lesen 1: two short emails/notes (45-70 words each; 2+3 items). Lesen 2: five blocks, each with a situation as `q` and TWO texts (website/ad boxes, title + 10-25 words); options are the two titles. Lesen 3: five signs/notices (12-30 words). Schreiben 1: form. Schreiben 2: 3 points, ~30 words. Sprechen 1: cards Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby? and a follow-up (spell a word, say a number) in `prompt`; Sprechen 2: `themes` with two topics and six word cards each in `points`; Sprechen 3: six `cards` with objects/situations for requests.
**A2** Lesen 1: newspaper article 180-230 words about a person or event. Lesen 2: board (department store, hospital, programme) with floors/rooms as lines; one body; the third option is always „anderer Stock/Tag/…“ style. Lesen 3: email 180-230 words. Lesen 4: six ads (20-30 words), example uses one, four match, one item is x. Hören 1: five messages/announcements (45-70 words). Hören 2: one conversation (200-260 words), five items are days or people, nine options with `icon` + 1-3 word `title`. Hören 3: five dialogues (50-70 words). Hören 4: interview (280-350 words), five Ja/Nein. Sprechen 1: four `cards` with question words/topics; Sprechen 2: one question in `prompt` and four `points`; Sprechen 3: planning task, `points` hold two calendars/diaries (A and B) with times so that exactly one slot fits.
**B1** Lesen 1: blog/email 260-330 words. Lesen 2: two press articles 180-230 words, 3 items each: one gist item and two detail items. Lesen 3: ten ads (20-30 words), seven people with one shared aim; six match, one is 0. Lesen 4: `context` gives the debate question (e.g. „Ist die Person für ein Verbot?“); seven reader comments (45-65 words, `title` = name, age, town), one item each with `q` = the name. Lesen 5: house rules/regulations 200-260 words with sub-headings. Hören 1: five announcements/messages (60-90 words). Hören 2: guided tour or talk, one speaker (300-380 words). Hören 3: informal chat of two people (380-460 words). Hören 4: radio discussion, moderator and two guests (450-550 words), `options` are the three people; every statement is clearly made by one person. Schreiben 2: `quote` = short forum post. Schreiben 3: formal message. Sprechen 1: 4 `points`; Sprechen 2: two themes with 5 points each (own experience, situation in home country, pros and cons with opinion, closing): fixed slide sequence; Sprechen 3: `points` with feedback and questions a partner might ask.
**B2** Lesen 1: four forum posts (110-130 words each) in `options` (`title` = name); nine „Wer …?“ questions; put one block with items only. Lesen 2: article 260-330 words with six gaps [[1]]-[[6]] in `blocks[0].texts`; eight sentences as `options` text. Links through connectors, pronouns and content must make each gap unique. Lesen 3: article 380-450 words. Lesen 4: eight opinions (45-60 words) as `options`; items `q` are short headings; one is the example, one opinion is left over. Lesen 5: regulations; `options` are eight headings (title only); three paragraphs are the `q` of three items (45-70 words each), example `q` is a further paragraph. Hören 1: five situations (80-110 words). Hören 2: interview with a researcher (500-600 words). Hören 3: moderator and two guests (450-550 words). Hören 4: talk (550-650 words), one speaker. Schreiben 1: 4 points. Schreiben 2: 4 points, work or study context. Sprechen 1: two themes with 3 points (describe several alternatives; describe one in detail; pros, cons, evaluation). Sprechen 2: question in `prompt`, 4 `points` as cues.
**B1T** (telc style) Lesen 1: five short press texts (60-80 words) as the `q` of the items, ten headings as options. Lesen 2: article 300-360 words, five items. Lesen 3: ten situations, twelve ads (20-30 words), one to three items x. Sprachbausteine 1: informal email with ten gaps (grammar: endings, prepositions, connectors, verb forms), items without `q`. Sprachbausteine 2: formal letter with ten gaps, fifteen words. Hören 1: five people give their view on one topic (50-70 words each). Hören 2: interview or conversation (550-650 words), ten items. Hören 3: five announcements/messages (45-70 words). Schreiben: `quote` = an email (90-120 words) to answer, 4 points. Sprechen 1: `cards` with topics; Sprechen 2: `quote` = a short opinion text or simple figures as sentences; Sprechen 3: planning task with `points`.
**B2T** (telc style) Lesen 1: five press texts (120-150 words) as the `q` of the items, ten headings as options; two or three wrong headings pick up words from the texts. Lesen 2: argued article 400-480 words, five items. Lesen 3: ten situations ("Ein Freund möchte …"), twelve info texts (35-50 words), one to three items x. Sprachbausteine 1: informal email (160-200 words) with ten gaps: connectors, pronouns, prepositions, verb forms, Konjunktiv. Sprachbausteine 2: factual press text (180-220 words) with ten gaps, fifteen words (options have only `title`). Hören 1: radio news, five items (50-65 words each, one block per item, one newsreader). Hören 2: interview with one expert or practitioner (700-850 words), ten items. Hören 3: five announcements/ads/tips (50-75 words). Schreiben: `quote` = an advertisement, `prompt` = the situation (request for information or complaint), 4 points of which three are needed. Sprechen 1: two `themes` with 4 cue points each; Sprechen 2: `quote` = short press text with two sides (150-190 words), 4 `points` as cues; Sprechen 3: planning task with 4-6 `points`. Follow the telc exam's published structure only; never its texts.
