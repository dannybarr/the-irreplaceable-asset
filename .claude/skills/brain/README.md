# brain — frontier reasoning protocol as a skill

Standing orders that force frontier-grade discipline on every answer: intent-reading, decomposition, effort placement, fact re-derivation, confidence labels, self-attack, completeness checks, honest "I don't know", verdict-first delivery, a fake-competence sweep, and a hard final gate before anything is sent.

The protocol lives in `SKILL.md`. It is written in second person as executable trigger→action orders, with one worked example per section and the named failure each procedure prevents.

## Install

**Per-project (this repo):** already installed — it lives at `.claude/skills/brain/`. Any Claude Code session in this repo can invoke it.

**Global (every project, every session):** copy the folder to your personal skills directory:

```bash
mkdir -p ~/.claude/skills
cp -r .claude/skills/brain ~/.claude/skills/brain
```

## Use

- **On demand:** type `/brain` at the start of a session (or before a high-stakes task) to load the protocol into context.
- **Always-on for a repo:** add this line to the repo's `CLAUDE.md`:

  > At the start of every session, load and follow the `brain` skill. Run its Final Gate on every answer before sending.

- **Always-on everywhere:** put the same line in `~/.claude/CLAUDE.md`.

## What it is and isn't

It cannot make a smaller model *know* more. It makes any model — including a frontier one — *check* more: every number re-derived, every claim labeled, every conclusion attacked, every multi-part request walked item by item, and nothing sent that fails the gate. Most of the quality gap between a good answer and a frontier answer is discipline, and discipline is transferable. This is that transfer.
