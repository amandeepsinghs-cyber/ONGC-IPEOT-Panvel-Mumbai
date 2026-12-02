/*
 * ONGC IPEOT Panvel: master running order.
 *
 * This list is the single source of truth for the deck. The arrow keys, the
 * Prev / Next buttons, the "NN / TOTAL" counters and the master index all follow it.
 *
 *   To CUT a slide on the day: comment out or delete its line.
 *   To MOVE a slide:           move its line.
 *
 * Paths are relative to the ONGC_IPEOT_Meeting folder.
 * DD  = Digital Day deck (base, copied from O&G_slidedeck_agentic_transformation)
 * CMD = CMD Meeting deck (copied from CMD_Meeting, lives in cmd_meeting/)
 */
window.DECK_ORDER = [
  // ── Act 1 · Open ─────────────────────────────────────────────────────────
  { act: 'Open',        src: 'DD',  title: 'Title: Agentic Transformation',                        path: 'working_deck/pages/page_00.html' },
  { act: 'Open',        src: 'CMD', title: 'What is changing in AI?',                             path: 'cmd_meeting/deck/working_deck/pages/page_intro1.html' },
  { act: 'Open',        src: 'CMD', title: 'Our belief: secure enterprise context',               path: 'cmd_meeting/deck/working_deck/pages/page_intro2.html' },
  { act: 'Open',        src: 'CMD', title: 'Enterprise agents: ONGC use cases',                   path: 'cmd_meeting/deck/working_deck/pages/page_intro3.html' },
  { act: 'Open',        src: 'DD',  title: 'Why this is a business conversation',                 path: 'working_deck/pages/why_business_conversation.html' },

  // ── Act 2 · The problem (Digital Day recap, upstream track) ──────────────
  { act: 'The problem', src: 'DD',  title: 'In energy, there are no low-consequence mistakes',    path: 'working_deck/upstream/01_capital_reality.html' },
  { act: 'The problem', src: 'DD',  title: 'A major incident is never a single failure',          path: 'working_deck/upstream/02_swiss_cheese.html' },
  { act: 'The problem', src: 'DD',  title: 'The great crew change',                               path: 'working_deck/upstream/03_great_crew_change.html' },
  { act: 'The problem', src: 'DD',  title: 'The plug is an agent',                                path: 'working_deck/upstream/04_plug_is_an_agent.html' },

  // ── Act 3 · The proof (demo block: pick what to show live) ───────────────
  { act: 'The proof',   src: 'CMD', title: 'The agentic organisation: cost · revenue · governance', path: 'cmd_meeting/deck/working_deck/pages/page_01.html' },
  { act: 'The proof',   src: 'CMD', title: 'Live demonstrations: Drishti AI · Urvi AI · Yukti AI', path: 'cmd_meeting/deck/working_deck/pages/page_02.html' },

  // ── Act 4 · Scale ────────────────────────────────────────────────────────
  { act: 'Scale',       src: 'DD',  title: 'From one agent to an agentic organisation',           path: 'working_deck/bridge/06_one_to_many.html' },
  { act: 'Scale',       src: 'DD',  title: 'Agentic Transformation Across Workforce & Workflows', path: 'working_deck/persona_map.html' },
  { act: 'Scale',       src: 'CMD', title: 'A portfolio of AI agents: Gemini Enterprise',         path: 'cmd_meeting/deck/working_deck/pages/page_03.html' },
  { act: 'Scale',       src: 'CMD', title: 'Your workforce leading a squad of AI agents (+ well-log digitiser)', path: 'cmd_meeting/deck/working_deck/pages/page_04.html' },

  // ── Act 5 · How ──────────────────────────────────────────────────────────
  { act: 'How',         src: 'DD',  title: 'How agents are built',                                path: 'working_deck/build/page_01_build.html' },
  { act: 'How',         src: 'DD',  title: 'Architecture',                                        path: 'working_deck/build/page_02_architecture.html' },
  { act: 'How',         src: 'DD',  title: 'Model choice',                                        path: 'working_deck/build/page_03_models.html' },
  { act: 'How',         src: 'DD',  title: 'Governance',                                          path: 'working_deck/build/page_04_govern.html' },
  { act: 'How',         src: 'DD',  title: 'Where people meet the agent',                         path: 'working_deck/build/page_05_surface.html' },
  { act: 'How',         src: 'DD',  title: 'Structural resilience (Jenga)',                       path: 'working_deck/build/page_06_resilience.html' },
  { act: 'How',         src: 'DD',  title: 'Why Google',                                          path: 'working_deck/build/page_07_gartner.html' },

  // ── Act 6 · The ask ──────────────────────────────────────────────────────
  { act: 'The ask',     src: 'DD',  title: '100 days to proof of value',                          path: 'working_deck/build/page_08_100_days.html' },
  { act: 'The ask',     src: 'CMD', title: 'Forward Deployed Engineering: real AI impact',        path: 'cmd_meeting/deck/working_deck/pages/page_fde1.html' },
  { act: 'The ask',     src: 'CMD', title: 'How FDEs work',                                       path: 'cmd_meeting/deck/working_deck/pages/page_fde2.html' },

  // ── Appendix ─────────────────────────────────────────────────────────────
  { act: 'Appendix',    src: 'CMD', title: 'Numbers behind the story (sources)',                  path: 'cmd_meeting/deck/working_deck/pages/page_08.html' },
  { act: 'Appendix',    src: 'CMD', title: 'AI Impact Accelerator (CMD version of the ask)',      path: 'cmd_meeting/deck/working_deck/pages/page_07.html' },
];

