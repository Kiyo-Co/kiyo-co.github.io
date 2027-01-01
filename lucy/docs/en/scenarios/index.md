# Scenarios in Lucy

One phrase runs many actions in order. Or the scenario starts by itself.

Updated: 2027-01-01. https://kiyo-co.com/lucy/docs/en/scenarios/

## Your first scenario

Where: Scenarios

1. Press “New scenario” and type a phrase, for example “game mode”.
2. Add steps: click the blocks or drag them.
3. Put the steps in order and press “Save”.
4. Say “Lucy, game mode”.

A scenario like this can open Steam and Discord, switch the sound to headphones and set the volume to 40.

To stop a scenario, press Esc or say “Lucy, stop”.

#### Suggested scenarios

Ready-made scenarios for apps on your PC. One click adds them.

Who it's for: if you're just starting.

## Blocks

A scenario is made of blocks. They run from top to bottom.

### Basic

| Block | What it is |
|---|---|
| Open, Close | An app, game, folder or site |
| Command | Any phrase Lucy understands by voice |
| Windows action | Volume, brightness, desktop and more |
| Pause | Waits seconds or minutes |
| Keys, Hold, Spam, Text | Press, hold, press many times, type |
| Click, Scroll | The mouse at a point on screen |
| Press in app | Finds a button by its name and presses it without moving the mouse |
| Window layout | Puts windows in the places you saved |

If you can choose between “Click” and “Press in app”, take the second. A click hits a point and misses if the window moves.

### Smart

| Block | What it is |
|---|---|
| If, Else | Runs steps only if music is playing, a game is running, it's evening and so on |
| Ask | Lucy asks your question and waits for “yes” or “no” |
| Together | Several steps at the same time |
| While | Repeats steps while the condition is true |
| Warn | Shows a window before closing a game or shutting down |

## Buttons in apps while you play

The “Press in app” block finds a button by its name and presses it. The mouse doesn't move, the keyboard and gamepad stay with the game, and the app's window doesn't come forward.

1. Add the “Press in app” block to a scenario and show Lucy the button.
2. Turn on “Control music in the background” in Computer → Main. It's not just for music players.
3. Open the app through Lucy. Then buttons work even behind a full-screen game.

Not every app fits. Apps built like a website in their own window work best, for example Yandex Music and Spotify. Some others may flash their window over the game for a moment. Background access is never used for Discord because its rules forbid it.

## Starting without your voice

A scenario can start by itself. Add an “Event” block to it.

| Event | What it is |
|---|---|
| Time of day | Every day at this time if the PC is on |
| An app or game opened | When you start it |
| Any game started | When a Steam game or any full-screen game starts |
| Headphones connected | When headphones or speakers appear |
| PC woke up | When the PC wakes from sleep |

#### Keyboard shortcut

Runs the scenario with keys.

#### Run

A button on every scenario. Handy for testing.

#### Turn the scenario off

A scenario that's off stays in the list but never runs.

#### New group

Keeps scenarios together. A group can be collapsed or turned off as a whole.

Who it's for: if you have many scenarios.

## Sharing with a friend

#### File on the desktop: run it or give it to a friend

Saves the scenario as a .lucy file. A double-click runs it for you, and you can send the file to a friend. There's also a code that's easy to paste into a chat.

#### Code or .lucy file

Adds someone else's scenario. First Lucy shows its steps and warns you if it starts by itself, types text or shuts down the PC.

Add scenarios only from people you trust. A scenario can open apps and press keys.

## Common problems

### Blocks are red and the scenario won't save

Something is missing in a red block, and it says what. Fill it in or remove it.

### Lucy can't find a button in an app

The app was updated or the button is in another section. Press “Pick another” and show the button again. If the button may be missing, choose “Skip and go on”.

### The name is already taken

A command, macro or another scenario already has it. Lucy shows which one. Choose another phrase.
