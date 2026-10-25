# Brief: CBSE Class 9 Maths lesson guides, Chapter 11 to the end of the book

Project folder: `~/muthu/gitworkspace/personal/shreevarsshan/teacherguidanceproject`
Live site: https://shreevarsshan9th.muthuishere.site (Cloudflare Pages project `shreevarsshan9th`;
fallback https://shreevarsshan9th.pages.dev). Subject: Mathematics.

**CHANGED 2026-10-25: the owner chose the NEW 2026-27 book, NCERT Ganita Manjari Part II.**
Chapters on the site: **11 to 14 only** (do not add 1 to 10). The old-book Statistics chapter is out.
Source PDFs: `books/raw/ganita-manjari-part2/iemh2dd/` (iemh203 = ch 11 ... iemh206 = ch 14).

| Ch | Title | PDF | Sections |
|---|---|---|---|
| 11 | The World of Algorithms | iemh203.pdf (14 pp) | 11.1 Adding Numbers, 11.2 Greatest Common Divisor, 11.3 Data Structures |
| 12 | Quadrilaterals | iemh204.pdf (34 pp) | 12.1 What is a Quadrilateral, 12.2 Parallelograms, 12.3 Applications, 12.4 Tiling with any 4-gon |
| 13 | Two Variables, One Line | iemh205.pdf (38 pp) | 13.1 Linear equations, 13.2 Solutions, 13.3 Slope-intercept form, 13.4 Pairs, 13.5 Solving pairs |
| 14 | Math of Space: Surface Area and Volume | iemh206.pdf (42 pp) | 14.1 Cuboids and Cubes, 14.2 Cylinder, 14.3 Cones, 14.4 Pyramids, 14.5 Spheres and Hemispheres, 14.6 Around Us |

Read first: `LESSONS.md` (what worked and what the owner rejected) and `site/data/maths/ch14.json`
(the finished example of the format; written against the OLD book).

## The work
1. **Chapters 11, 12, 13**: write `site/data/maths/ch11.json`, `ch12.json`, `ch13.json`, one 40-minute
   lesson per teachable part (you choose the split; a long section can take two lessons). Use the
   book's own examples and "Exercise Set" numbers.
2. **Chapter 14**: `ch14.json` has 4 lessons on cones and spheres from the old book. Re-base it on
   iemh206.pdf: add lessons for 14.1 Cuboids and Cubes, 14.2 Cylinder, 14.4 Pyramids and 14.6, keep and
   adapt the cone and sphere lessons, and fix every example and exercise reference to the new book.
3. **10 MCQs per lesson**, every chapter. In ch14, keep the existing 5 per lesson and add 5.
4. When a chapter passes the gate, set `"ready": true` for it in `site/data/maths/index.json`.
   Write chapters one at a time (11 first) so each can ship as soon as it passes.

Use OpenCode, Codex or Antigravity (subscription CLIs, $0); your choice. Use a different model
family for the blind answer check than the one that wrote the question.

## The student (write for him, nobody else)
A 14-year-old boy in Class 9 at an English-medium school in a small town in Tamil Nadu. Tamil is
his home language; he reads English slowly and thinks in Tamil. He is meeting this chapter for the
first time. Full text: `eval/persona.txt`.

## Rules from the owner (each came from a rejected draft)
- **Classroom Tamil-English mix**: Tamil sentences, English maths words, short lines. Example:
  "இந்த shape-க்கு English-ல cone, தமிழ்ல கூம்பு." No formal textbook Tamil, no foreign examples.
- **No props ever.** Only chalk and a board. Every step has what to SAY, what to WRITE on the
  board, and a THINK question. Objects from his street (marks list, cricket scores, ration shop,
  rainfall, bus timings, mobile recharge) appear only as pictures he imagines or data on the board.
- **No question with a lazy literal answer.** "How much paper?" got "100 papers". Ask for the
  measured thing and say why it matters.
- **Real numbers before the formula or rule**, then the general version.
- **Book examples are talked through line by line** with the class answering each step, not "do
  Example 1 together".
- Each lesson: promise in minute 1 → name the parts on the board → picture → numbers → rule →
  one common mistake (the wrong way that looks right) → book examples → questions → close with a
  board summary, homework from the exercise, and an exit question.

## MCQ rules
- New numbers, not the book's own examples.
- Exactly 4 options; every wrong option is a mistake students really make (name it in the "why").
- Spread the correct answers over A to D.
- Compute every answer in code (node or python) before writing it. Then run a blind check on a
  different model: give it the question and options without the answer, and compare.
- The "why" explains the correct answer and names the trap in the main wrong option.

## Data contract (`chNN.json`)
```json
{ "subject": "maths", "chapter": 12, "title": "Statistics", "tTitle": "புள்ளியியல்",
  "words": [["Frequency", "நிகழ்வெண் · எத்தனை தடவை"], ...],             // 6 to 10
  "lessons": [{
    "id": "12.1a", "short": "12.1 Bar graph", "title": "...", "tTitle": "...",
    "promise": "...", "tPromise": "...",
    "steps": [ { "m": 3, "tag": "Promise", "ta": "...", "say": "...", "board": "...", "tAsk": "...", "ask": "..." },
               { "m": 4, "tag": "The common mistake", "tNear": "...", "near": "...", "board": "...", "tAsk": "...", "ask": "..." } ],
    "qa":  [["ta question", "en question", "ta answer", "en answer"], ...],   // 3 or more
    "mcq": [["ta q", "en q", ["A", "B", "C", "D"], 1, "ta why", "en why"], ...] // 10
  }] }
```
`ta` = what the teacher says (Tamil-English mix), `say` = the same in plain English. Step minutes add
up to 34 to 40; the last step runs to minute 40. `board` is plain text in a monospace box (use `\n`).

## Gate (all must pass before you hand back)
1. `node validate.cjs maths` prints "all chapters pass". Check every WARN line by hand.
2. Every MCQ answer is computed in code and the blind check agrees. List any disagreement.
3. Optional score with jevx (key through sec):
   `sec run TYPESAFE_API_KEY -- jevx ask --states <steps.jsonl> --context @eval/persona.txt --noul get="Would this student fully understand what the teacher says and writes here, on first hearing?" --raw`
   Chapter 11 averaged 0.43 on this. Trust narrow old-vs-new comparisons more than broad checks.
4. Deploy: `sec run CLOUDFLARE_ALLPURPOSE_TOKEN,CLOUDFLARE_ACCOUNT_ID -- ./deploy.sh`

## Hand-back
Message the session `shreevarsshan-19` with: lessons written for ch12 (ids and titles), MCQ
count per lesson, validate output, blind-check disagreements, the CLI and models used, and the
deploy URL.
