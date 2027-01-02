# Design rules: no AI slop

For any AI (or human) doing design or UI work on this game. The failure mode
to avoid is "AI slop": work that looks plausible at a glance but is generic,
padded, and unconsidered.

1. **Specific over generic.** Every choice must be traceable to this game,
   this audience, and this screen. If a headline, layout, color, or component
   could be pasted into any other app unchanged, it is wrong. No stock
   phrases, no placeholder-feeling copy, no decoration that carries no
   information.
2. **Restraint is the design.** Default to less: fewer colors, fewer font
   sizes, fewer boxes inside boxes, fewer icons. Whitespace is a tool, not
   emptiness to fill. If you add an element, state what job it does. If you
   cannot, delete it. One primary action per screen; everything else is
   visibly secondary. Motion that marks a real moment stays.
3. **Hierarchy before decoration.** A player should know in two seconds: what
   is this, what is most important, what do I do next. Achieve that with size,
   weight, spacing, and position, not gradients, shadows, badges, pills, and
   emoji. Never use emoji as UI icons. Never center everything. Left-align
   text; ragged edges are fine.
4. **Real content, real numbers.** Design with the actual words, lengths, and
   data the game will have, including the ugly cases: long names, empty
   states, errors, zero, huge numbers. Tidy fake data hides every real
   design problem.
5. **Consistency beats novelty.** Reuse the existing type scale, spacing,
   colors, and components before inventing new ones. A new pattern needs a
   reason the old one failed. Match the surrounding screens' voice and
   density; do not "improve" neighboring screens unasked. A new look
   the owner has approved replaces the old one.
6. **No AI tells.** Check the screen against this list. Any one is a fix:
   - purple or purple-blue gradients, or glass blur
   - emoji used as icons
   - a grid of matching cards, each an icon, a bold title and two lines of fluff
   - stock-photo thinking: a picture that could sit in any hotel ad
   - a default AI palette (indigo, violet, teal on slate) instead of the
     tokens in style.css
   - everything rounded the same, or a shadow on every card
   - a symmetrical layout with no focal point
   - copy that explains the UI instead of being the UI
7. **Show your reasoning, briefly.** For each major choice, one line in the
   pull request: what you chose and why it serves the player. If a choice is
   purely aesthetic, say so. Flag anything you guessed at instead of
   presenting it as decided.
8. **Self-check before delivering.** Would a senior designer ship this? Does
   anything here exist only because it was easy to generate? Is there one
   clear focal point? Could you remove 20% of the elements and lose nothing?
   If yes, remove them, then deliver.

## Checklist for every visual pull request

These set the floor, not the ceiling. Meet them, then make the screen its own.
Do not make it look like the last approved screen.

- [ ] **Screenshots of the real game**, not mockups: phone (390 wide) and iPad
      (820 wide), each in light and dark. Four pictures. Put them on the
      `design-shots` branch, never in main, and link them in the pull request.
      If you cannot take a real one, say so there and say why.
- [ ] **Held up against a reference screen** (below). Name the one you used.
- [ ] **One focal point.** Code-drawn art is the charm, so spend it in one
      place per screen, with one script or color accent. Keep the rest quiet.
      The postcard is the pattern.
- [ ] **No AI tells** (rule 6).
- [ ] **Changes the look of the whole app?** Show the owner before it merges,
      and write "Owner merges" in the pull request.

### Reference screens

What good means here. When a better screen lands, change this list.

| Screen | Look at it for | Style file |
|---|---|---|
| Numbers | a statement of account: rules, aligned figures, one bottom line | world-numbers.css |
| Run | today's decision first, then the facts behind it | style.css |
| Postcard | one drawing, one script accent, nothing else competing | world-postcard.css |
| Marketing cards | posters that show what each choice does | world-promo.css |

When revising existing work: preserve what already works and matches the
game's character. Fix the specific problem named. Do not restyle, rename, or
"modernize" things that were not asked about. Churn is slop too.

## The look: a city, and the papers that run it

The owner's audit of Dec 31, 2026 (#855) found one template, an awning over a
board, stamped on every section, with screens that differed only by the color
of the bar. This replaces it. There are two registers, and nothing in between.

- **The city is expressive.** The 3D streets, the signs on them, the title
  picture, the scoreboard, and the drawing of a place, a room or an object.
  Color and detail belong here.
- **A menu is a company document.** One sheet of paper, black ink, rules, and
  figures that line up. No colored bars, no box round every section, no
  wallpaper, and no private palette for one page.

**Tokens.** Every color and type size in the style sheets is a token at the top
of style.css: at most 28 colors and exactly five sizes. test/design.test.mjs
counts them. Drawings bring their own paint, and owners and banks keep the color
the rules give them.

| Size | Token | For |
|---|---|---|
| 13px | `--t1` | labels and the second line of a row |
| 16px | `--t2` | text, buttons, rows |
| 19px | `--t3` | section labels and headings |
| 24px | `--t4` | page titles and figures |
| 34px | `--t5` | the one figure a page is about |

- **A section is a small-caps label on a rule.** Write `sec(kind, title, fact)`
  in ui.js. `boards()` groups everything up to the next section. The one fact
  that matters stands at the right: "0 of 2", "Condition 44". Leave it out if
  there is none.
- **The 3px tick says what the section is about.** Never pick one for looks.

  | Kind | Tick | For |
  |---|---|---|
  | house | green | guests, and running the place |
  | money | brass | rates, bills, loans, pay |
  | people | plum | managers, leads, staffing |
  | build | blueprint blue | rooms, amenities, building work |
  | street | gray | rivals, property, the rest of town |

- **One awning at most**, over the door of a place in town (`.hero`). Nowhere else.
- **Red is Next week**, and the main button of a dialog or the title screen. The
  main button of a page is ink. Red text still means bad news.
- **Yellow spends money.** Add the action to `SPEND`. A price you cannot pay is
  a dashed outline that says how much is missing.
- **An owner's color is information.** It marks who owns a thing, in every list,
  bar and chart, beside their mark. Never use it, or a color like it, to decorate.
- **A choice shows what it does.** Cost, effect and what changes from today, in
  the choice itself (`.plans`). The numbers come from the rules, never from
  ui.js. If the rules do not know a number, do not show one.
- **Confirm material spending.** Use `moneyBtn` for new quoted cash transactions,
  or pass the paying account (`co` or `me`) to `priceBtn`. The shared confirmation
  asks only when the quote is at least $25k and a quarter of that account, so
  routine spending stays one tap. Money lost outright (`materialLoss`) asks sooner.
  Keep existing bespoke confirmations for commitments that need more detail.
- **Meters are red, amber or green** when high is good. A score a player
  compares at a glance is stars that fill, with the number for screen readers.
- **Corners are 8px or less.**
- **An iPad is not a wide phone.** From 760px the tabs of a place are a line
  under its name, a section's label stands in the margin beside its content, and
  the buttons float on the city. On a phone everything flows down one column:
  re-flow, never shrink to fit.

The six tabs of a hotel are pages of the same document. What sets them apart is
what is on them: a picture of each room, a price list, a schedule of works, a
staff list, a statement of account.
