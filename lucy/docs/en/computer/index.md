# Computer in Lucy

Windows, screenshots, brightness, power, timers and instant answers by voice.

Updated: 2027-01-02. https://kiyo-co.com/lucy/docs/en/computer/

## Windows commands

These commands work right away, without AI and almost all of them offline. Say the name first.

### Windows and desktop

| Say | What happens |
|---|---|
| “show desktop”, “minimize all” | Clears windows out of the way |
| “restore all windows” | Brings them back |
| “maximize the window”, “minimize this window” | Changes the active window |
| “snap window left” | Snaps the window to half the screen |
| “move window to the left monitor” | Moves the window |
| “always on top” | The window stays above the others |
| “new desktop”, “previous desktop” | Creates or switches a virtual desktop |

### Screenshots and clips

| Say | What happens |
|---|---|
| “take a screenshot” | Captures the whole screen |
| “screenshot a region”, “screenshot this window” | Captures a part of the screen or one window |
| “clip that” | Saves the last seconds of gameplay with Xbox Game Bar |

### Text and browser

| Say | What happens |
|---|---|
| “copy that”, “paste it”, “undo” | Same as Ctrl+C, Ctrl+V and Ctrl+Z |
| “paste slot two” | Pastes what you copied before |
| “new tab”, “close this tab”, “refresh the page” | Controls the browser |
| “switch keyboard layout” | Changes the keyboard language |
| “show numbers”, “click 5” | Puts numbers on a window's buttons and clicks one |

### System

| Say | What happens |
|---|---|
| “brightness 50” | Changes the screen brightness |
| “dark mode”, “turn on night light” | Changes how Windows looks |
| “turn on wifi” | Turns Bluetooth and Wi-Fi on or off |
| “do not disturb” | Hides notifications |
| “switch to headphones” | Changes the sound device |
| “disk space”, “cpu usage” | Tells how your PC is doing |

### Power

| Say | What happens |
|---|---|
| “lock my pc” | Locks the screen |
| “shut down the computer in an hour” | Asks “yes” or “no” first |
| “cancel shutdown” | Cancels it |
| “restart the computer”, “put the computer to sleep” | Also with a question |

Before anything that can't be undone Lucy always asks. Answer by voice or with a button.

## Choosing your commands

Where: Computer → Windows shortcuts

Every command can be turned off. Next to it are the keys it presses and a warning if it's risky.

Off at the start: close window, turning on Magnifier and Narrator, HDR, emptying the recycle bin and temp files, signing out of Windows, Game Bar recording and AI rewriting of selected text. Turn on what you need.

| Group | What's inside |
|---|---|
| Desktop | Show desktop, virtual desktops |
| Windows | Alt+Tab, minimize, maximize, other monitor |
| Start and search | The Start menu and Windows search |
| Windows apps | File Explorer, Task Manager and others |
| Windows panels | Notifications, projector, second screen |
| Screenshots and recording | Screenshots, recording and clips |
| Text and clipboard | Copy, paste, clipboard, emoji |
| Language and keys | Keyboard layout and “press …” |
| Browser | Tabs, incognito, zoom, reload |
| Accessibility | Magnifier, Narrator, on-screen keyboard |
| System | Bluetooth, Wi-Fi, brightness, HDR, recycle bin |
| Power | Shut down, restart, sleep, lock the PC |
| Sound and music | Volume, pause, track, like |
| Instant answers | Coin, dice, dates, unit and time zone conversion |

All the phrases with examples are in Lucy too: Computer → Main → What you can say.

## Timers and quick answers

### Time

| Say | What happens |
|---|---|
| “timer for 10 minutes”, “pizza timer 12 minutes” | Sets a timer, you can run several |
| “how much time is left” | Tells what's left |
| “remind me at 6 pm to call mom” | Reminds you at that time |
| “wake me up at 7:30” | Sets an alarm. The PC must be on |
| “what are my reminders” | Lists them |

### Instant answers

| Say | What happens |
|---|---|
| “what's the weather”, “do I need an umbrella” | Weather in your city |
| “dollar exchange rate” | The rate in your currency |
| “what is 25 times 4”, “15 percent of 2000” | Does the math |
| “5 feet in meters” | Converts units |
| “what time is it in London” | Time in another city |
| “how many days until December 15” | Counts the days |
| “flip a coin”, “roll two dice” | Decides for you |

You can end a question with “copy the answer” or “send it to my phone”.

## Search and snippets

Where: Computer → Main → Search

#### “Search for …”

Default: Open browser.

What “search for” does: opens the browser or answers with AI.

Example: “Lucy, search for a pancake recipe”. The browser opens with results.

#### Search engine

Default: Google.

Google or Yandex. “Search YouTube for …” always uses YouTube.

#### Text snippets

Default: Empty.

Your text by a short name. It's pasted at the cursor.

Example: “Lucy, paste my email”. Your address appears.

Who it's for: if you often type the same thing.

## Request history

Where: Computer → Request history

See what Lucy did, what failed and who answered: Lucy herself, AI or your own command.

#### Which requests to show

Default: All.

All, only those that worked or only failures.

#### Clear

Erases the whole history.

## Widget

Music, timers and Lucy's replies right on the taskbar. The widget has its own section: [What the widget shows](https://kiyo-co.com/lucy/docs/en/widget/#widget-what).

## Apps and quiet hours

Where: Settings → Other → Quiet hours

#### No sounds at night

Default: Off.

Reminders arrive silently, from 23:00 to 8:00 by default. The alarm always rings.

#### Lucy sounds

Default: Same as daytime.

How much quieter Lucy sounds during quiet hours.

### Discord

| Say | What happens |
|---|---|
| “mute me in discord” | Mutes your microphone in a call |

#### Switch to Discord

Default: On.

To press the keys, Lucy opens Discord for a moment and returns to your window. If the shortcuts are already set in Discord, enter them and turn this off.

#### Profile status

Default: On.

Friends see “Playing Lucy” and what she's doing.

### OBS

Enter the WebSocket port and password from OBS. The password stays on this PC.

| Say | What happens |
|---|---|
| “start streaming”, “stop recording” | Controls the stream and recording |
| “scene game” | Switches the scene |

#### “Make a clip” through OBS

Default: Off.

Saves the OBS replay buffer instead of using Xbox Game Bar.

Streamers.

### Google Calendar

Paste the secret iCal link from your Google Calendar settings. Lucy only reads events, and the link stays on this PC.

| Say | What happens |
|---|---|
| “what's my day” | Weather, events and reminders in one phrase |
| “what's in my calendar tomorrow” | Names the events |

Where: Settings → Other → Google Calendar

### Back up and transfer

Where: Settings → Other → Back up and transfer

“Save to file” puts your commands, macros and settings in one file. Keys, notes and history aren't included.

## Common problems

### The monitor's brightness doesn't change

Turn on DDC/CI in the monitor's own menu. Without it Windows can't control the brightness.

### “Clip that” saves nothing

Background recording must be on in Windows Settings → Gaming → Captures.

### A command doesn't work on one window

That window runs as administrator. Run Lucy as administrator too.
