#!/usr/bin/env python3
"""
Build the INTERNAL TEAM EDITION of the Anne Klein SS27 deck from the
client-facing one, so the two cannot drift.

    python3 scripts/anneklein-internal.py

Reads  public/anneklein-deck/index.html
Writes public/anneklein-deck-internal/index.html

The only difference is commercial: every price, fee and payment reference
comes out, the investment slide becomes a plain scope slide, and the cover
is stamped as the internal edition. Everything else - scope, deliverables,
schedule, approval path, open questions - is identical on purpose, so the
crew is briefed on exactly what the client was promised.
"""
import os, re, sys

SRC = 'public/anneklein-deck/index.html'
DST = 'public/anneklein-deck-internal/index.html'

def rep(s, a, b, tag):
    assert a in s, 'MISS: ' + tag
    return s.replace(a, b, 1)

def build(s):
    # ── Identity ──
    s = rep(s, '<title>Anne Klein SS27 Proposal</title>',
               '<title>Anne Klein SS27 Team Brief</title>', 'title')
    s = rep(s, '61 assets, four phases, one fixed fee.',
               '61 assets, four phases. Internal team edition.', 'meta')
    s = rep(s, """     CLIENT-FACING EDITION. One figure appears on this deck: the total on the
     investment slide. No rates, no per-asset or per-day cost, no internal
     commercial detail - not in the markup, not in the comments, not in the
     title. Do not add any. -->""",
    """     INTERNAL TEAM EDITION, generated from the client deck by
     scripts/anneklein-internal.py - do not hand-edit this file, edit the
     client deck and rebuild. Every price, fee and payment reference is
     stripped. Scope, counts, dates and open questions are identical to what
     the client sees, which is the point: the crew is briefed on exactly what
     was promised. Still carries no rates, margin or internal cost - this is
     a production brief, not a budget. -->""", 'head comment')
    s = rep(s, '<span class="pill gold">Proposal · November 2026</span>',
               '<span class="pill gold">Internal team edition · November 2026</span>', 'cover pill')

    # ── Slide 08: the investment page becomes a plain scope page ──
    a = s.index('      <div style="margin-top:26px;display:flex;gap:56px;align-items:stretch;flex:1">')
    b = s.index('        <div class="ledger" style="flex:1;gap:22px">')
    s = s[:a] + """      <div style="margin-top:16px;display:flex;align-items:flex-end;justify-content:space-between;gap:60px">
        <div>
          <p class="label" style="margin-bottom:14px">Scope</p>
          <h2 class="d2" style="font-size:46px">What we are on the hook for,<br>and what we are not.</h2>
        </div>
        <p class="body" style="max-width:21em;font-size:15px;padding-bottom:6px">Creative strategy, full pre-production, two days of second-unit production and the 61-piece SS27 library — the shot matrix and approvals workflow, photography, social-first video finishing and standard post-production.</p>
      </div>

      <div class="rule" style="margin:18px 0 18px"></div>

      <div style="display:flex;gap:56px;align-items:stretch;flex:1">
""" + s[b:]
    s = rep(s, '<span class="tag">Investment &amp; scope · <span class="folio">08</span></span>',
               '<span class="tag">Scope · <span class="folio">08</span></span>', 'slate 08')
    s = rep(s, '<div class="hd"><b>Included in the fee</b></div>',
               '<div class="hd"><b>In scope — we deliver this</b></div>', 'in scope hd')
    s = rep(s, 'None of this proceeds on assumption. Anything outside the fee is quoted as a written change order and approved by you before any work begins.',
               'None of this proceeds on assumption. Anything outside this scope goes back through Parker for a written change order before any work starts.', 'commitment')

    # ── Stale commentary. Nothing below renders, but a generated file
    #    should not carry notes describing a price slide it no longer has. ──
    a = s.index('  <!-- ══════════ 08 — THE FEE, AND WHAT IT BUYS ══════════')
    b = s.index('  <div class="frame" id="investment">')
    s = s[:a] + """  <!-- ══════════ 08 — SCOPE ══════════
       The client deck carries the fee here; this edition carries only the
       scope it buys. The two columns are the brief for the crew: the left
       is what we have committed to deliver, the right is what belongs to
       the commissioning production or needs a change order first.

       The right column also names the four capture headings from page 11 of
       the client's brief that their own asset table does not fund. That is
       the likeliest place for an honest misunderstanding to turn into four
       unbudgeted categories on the day, so everyone should know it. -->
""" + s[b:]
    s = rep(s, """ No individual staff names, no signature
       block, no fabricated agreement. The fee is stated once, on slide 08 -
       a client should close on the commitment, not on a second look at the
       number. -->""",
               """ No individual staff names, no signature
       block, no fabricated agreement. -->""", 'close comment')

    # Full-width columns make the scope slide taller than the client's
    # two-column version; the closing strip needs the last few pixels back.
    s = rep(s, '<div class="pending" style="margin-top:12px">',
               '<div class="pending" style="margin-top:6px;padding:12px 24px">', 'strip fit')

    # ── Remaining commercial language elsewhere in the deck ──
    s = rep(s, 'We have scoped and priced <b style="color:var(--paper)">all of it</b> — 61 pieces, one fee, no asterisk.',
               'We are scoped to deliver <b style="color:var(--paper)">all of it</b> — 61 pieces, no asterisk.', 'two totals')
    s = rep(s, '<span class="pill sm">One total fee, four phases</span>\n            <span class="pill sm">No per-asset billing</span>', '', 'stray pills') \
        if 'One total fee, four phases' in s else s
    return s

def main():
    if not os.path.exists(SRC):
        sys.exit('run from the repo root; cannot find ' + SRC)
    out = build(open(SRC).read())
    leaks = [w for w in ('29,950', 'per-asset billing', 'Payment schedule',
                         'Proposed project investment', 'Included in the fee')
             if w in out]
    assert not leaks, 'commercial content survived: ' + ', '.join(leaks)
    os.makedirs(os.path.dirname(DST), exist_ok=True)
    open(DST, 'w').write(out)
    print('wrote', DST, '-', out.count('class="frame"'), 'slides')

main()
