// Checks every site/data/<subject>/chNN.json against the lesson contract in BRIEF.md.
// Usage: node validate.cjs            (all chapters)   node validate.cjs maths 12   (one chapter)
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "site", "data");
const [onlySubj, onlyCh] = process.argv.slice(2);
let bad = 0;
const fail = (f, m) => { bad++; console.log(`FAIL ${f}: ${m}`); };
const str = v => typeof v === "string" && v.trim().length > 0;
const propWords = /(hold up|pour|cut the|bring to class|visualiser|scissors|கத்தரி|உயர்த்தி|கொட்டுங்க)/i;

for (const subj of fs.readdirSync(root).filter(d => fs.statSync(path.join(root, d)).isDirectory())) {
  if (onlySubj && subj !== onlySubj) continue;
  const index = JSON.parse(fs.readFileSync(path.join(root, subj, "index.json"), "utf8"));
  for (const c of index.chapters) {
    const file = path.join(root, subj, `ch${String(c.n).padStart(2, "0")}.json`);
    if (onlyCh && c.n !== +onlyCh) continue;
    if (!fs.existsSync(file)) { if (c.ready) fail(file, "index says ready but file is missing"); continue; }
    if (!c.ready) console.log(`NOTE ${subj} ch${c.n}: file exists but index.json has ready:false`);
    let d; try { d = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { fail(file, "not valid JSON: " + e.message); continue; }
    if (d.chapter !== c.n) fail(file, `chapter is ${d.chapter}, expected ${c.n}`);
    if (!Array.isArray(d.words) || d.words.length < 6) fail(file, "needs at least 6 words [english, tamil]");
    if (!Array.isArray(d.lessons) || !d.lessons.length) { fail(file, "no lessons"); continue; }
    const ids = new Set();
    for (const l of d.lessons) {
      const f = `${subj} ch${c.n} lesson ${l.id}`;
      if (ids.has(l.id)) fail(f, "duplicate lesson id"); ids.add(l.id);
      for (const k of ["id", "short", "title", "tTitle", "promise", "tPromise"]) if (!str(l[k])) fail(f, `missing ${k}`);
      const mins = (l.steps || []).reduce((a, s) => a + (s.m || 0), 0);
      if (mins > 40 || mins < 34) fail(f, `steps add up to ${mins} min (want 34-40; the last step runs to 40)`);
      (l.steps || []).forEach((s, i) => {
        const g = `${f} step ${i + 1} (${s.tag})`;
        const need = str(s.tNear) ? ["tag", "tNear", "near", "board", "tAsk", "ask"] : ["tag", "ta", "say", "board", "tAsk", "ask"];
        for (const k of need) if (!str(s[k])) fail(g, `missing ${k}`);
        if (propWords.test((s.ta || "") + (s.say || "") + (s.do || ""))) console.log(`WARN ${g}: mentions a prop; fine only if students just imagine it`);
      });
      if (!(l.steps || []).some(s => str(s.tNear))) fail(f, "needs one common-mistake step (tNear/near)");
      if (!Array.isArray(l.qa) || l.qa.length < 3) fail(f, "needs at least 3 student questions");
      (l.qa || []).forEach((q, i) => { if (!Array.isArray(q) || q.length !== 4 || !q.every(str)) fail(f, `qa ${i + 1} must be [ta q, en q, ta answer, en answer]`); });
      const mcq = l.mcq || [];
      if (mcq.length < 10) fail(f, `has ${mcq.length} MCQs, needs 10`);
      mcq.forEach((q, i) => {
        const g = `${f} mcq ${i + 1}`;
        if (!Array.isArray(q) || q.length !== 6) return fail(g, "must be [ta q, en q, [4 options], correct index, ta why, en why]");
        const [tq, eq, opts, a, tw, ew] = q;
        if (![tq, eq, tw, ew].every(str)) fail(g, "empty text");
        if (!Array.isArray(opts) || opts.length !== 4 || !opts.every(str)) fail(g, "needs exactly 4 non-empty options");
        else if (new Set(opts.map(o => o.trim())).size !== 4) fail(g, "options repeat");
        if (!Number.isInteger(a) || a < 0 || a > 3) fail(g, "correct index must be 0-3");
      });
      const pos = mcq.map(q => q[3]);
      if (mcq.length >= 8 && new Set(pos).size < 3) fail(f, "correct answers sit in fewer than 3 positions; spread them over A-D");
    }
  }
}
console.log(bad ? `\n${bad} problem(s)` : "all chapters pass");
process.exit(bad ? 1 : 0);
