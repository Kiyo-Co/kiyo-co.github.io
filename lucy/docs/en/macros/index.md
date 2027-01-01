# Macros in Lucy

One word, and Lucy presses the keys in your game.

Updated: 2027-01-02. https://kiyo-co.com/lucy/docs/en/macros/

## Your first macro

Where: Macros

1. Type a word, for example “shield”.
2. Click the field and press the keys Lucy should repeat.
3. Press “Add”.
4. In the game, say “shield” or “Lucy, shield”.

A macro fires only when the word is said on its own. “Which shield is better” presses nothing.

To stop a macro, press Esc or say “Lucy, stop”.

## Steps by hand

Press “Type manually” if you need pauses, holds or the mouse. Steps are separated by commas and run in order.

| Type | What it is |
|---|---|
| 1, wait 100, Q | Presses 1, waits 100 ms and presses Q |
| hold W 2s | Holds W for two seconds |
| spam E 20 | Presses E 20 times in a row |
| down Shift, 2, release Shift | Presses 2 with Shift held down |
| right click, click 500 300 | Clicks the mouse, also at a point on screen |
| scroll down 3 | Scrolls the wheel three notches |
| type gg wp | Types the text |

#### Type manually

Default: Off.

Switches the field from recording keys to text.

Who it's for: if you need exact pauses.

## Keys by voice, no macro

You don't need a macro for a one-off press.

| Say | What happens |
|---|---|
| “press enter” | Presses the key |
| “hold shift 3 seconds” | Holds the key |
| “spam Q 5 times” | Presses it several times in a row |

## Game profiles

Where: Macros → Game profiles

The same word can press different keys in different games. Make a profile for each game, and its macros work only while it's on.

1. Type the game's name and press “Add profile”.
2. Set the game's exe and the profile turns on with the game.
3. Choose the profile on your macros. “Always” means the macro works everywhere.

| Say | What happens |
|---|---|
| “turn on Dota macros” | Turns on the game profile |
| “turn off Dota macros” | Turns it off |

#### Turn on automatically

The profile turns on when the game starts and off when it closes.

Who it's for: if you play several games.

#### Profile

Default: Always.

Which game this macro works in.

#### Keyboard shortcut

Runs the macro with keys, no voice.

#### Macro is on

Default: On.

Turns the macro off without deleting it.

## Common problems

### I say the word but nothing happens in the game

If the game runs as administrator, run Lucy as administrator too. Otherwise Windows won't let her press keys. Also check that the game's profile is on.

### Can macros get me banned

Yes, in some games. Games with anti-cheat, such as Valorant and FACEIT, may forbid keys pressed by a program. Check your game's rules before turning macros on.

### A macro fired while I was talking

Use a word you rarely say on its own, or turn off “Macros” in Settings → No name. Then the macro fires only after the name.
