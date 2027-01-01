# Scenarios in Lucy

One phrase runs many actions in order. Or the scenario starts by itself.

Updated: 2027-01-02. https://kiyo-co.com/lucy/docs/en/scenarios/

## Your first scenario

Where: Scenarios

1. Press “New scenario” and type a phrase, for example “game mode”.
2. Add steps: click the blocks or drag them.
3. Put the steps in order and press “Save”.
4. Say “Lucy, game mode”.

This scenario opens Steam and Discord, turns the sound down and plays your music:

1. Open: Steam
2. Open: Discord
3. Windows action: volume 40
4. Yandex Music: Liked

To stop a scenario, press Esc or say “Lucy, stop”.

#### Suggested scenarios

Ready-made scenarios for apps on your PC. One click adds them.

Who it's for: if you're just starting.

## Blocks

A scenario is made of blocks that run from top to bottom. The color and the icon show what a block is about.

### Programs

| Block | Example | What it does |
|---|---|---|
| Open | Steam | Opens an app, game, folder or site. |
| Close | Discord | Closes an app or game. |
| Press in app | “Calm” | Finds a button in an app by its name and presses it without moving the mouse. |
| Window layout | 3 windows | Puts windows in the places you saved. |
| Warn | in 30 s | Shows a window before closing a game or shutting down the PC. |
| Full screen | Active window | Makes a window full screen. |
| Minimize window | Active window | Minimizes a window. |
| Back to window |  | Brings back the window you had in front before the start. |

### Music

| Block | Example | What it does |
|---|---|---|
| Yandex Music | Liked | Plays your liked songs or My Vibe in Yandex Music. |

### Keyboard

| Block | Example | What it does |
|---|---|---|
| Keys | Ctrl+Shift+M | Presses a key or a shortcut. |
| Hold | W, 2 s | Holds a key down. |
| Spam | E, 5 times | Presses a key many times in a row. |
| Text | gg wp | Types text for you. |

### Mouse

| Block | Example | What it does |
|---|---|---|
| Click | A point on screen | Clicks the point you picked. |
| Scroll | Down | Turns the mouse wheel. |
| Back to cursor |  | Puts the cursor back where it was. |

### Control

| Block | Example | What it does |
|---|---|---|
| If | music is playing | Runs the steps only if the condition is true. “Else” covers the other case. |
| Ask | Play music? | Asks your question and waits for “yes” or “no”. |
| While | music is playing | Repeats the steps while the condition is true. |
| Together |  | Runs several steps at the same time. |
| Pause | 5 s | Waits seconds or minutes. |
| Sleep timer | 30 min | Sets a sleep timer for music. |
| Command | what's the weather | Runs any phrase Lucy understands by voice. |
| Lucy's mic | Turn off | Turns Lucy's listening off or on. |

### Windows

| Block | Example | What it does |
|---|---|---|
| Windows action | volume 40 | Volume, brightness, desktop and more in Windows. |
| Display | Second screen | Chooses which monitor shows the picture. |

### Smart home

| Block | Example | What it does |
|---|---|---|
| Home scene | Evening | Runs a smart home scene. |

### Events

| Block | Example | What it does |
|---|---|---|
| Event | Any game started | Goes first. The scenario starts by itself, without your voice. |

If you can choose between “Click” and “Press in app”, take the second. A click hits a point and misses if the window moves.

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
