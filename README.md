# ONGC IPEOT Panvel: Agentic Transformation (Master Deck)

A merged master deck for the ONGC IPEOT Panvel leadership meeting. It combines:

- **DD**: the ONGC Digital Day deck (base, copied from `O&G_slidedeck_agentic_transformation`), and
- **CMD**: the ONGC CMD meeting deck (copied into [`cmd_meeting/`](cmd_meeting/)), which adds the intro slides, the cost / revenue / governance prelude, the three live demos, the Gemini Enterprise portfolio, the agentic workforce + well-log digitiser, the FDE slides and the numbers appendix.

> **Story:** Agentic transformation of ONGC: from one agent to an agentic organisation. (ONGC narrative, deliberately not customised to IPEOT.)

## Open the deck
Open [`index.html`](index.html) in Chrome and click **Start the briefing**. Use **← / →** to move through all 27 slides across both decks; **F** for fullscreen on most slides.

## Cut, add or reorder slides
Edit **[`assets/deck_order.js`](assets/deck_order.js)**. It is the single running order: the arrow keys, the Prev / Next buttons, the `NN / 27` counters and the master index all follow it. Delete or comment out a line to cut a slide.

Slides that overlap with the Digital Day deck (CMD title, Jenga, Why Google, build / architecture / governance, workforce map), the Sagar Drishti video slide (offline backup) and the midstream / downstream tracks are **parked**: they are listed at the bottom of the index, one click away.

## Running order
| Act | Slides |
|---|---|
| Open | DD title · CMD intro ×3 · Why this is a business conversation |
| The problem | DD upstream: capital reality · Swiss cheese · crew change · the plug is an agent |
| The proof | CMD cost / revenue / governance · CMD live demos (Drishti · Urvi · Yukti) |
| Scale | DD one-to-many · DD workforce & workflows (persona map) · CMD Gemini Enterprise portfolio · DD horses for courses (how agents are built) |
| How | DD build section: architecture · models · governance · surfaces · Jenga · Why Google |
| The ask | CMD AI Impact Accelerator (the engagement) · CMD how FDEs work |
| Appendix | CMD numbers & sources · CMD FDE: real AI impact · DD 100 days to proof of value · CMD workforce + well-log digitiser |

## How the merge works
- The slide files are the originals copied unchanged, except: the title slide's browser-tab title, and two script tags added before `</body>` on each slide in the running order (`assets/deck_order.js`, `assets/master_nav.js`).
- `index_digital_day.html` and `cmd_meeting/deck/index.html` are the original launchers, kept for reference.
- Numbers and sources: [`cmd_meeting/NUMBERS_AND_SOURCES.md`](cmd_meeting/NUMBERS_AND_SOURCES.md). All demo data is synthetic and representative.
- Large `.pptx` files are excluded from git (`.gitignore`, GitHub 100 MB limit).
