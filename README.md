# Thunk! The classroom brain race

Quick thinking games for a whole class, from Grade 2 to junior high. It runs in any web browser, on a touch smartboard, a monitor, or a phone that is casting its screen.

Thunk! is an original game. It is not made by, or connected to, Nintendo.

## Put it online (one time)

1. Open **Settings**, then **Pages**, in this repository. You need to be the repository's owner.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the branch **main** and the folder **/ (root)**, then press **Save**.

After a minute or two the game is at <https://zideyou.github.io/Big-Brain-Academy/>.

## Ways to play

| Mode | What happens |
| --- | --- |
| Team Race | 2 to 4 teams. **All together** gives each team its own side of the screen. **Take turns** suits a monitor or a casting phone. Each team can start at its own grade level. |
| Brain Check | One surprise game from each skill, then a score for all five. |
| Practice | Pick any game, play for 60 seconds and beat your best. |

## Skills and games

| Skill | Games |
| --- | --- |
| Spot | Stray Mote, Twin Hunt, Biggest Crowd, Fish Lane |
| Remember | Echo Pads, New Arrival, Night Lights, Snack Orders |
| Reason | What's Next?, Clue Club, Magic Machine, Finish Line |
| Count | Gap Math, Big Bite, Snack Stall, Slice It |
| Picture | Same But Turned, Fold and Poke, Bird's-Eye View, Robot Route |

There are seven levels: Grade 2, 3, 4, 5, 6, Junior high and Challenge. Three right answers in a row moves a player up. Two misses in a row moves them down, but never below where they started. The grade names are a guide, not a test result.

## Controls

Choose **Touch smartboard** or **Monitor** on the first screen. Monitor mode is made for casting a phone: every answer shows a letter, students call it out, and the teacher taps it on the phone. A mouse or keyboard works too.

- **Touch:** tap. Several teams can tap at the same time if the board supports multi-touch.
- **Mouse:** click.
- **Keyboard, one team playing:** press the answer's letter in Monitor mode, or use the arrow keys and Enter.
- **Keyboard, two teams together:** team 1 moves with W A S D and answers with Space. Team 2 moves with the arrow keys and answers with Enter. Esc pauses.

## Changing it

There is nothing to build or install: open `index.html`. Questions are made in `js/games.js`, pictures in `js/art.js`, and screens and scoring in `js/app.js`. Best scores and settings stay on the device that was used.

Checks: `node tests/questions.test.js`, and `node tests/inputs.test.js` and `node tests/play.test.js` (both need Playwright).

The Grandstander font is used under the SIL Open Font License (`assets/FONT-LICENSE.txt`).
