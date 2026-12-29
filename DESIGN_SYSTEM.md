# Design of arnaugiro.com

White, light, and mostly Domine. Projects first. The site shows things Arnau is proud of; it does not sell.

## Colours

| Name | Value | Use |
|---|---|---|
| Yellow | `#f3e941` | Projects, Juggle |
| Blue | `#43acf1` | Work, Bricks |
| Pink | `#e8488b` | Stories, Jump |
| Ink | `#1a1a1a` | Text, About |
| Grey | `#999` | Arrows, and names that are not ready |
| Dark grey | `#6b6b6b` | Small text, because `#999` is too light to read |

Each section has one colour. In the code it is `--c`, set by a class such as `is-projects`. The colour goes behind a word or under it, never on the letters: yellow text on white is hard to read. The one exception is the "hey" in the email.

## Type

- **Domine 700:** intro, titles, names, menu, email, and quotes.
- **Inter:** the texts inside each project and the small notes.

## Pieces

- **Arrows:** drawn in `components/Arrow.tsx`: a straight line with a small solid head. Never type an arrow, because Domine has none and each browser shows a different one.
- **Social icons:** LinkedIn and X, next to the About title. No hover effect.
- **Madly:** the logo, small and still. It only moves in the mini games, where it is the ball.
- **Picker:** the coloured title on the homepage. It swaps the list below it without loading a page.
- **Lists:** a small square image and a big name, newest first. Stories show the month and year instead, in a white square with a thin pink outline.
- **Footer:** always there, with the menu and the email.
- **Arcade machine:** on the homepage only. The page falls away and becomes the playground.

## Mini games

- Black and white. Only the selected game and Madly have colour.
- One minute at most. One mistake ends the game.
- Simple figures, never cut-outs of the projects.
- The best score stays on the visitor's device.
- They live in `lib/playground.ts`, and at the address `/#play`.

People who ask their device for less movement get no animations.
