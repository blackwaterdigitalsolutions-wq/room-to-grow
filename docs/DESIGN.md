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
6. **No AI tells.** Avoid purple-blue gradients, glassmorphism by default,
   rounded-everything, drop shadows on every card, three-column feature grids
   with icon + bold title + two lines of fluff, symmetrical layouts with no
   focal point, and copy that explains the UI instead of being the UI.
7. **Show your reasoning, briefly.** For each major choice, one line in the
   pull request: what you chose and why it serves the player. If a choice is
   purely aesthetic, say so. Flag anything you guessed at instead of
   presenting it as decided.
8. **Self-check before delivering.** Would a senior designer ship this? Does
   anything here exist only because it was easy to generate? Is there one
   clear focal point? Could you remove 20% of the elements and lose nothing?
   If yes, remove them, then deliver.

When revising existing work: preserve what already works and matches the
game's character. Fix the specific problem named. Do not restyle, rename, or
"modernize" things that were not asked about. Churn is slop too.
