# Build notes — The Coco Mademoiselle Copycat Perfume Recipe Contest

Slug: u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
Bounty: https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
Gate: /output/entry.txt is UTF-8 text of 1 to 800 characters.
Entry fee verified null in the requirements before building.

## How it was built
- Read the bounty requirements and the kit RULES.txt gate and judge brief:
  clear ordered steps, simple quantities, the public notes in their
  layers (orange/bergamot, May rose/jasmine/lychee, patchouli/vetiver/
  vanilla/white musk), ordinary ingredients, no long maceration, and a
  distinct idea of its own.
- The distinct idea: half the orange is added after 48 hours so the
  citrus sparkle stays on top of the rose-lychee heart.
- Wrote main.ts (Node 22, no dependencies): it writes the recipe, with no
  trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
