# Teacher guidance project: what worked, what didn't

Goal: for any subject and chapter, the teacher picks a lesson and gets a 40-minute class guide
(Patrick Winston style) that a Tamil-first, English-medium student from a small TN town follows.
First output: CBSE Class 9 Maths, Chapter 11 (Surface Areas and Volumes) at `web/chapter-11.html`,
published at https://claude.ai/artifact/Db6F5n2zbwsPcSeQgJuC17 (private).

## The student we write for (owner's words, 2026-10-25)
Knows Tamil, primary language Tamil, studies in English medium, small town in Tamil Nadu, meeting the
chapter for the first time. Exact persona text used for scoring: `eval/persona.txt`.

## Owner's rules (each one came from a correction)
1. **Write for that one student, not a generic class.** v1 used formal textbook Tamil and foreign
   examples (cake, factory, Archimedes' grave); the owner called it "worst, no one will listen".
2. **No props, ever.** Classrooms have only chalk and a board. Every step = what to SAY, what to
   WRITE on the board, and a THINK question. Street objects (sundal cone, pambaram, laddu, coconut
   shell, bucket) stay, but only as "imagine" pictures drawn on the board.
3. **Questions must not have a lazy literal answer.** "எவ்வளவு பேப்பர் ஆகும்?" got "100 பேப்பர்".
   Ask for the measured thing (cm² for ONE cone), and say why it matters (too small won't close,
   too big wastes paper).
4. Tamil and English: speak classroom Tamil-English mix (Tamil sentences, English maths words);
   English only for formulas and exam words. The Tamil is written by Claude and still needs a
   Tamil teacher's read.

## What worked
- **Classroom Tamil-English mix** ("இந்த shape-க்கு English-ல cone, தமிழ்ல கூம்பு"), short lines.
- **Real numbers before the formula** (r = 3, l = 10 → ≈ 94 cm², then πrl). jevx had called the
  symbol-only formula steps "abstract".
- **Talking book examples line by line** with the class answering each step ("r எவ்வளவு? (7)"),
  instead of "do Example 1 together" (jevx called those "instruction, not explanation").
- **Reasoning steps in place of activities**: why 4 circles = Archimedes' tin (2πr × 2r);
  why ⅓ = the cone narrows to a point.
- **"ஏன்?" after every answer**, so either/or questions can't be guessed.
- Page structure: lesson picker, language toggle (Tamil + English default / English only),
  40-minute timer that highlights the current step, a words strip, student questions in the way
  he would actually ask them ("சார், l-ம் h-ம் ஒண்ணுதானே?").

- **5 MCQs per section** (added 2026-10-25): new numbers, not the book's examples; every wrong
  option is a real student mistake (TSA for CSA, πrh, r² for r³, d used as r, ½ for ⅓, area given
  as a volume); tap an option to see the reason. Teacher writes it on the board, gives 30 s,
  takes a show of hands, then asks "ஏன்?". Answers checked by computing them in node.

## What did not work
- v1: formal Tamil, long sentences, foreign examples, prop-based activities.
- jevx scores on a written script plateau: understanding avg 0.33 → 0.42 → 0.46 → 0.43 (no props),
  interest 0.43 → 0.63, never a confident "yes". It can't see the board or the class.
- jevx broad "could he give a lazy answer?" question flagged all 29 steps (even the one it had just
  cleared): useless. **Narrow two-option checks worked**: comparing old vs new wording of one line
  (size-clarity 0.21 → 0.91).
- ncert.nic.in is unreachable from this network: download NCERT PDFs via the Wayback Machine
  (`https://web.archive.org/web/2025id_/<url>`; find files with the CDX API). Archive.org rate-limits
  after ~20 files (the lab manual is still only 1 of 8 parts). cbseacademic.nic.in works directly.

## How to make the next chapter quickly
1. Read the chapter PDF in `books/raw/ncert-maths-9-textbook/iemh1NN.pdf` (sections, examples,
   summary) and copy the numbers from the book's own examples.
2. Copy `web/chapter-11.html` and replace the `L` data (one object per section; each step has
   `ta`, `say`, `board`, `tAsk`, `ask`, optional `tNear`/`near` for the common mistake).
3. Per lesson: promise (no lazy answer) → name the parts on the board → picture → numbers → formula
   → common mistake → book examples spoken line by line → questions → close with board summary,
   homework, exit question.
4. Score with jevx (the key comes through sec):
   `sec run TYPESAFE_API_KEY -- jevx ask --states eval/<v>-steps.jsonl --context @eval/persona.txt --noul get="..." --noul hook="..." --raw`
   Use `--raw` (the table breaks on multi-line board text). Trust narrow A-vs-B checks over broad ones.
5. The real test is one class with one such student. Ask the owner which lines lost him.

## Sources downloaded (in `books/`)
NCERT Class 9 Maths textbook (ch 1–12), NCERT Exemplar (17 PDFs), CBSE Maths syllabus 2025-26
and 2026-27, CBSE Class IX maths lab guidelines. Prescribed books per the 2026-27 syllabus:
NCERT Textbook, Lab Manual, Exemplar.
