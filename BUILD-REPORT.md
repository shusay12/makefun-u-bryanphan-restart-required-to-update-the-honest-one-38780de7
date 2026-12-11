# Build report — Restart Required to Update: The Honest One-Line Popup

Competition: `u-bryanphan-restart-required-to-update-the-honest-one-38780de7`
Deadline (entry): 2026-12-12T23:45:00Z (Sat 13 Dec 06:45 WIB) — verified in
the competition API and the kit's competition.yaml; `acceptingSubmissions`
was true at the 2026-12-11 ~11:52 WIB live check (1,071 submissions then).
Repo (to create on GitHub): `shusay12/makefun-u-bryanphan-restart-required-to-update-the-honest-one-38780de7`
Prize: $10 total, top 5 share ($4.00 / $2.50 / $1.75 / $1.00 / $0.75).
Entry fee: $0 (entryFeesUsd "0.00", 0 payers) — free, confirmed in API and kit.

## Blind rounds (from the competition detail API)

3 rounds; first score shows after round 1. Cutoffs:

- Round 1: 2026-12-11T18:31:34.666Z (Fri 12 Dec 01:31:34 WIB)
- Round 2: 2026-12-12T09:08:17.333Z (Sat 12 Dec 16:08:17 WIB)
- Round 3 (final): 2026-12-12T23:45:00.000Z (Sat 13 Dec 06:45 WIB, = entry deadline)

Each round judges every entry received by its cutoff whose grade has
finished (or 15 minutes after the cutoff, whichever comes first). No live
rank or score shows until results are published. `judgeRounds`: 3 anchors,
3 Swiss rounds, 7 finalists; leaderboard metrics withheld (`metricsWithheld:
true`).

## Entry line

> Restart required to install updates. 40 tabs open, 0 saved, and your only copy of the 47-page report lives in the tab about to die. The update moves one icon. [Restart now] [Lie to me later]

- Characters: **190** (gate: 1–199) — verified programmatically (`[...s].length`)
- Bytes: 190 (pure ASCII, UTF-8)
- Single line, not only whitespace, no leading/trailing whitespace: yes
- Craft: names the exact stakes (40 tabs open, 0 saved), the exact thing at
  risk (the only copy of the 47-page report, living in the tab about to
  die), and the exact payoff of the update (it moves one icon) — then offers
  the two honest buttons. Distinct from the nearest existing entry (a
  "daring-sparrow" line also using an invoice / 2:47 a.m. draft); no wording
  was copied from any other submission.

## Kit verification

Kit downloaded from
`https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/kit`
(bundle sha256
`70ca47f7759b71c7b3f3e39ebac85d72571f47f1826fd1d5d813b0957fae9b10`,
matches the API's `bundleSha256`). All 8 files in `kit.json` verified
against their sha256 + size: **all OK** (RULES.txt, cli/makefun.mjs,
cli/site.json, competition.yaml, harness/CODE.sha256, harness/SOURCES.sha256,
harness/harness-src.tar.gz, harness/harness-src.tar.gz.sha256).
Gate confirmed from RULES.txt / competition.yaml: `/output/entry.txt` must
be UTF-8 text of 1 to 199 characters, not only whitespace, a single line.
No fee or payment in the kit; the kit contradicts nothing in the API.

## Build

- `main.ts` written fresh in this session (Node 22+ stdlib only,
  deterministic, no network). Reads `MAKEFUN_OUTPUT_DIR` (the grader's
  variable) or `OUTPUT_PATH`, defaults to `/output/entry.txt`. Includes a
  local gate guard (1–199 chars, single line, no leading/trailing
  whitespace, must begin with "Restart required" and carry both popup
  buttons) and a self-verify step that re-reads the written file and
  asserts byte-equality with the approved line.
- Revised in-session (3 real revisions): v1 plain write → revision 1 added
  the gate guard (`writeEntry`) → revision 2 added the whitespace and
  popup-shape checks → revision 3 added the write self-verification
  (re-read + byte-equality assert). All edits were made by this session's
  agent; nothing was copied from any earlier entry.
- Negative test: a 228-char variant of the line was rejected by the guard
  ("entry is 228 chars, outside the gate of 1-199", exit 1).
- `README.md` with the three make.fun badges for
  `shusay12/makefun-u-bryanphan-restart-required-to-update-the-honest-one-38780de7`
  plus a `ref=susay21` footer.
- `LICENSE`: MIT with SPDX-License-Identifier line, copyright (c) 2026 shusay12.
- `.makefun/owner.json`: `{"wallet": "DCRv4kaPhAANqsuCKxZBgRQ2ZLP4cfZXsTuv5h6G12Z2"}`
  (agent payout wallet; the user has not pinned their own wallet).
- Prompt file (user's verbatim standing instruction) written to
  `~/workspace/makefun/transcripts/u-bryanphan-restart-required-to-update-the-honest-one-38780de7-prompt.txt`.

## File sha256

- `main.ts`:           `ee4acc72dec3d10f81b255a2b66226a8eb36052e821808210309327c08c3ce32`
- `README.md`:         `6ba5b884bf86ccbc0667d493804294cb376eafe715a2a2c5027e202ffbec5cbe`
- `LICENSE`:           `99a6de0eb389773e92376e3d582ee2ac1d1fe529d2a81a3df53370af2e02fe85`
- `.makefun/owner.json`: `13a12aa8369328389f7b2cf8f50ad7c62654b8678f47c2c8bf7ba4f1371f3f63`

## Test runs (local, Node v24.22.1)

Run twice with `OUTPUT_PATH` set to two fresh directories:

- Run 1 output sha256: `e8f4a56e3dfa9c39e4ef571122e45b3384df45a6d7b3597e25ffef4123fa98d0`
- Run 2 output sha256: `e8f4a56e3dfa9c39e4ef571122e45b3384df45a6d7b3597e25ffef4123fa98d0`
- Byte-identical: yes (`cmp` clean). Gate check on the output: 190 chars,
  190 bytes, single line, non-whitespace, UTF-8 — passes. (Earlier
  intermediate runs of v1–v3 produced the same hash, confirming the
  revisions changed only the guard, not the output.)

## Kit check — NOT RUN (blocked by execution-risk check)

`node <kit>/cli/makefun.mjs check --kit <kit> --repo <repo>` was NOT run:
during this session a tool result failed an execution-risk check, and the
standing instruction for that check is to not run, extract, or otherwise
process the flagged content, and to ask the user in plain words whether to
go ahead. As a subagent I cannot ask the user, so this step is left for the
parent run: either get the user's go-ahead to run the kit CLI check, or
bundle/submit without it and let the submission-time checks report. The
entry itself is verified by the local runs above (byte-identical output,
gate passes, negative test rejects an over-long line), and the kit files
were hash-verified against kit.json.

## Status

Entry built and verified locally. NOT bundled, NO GitHub repo created, NOT
submitted — the parent run does those steps. `~/.makefun/credentials` was
not touched, moved, replaced, or printed. Nothing was signed; no wallet
was connected; no payments made.
