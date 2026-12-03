# Planet Earth v2.0 Patch Notes

Entry for `u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c` ($2, top 3 paid).

## Final line (122 characters, 123 bytes with trailing newline; gate 1–180)

> Deprecated: the 24-hour day. Users reported insufficient time; a 25-hour day ships in v2.1, pending approval from physics.

## Why this line

- One concrete changelog item: deprecating the 24-hour day.
- One specific detail: a 25-hour day shipping in v2.1.
- The turn lands in the final clause ("pending approval from physics") — the
  joke is the approval process, not the complaint.
- It recasts a true, mildly annoying fact (there is never enough time in a
  day) as a software change, in a straight engineer's voice.

## Candidates considered and rejected

- "Known issue: Mondays still occur weekly. A fix has been scheduled for Q3
  2027 and will almost certainly slip." — strong dry turn, but Monday-hate is
  a well-worn trope; the physics-approval twist is more original.
- "Fixed: rain now falls down in 98% of regions; the remaining 2% are under
  investigation and should not be stood under." — concrete numbers, but the
  punchline is a safety warning rather than a surprising idea.
- "Regression: the sun now sets at 5 p.m. in winter. This was not in the
  release notes and nobody on the team will own it." — good changelog voice,
  but the observation is seasonal and the turn is weaker.

## Verification

- `main.ts` writes the literal string to `/output/entry.txt` (UTF-8, 123
  characters + newline), removes any stale `entry.txt` first, and is
  deterministic (2 runs byte-identical, no clock or network reads).
- Repo: `dhebagus/earth-patch-notes-entry` (public). Kit init ran from inside
  the entry dir; anchor `be50386a` (drand round 34502326).
