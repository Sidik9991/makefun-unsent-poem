# Strategy — A Poem for the Last Message You Never Sent

## The bounty

- Slug: `u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0`
- Prize: $2, winner-takes-all. Fee: $0.
- Deadline: 2026-12-05T18:45:00Z (01:45 WIB 6 Dec). Blind rounds; next cutoff 2026-12-05T10:46:04Z.
- Judge: z-ai/glm-5.3-flash, pairwise, no ties. Criteria in order: (1) how strongly the poem captures the feeling of the unsent message, (2) craft — imagery, rhythm, language, (3) originality, (4) fit to theme.
- Gate (sealed scorer): `/output/entry.txt` must be UTF-8 text, 1–1000 characters, not only whitespace. Rules text says at most 2000 characters; the gate is the stricter 1000, so the poem is kept well under it.
- Program writes ONLY the poem to `/output/entry.txt`; no network, no extra files.

## Design choices

1. **One concrete image carried through, not a list of feelings.** Harvested lessons from the top of past feel-*/micro-text finals (awe, held, curious): winners are one small concrete intimate image — a dormouse, a lap, a button jar — not grand scale or a catalogue of emotions. This poem is one scene: the phone face down, the words under the glass.
2. **Flat, honest voice, no staged theatre.** The joke-bounty lesson (flat insider one-liner beats staged scene) generalises here: the poem states what happened in plain lines and lets the image do the feeling. No melodrama, no "dear reader" framing.
3. **Fresh angle vs the live field.** Live rival titles lean on the drafts / 2-a.m. motif ("Drafts (1)", "Drafts, 2:14 a.m.", "Call When You Land", "The Kettle's On", "All Good Here (Drafts: 1)"). This entry avoids both words entirely and finds the feeling in the phone itself — the cursor as a pulse, the words pressed against the glass like hands against a window.
4. **The unsent message is shown, not explained.** The three words actually typed ("I'm still here. I'm sorry. Come back.") appear verbatim inside the poem, then are taken back one letter at a time. The reader feels the deletion instead of being told about regret.
5. **Length discipline.** ~600 characters: long enough for rhythm and a turn (typing → deleting → waiting), short enough that every line carries weight. Past micro-text finals were won at ~250–280 bytes, but a poem bounty rewards a fuller arc; 600 chars is the middle of that tension, still far under the 1000-char gate.

## Program

- `main.ts` (Node 22, zero dependencies): poem as a constant; self-validates (1–1000 chars, non-whitespace); `shrinkToFit` truncates at a line break/space rather than failing; never exits non-zero over a content warning; writes only `/output/entry.txt`.
