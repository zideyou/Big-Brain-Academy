# Thunk! The classroom brain race

Quick thinking games for a whole class, from Grade 2 to junior high. It runs in any web browser, on a touch smartboard, a monitor, or a phone that is casting its screen.

Thunk! is an original game. It is not made by, or connected to, Nintendo.

## Put it online (one time)

1. Open **Settings**, then **Pages**, in this repository. You need to be the repository's owner.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the branch **main** and the folder **/ (root)**, then press **Save**.

After a minute or two the game is at <https://zideyou.github.io/Thunk/>.

## Ways to play

| Mode | What happens |
| --- | --- |
| Team Race | 2 to 4 teams. **All together** gives each team its own side of the screen. **Take turns** suits a monitor or a casting phone. Each team can start at its own difficulty. |
| Points goal | How a Team Race round is won, unless you choose **Most points in the time**. The first team to the goal wins the round, and the team with the most rounds wins the game. Pick 200 to 2000 points, or type any number from 50 up. This is for **All together**. In **Take turns** every team gets the same time, and points add up. |
| Rounds | A slider in Team Race, from 1 to 15. |
| Spinning wheel | In Team Race, let the wheel choose the games. It shows up to 30 games, six from each skill, and names the game at the pointer while it turns. Each round has one spin and one more try. |
| Brain Check | One surprise game from each skill, then a score for all five. |
| Practice | Pick any game, play for 60 seconds and beat your best. |

## Skills and games

| Skill | Games |
| --- | --- |
| Spot | Stray Mote, Twin Hunt, Biggest Crowd, Fish Lane, Through the Fence, Lost and Found, Tidy Up, Burrow Pop, Torch Patrol, Missing Piece, Slow Reveal, Comet Catch |
| Remember | Echo Pads, New Arrival, Night Lights, Snack Orders, Secret Path, Seat Swap, Pair Up, Quick Glance, Face Down, Backwards Parade, Mote Shuffle, Locker Codes |
| Reason | What's Next?, Clue Club, Magic Machine, Finish Line, Square Garden, Treasure Tags, Lamp Lighter, Block Count, Tip the Scales, Carve It, Which Bin?, Raft Crossing |
| Count | Gap Math, Big Bite, Snack Stall, Slice It, Frog Hops, Number Detective, Fair Share, Perfect Pair, Chip Away, Set the Clock, Low to High, Bus Stop |
| Picture | Same But Turned, Fold and Poke, Bird's-Eye View, Robot Route, Mirror Lake, Skyline, Quilt Turn, Piece Together, Shadow Show, Track Layer, Spin Table, Stacked Sheets |

## Playing in English

Switch **English** on in Team Race, Brain Check or Practice. The rules stay the same, but students read English to play. The button beside it shows the lessons in use, such as "GE1: L1 to L5". Tap it to choose a book (GE1, GE2, Beginners, LLL1 or LLL2) and then its first and last lesson from the menus. One book or list is in use at a time. Beginners goes by units, so it says U4 to U14. Every word has a clue in simple English.

| Game | In English |
| --- | --- |
| Burrow Pop | Read the clue and tap the signs with the right word |
| Slow Reveal | A word appears letter by letter. Tap what it means |
| Pair Up | Match each word with its clue |
| Quick Glance | A word flashes up. Tap its letters in order |
| New Arrival | Remember the words, then tap the new one |
| Which Bin? | Is it spelled right? Does the clue fit? |
| Clue Club | Find the word that fits every clue about its letters |
| A to Z (Low to High) | Pop the words in ABC order |
| Set the Clock | Read a time such as "half past three" and set it |
| Missing Piece | Read a sentence with a gap and tap the missing word |
| Twin Hunt | Find the same word twice among words that look alike |
| Tidy Up | Read a job such as "Clear away every word that starts with b" and do it |
| Face Down | Remember the word cards, then flip only the ones that fit |
| Backwards Parade | Words pass by. Tap them from the last to the first |
| Piece Together | Read the clue and join the parts of the word, such as "rain" and "bow" |
| Robot Route | Read "Go left one, then up two" and find where the robot stops |
| Finish Line | Read "The cat came in before the dog" and work out the race |
| Snack Stall | Read "I would like two apples and one pear" and add up the prices |
| Number Detective | Read clues such as "It is more than twenty" and find the number |
| Stacked Sheets | Read "The star is on top of the circle" and tap the right picture |

Set the Clock and the last five use everyday English (times, directions, numbers and places), so they do not use the lessons. Under **My lists** you can write your own list, or copy the chosen lessons and change them. These lists stay on that device.

## Insects and spiders

Slow Reveal has some close-up photos of insects and spiders. On the first screen, set **Insects and spiders** to **Hide** to leave them out. The choice is saved on that device. Words such as "spider" stay in the English lessons, because they are only text.

## Difficulty

| Egg | Hatchling | Fledgling | Flyer | Swift | Hawk | Phoenix |
| --- | --- | --- | --- | --- | --- | --- |
| Level 1 | Level 2 | Level 3 | Level 4 | Level 5 | Level 6 | Level 7 |

You choose a difficulty before every Practice game and Brain Check. In a Team Race each team has its own, and you can change it before each round. Three right answers in a row makes the questions harder. Two misses in a row makes them easier, but a team never drops below the difficulty it chose. A team that wins a round by a lot starts the next one a step harder, unless you switch that off. As a rough guide for teachers, level 1 suits Grade 2, level 5 suits Grade 6 and level 6 suits junior high. The game does not show grades.

## Playing all together

Every team gets its next question at the same moment. A team that answers early waits until the others have answered too. All teams have the same time for a question, 15 to 40 seconds depending on the game, and then it counts as a miss. Nobody gets extra time when another team answers.

## Points in a Team Race

Faster answers earn more. Each question starts at double points, and the bonus drains away while the team thinks. The bar at the top of each team's side shows what the answer is worth right now. If a round to a points goal drags on, press **Pause**, then **End this round now**, and the team in front wins it.

## Controls

Choose **Touch smartboard** or **Monitor** on the first screen. Monitor mode is made for casting a phone: every answer shows a letter, students call it out, and the teacher taps it on the phone. A mouse or keyboard works too.

- **Touch:** tap. Several teams can tap at the same time if the board supports multi-touch.
- **Mouse:** click.
- **Keyboard, one team playing:** press the answer's letter in Monitor mode, or use the arrow keys and Enter.
- **Keyboard, two teams together:** team 1 moves with W A S D and answers with Space. Team 2 moves with the arrow keys and answers with Enter. Esc pauses.

## Changing it

There is nothing to build or install: open `index.html`. Questions are made in `js/games.js` and `js/more.js`, the English games in `js/english.js`, the lessons and clues in `js/words.js`, pictures in `js/art.js`, and screens and scoring in `js/app.js`. Best scores and settings stay on the device that was used.

Checks: `node tests/questions.test.js` and `node tests/english.test.js`, and `english-play.test.js`, `inputs.test.js`, `levels.test.js` and `play.test.js` in the same folder (these need Playwright).

The Grandstander font is used under the SIL Open Font License (`assets/FONT-LICENSE.txt`). The photos in Slow Reveal are shared under Creative Commons Attribution 2.0, and `photos/CREDITS.md` names everyone who took them.
