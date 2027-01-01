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
     colors in style.css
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
| The six hotel tabs | a world of its own for each (table at the end) | see that table |
| Postcard | one drawing, one script accent, nothing else competing | world-postcard.css |
| Marketing cards | posters that show what each choice does | world-promo.css |
| Rich list | data drawn as a street of towers | style.css |

When revising existing work: preserve what already works and matches the
game's character. Fix the specific problem named. Do not restyle, rename, or
"modernize" things that were not asked about. Churn is slop too.

## The look: boards and awnings

The owner played build 1.0 (9) and said the screens felt machine-made: the
same card everywhere, colors too alike, sections running together. This is the
answer, and it covers every screen. Use it for new screens too.

- **A section is a board under an awning**, like the hotels on the street. Write
  `sec(kind, title, fact)` in ui.js. `boards()` builds the board around
  everything up to the next section. Do not hand-make cards.
- **The awning's color says what the section is about.** Never pick one for
  looks.

  | Kind | Color | For |
  |---|---|---|
  | house | green | guests, and running the place |
  | money | brass | rates, bills, loans, pay |
  | people | plum | managers, leads, staffing |
  | build | blueprint blue | rooms, amenities, building work |
  | street | asphalt | rivals, property, the rest of town |

- **The awning carries the one fact that matters** on its right: "0 of 2",
  "Condition 44", "2 of 4". Leave it out if there is none.
- **Yellow spends money.** Add the action to `SPEND`. A price you cannot pay is
  a dashed outline that says how much is missing. Red is the main button of a
  screen and nothing else.
- **A choice shows what it does.** Cost, effect and what changes from today, in
  the choice itself (`.plans`). The numbers come from the rules, never from
  ui.js. If the rules do not know a number, do not show one.
- **Confirm material spending.** Use `moneyBtn` for new quoted cash transactions,
  or pass the paying account (`co` or `me`) to `priceBtn`. The shared confirmation
  asks only when the quote is at least $25k and a quarter of that account, so
  routine spending stays one tap. Money lost outright (`materialLoss`) asks sooner.
  Keep existing bespoke confirmations for commitments that need more detail.
- **Owners keep their color and mark** in every list, bar and chart.
- **Meters are red, amber or green** when high is good. A score a player
  compares at a glance is stars that fill, with the number for screen readers.
- **Corners are 8px or less.** Things in this game are signs, boards, bills and
  tickets. They are not pills.

## Each hotel tab is a world

The owner asked for the tabs of a hotel to be places of their own, not one card
in five colors. Each has its own ground, its own way to frame a section and its
own objects. The rules above still hold in all of them: yellow spends, red is
the main button, choices show what they do, and numbers come from the rules.

| Tab | World | Style file |
|---|---|---|
| Run | the street front: boards under awnings | style.css |
| Rooms | wallpaper, room keys, a drawing of each room | world-rooms.css |
| Extras | a chalkboard price list over a ticket counter | world-extras.css |
| Improve | the architect's blueprint: numbered sheets, dimension lines | world-improve.css |
| Staff | the staff room noticeboard, with name badges | world-staff.css |
| Numbers | accounting paper | world-numbers.css |

Marketing has posters (world-promo.css) wherever it appears. Places in town
(bank, city hall and the rest) keep the boards and awnings, so a hotel feels
like a building you step into.