/* Slides kept out of the running order because the Digital Day deck already
 * covers the same topic. Listed on the master index so they stay one click away. */
window.DECK_PARKED = [
  { src: 'DD',  title: 'Sagar Drishti demo slide (video)',             path: 'working_deck/upstream/05_sagar_drishti_demo.html',             why: 'Redundant with the live-demo slide; kept as an offline video backup' },
  { src: 'CMD', title: 'CMD title slide',                          path: 'cmd_meeting/deck/working_deck/pages/page_00.html',              why: 'Replaced by the DD title' },
  { src: 'CMD', title: 'Structural resilience (Jenga), CMD version', path: 'cmd_meeting/deck/working_deck/pages/page_05.html',            why: 'DD build/page_06 used' },
  { src: 'CMD', title: 'Why Google, CMD version',                  path: 'cmd_meeting/deck/working_deck/pages/page_06.html',              why: 'DD build/page_07 used' },
  { src: 'CMD', title: 'How agents are built, CMD version',        path: 'cmd_meeting/deck/working_deck/pages/page_09_build.html',        why: 'DD build/page_01 used' },
  { src: 'CMD', title: 'Agentic architecture, CMD version',        path: 'cmd_meeting/deck/working_deck/pages/page_10_architecture.html', why: 'DD build/page_02 used' },
  { src: 'CMD', title: 'Governance, CMD version',                  path: 'cmd_meeting/deck/working_deck/pages/page_11_govern.html',       why: 'DD build/page_04 used' },
  { src: 'CMD', title: '33-role workforce map, CMD version',       path: 'cmd_meeting/deck/working_deck/pages/workforce_map.html',        why: 'DD persona map used; still linked from the workforce slide' },
  { src: 'DD',  title: 'Midstream track (capital reality → gas supply agent)', path: 'working_deck/midstream/01_capital_reality.html',   why: 'Not IPEOT scope' },
  { src: 'DD',  title: 'Downstream track (capital reality → FCC agent)',       path: 'working_deck/downstream/01_capital_reality.html',  why: 'Not IPEOT scope' },
  { src: 'DD',  title: 'Original Digital Day launcher',            path: 'index_digital_day.html',                                        why: 'Original DD index, kept for reference' },
  { src: 'CMD', title: 'Original CMD launcher',                    path: 'cmd_meeting/deck/index.html',                                   why: 'Original CMD index, kept for reference' },
];
