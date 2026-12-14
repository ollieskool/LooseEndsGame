# Loose Ends

A browser deduction game about eight scenes in Philip K. Dick’s *VALIS* trilogy. Each letter asks what a character could reasonably conclude from an apparently impossible event. The letters, possible readings, and replies are written for the game. The events come from the novels.

## Play

Open [index.html](index.html) directly in a browser. No install or build is needed. To serve the game locally, run `python3 -m http.server 8000` in this directory and visit [localhost:8000](http://localhost:8000).

- All five predicates are true. A report that someone experienced a vision establishes what they reported. Its origin is open to argument.
- Mark three predicates, choose a conclusion, and test your theory. Two of the three must supply the two different pieces of evidence that the conclusion needs. Your reply shows the pair that carries the argument.
- You can defend either of two readings in “Two places at once” and “The call from Tokyo.” Each reading takes different evidence.
- A missing premise adds one point of paranoia. An unsupported conclusion adds two. You can revise your selections after a failed attempt. At eight points the run ends.
- Once per game, Pink Beam marks a useful predicate (+2), Amphetamine brings in two reserve predicates (+1), and Ubik reduces paranoia by two. A swap keeps marked predicates and any beam hint in place. If that leaves too few notes free, unmark one and try again.
- Use 1–5 for predicates, A–C for conclusions, and Enter to test. Click a typed line to remove its predicate. Tab and Space also work.

## Scene guide

The three novels are collected in [*VALIS & Later Novels*](https://www.loa.org/books/305-valis-amp-later-novels/). The guide uses scene descriptions so it works across editions.

| Letter | Novel | Where to look |
| --- | --- | --- |
| The pink beam | *VALIS* | Phil introduces Fat’s exegesis and describes Christopher’s examination. |
| The music won’t stop | *The Divine Invasion* | At the opening, the narration moves between Cry-Labs and Herb’s remembered dome. |
| The broken mirrors | *The Transmigration of Timothy Archer* | Kirsten reports the London disturbances. Angel recalls Edgar Barefoot discussing inference on KPFA. |
| Two places at once | *VALIS* | Phil reconstructs the pharmacy delivery and Fat’s account of Thomas. |
| The missing name | *The Divine Invasion* | Zina and Emmanuel discuss Elijah and Elisha before Zina writes HAYAH. |
| Under the taxi | *VALIS* | On the drive after the screening, Kevin counts the appearances of the satellite. |
| Dinner in Berkeley | *The Transmigration of Timothy Archer* | In the car, Angel presses Bill for details about a meal she shared with Tim. |
| The call from Tokyo | *VALIS* | Phil describes the call after the two television commercials near the end. |

## Files

Serve `index.html`, `styles.css`, `scene.js`, `cases.js`, and `game.js` together. The game draws its own pixel art and synthesizes sound. It requests typefaces from Google Fonts and uses local fallbacks if offline.

For GitHub Pages, publish the repository root from your branch under **Settings → Pages → Deploy from a branch**.
