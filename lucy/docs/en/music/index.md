# Music in Lucy

How Lucy plays and pauses music, what every switch does and which words to use.

Updated: 2027-01-01. https://kiyo-co.com/lucy/docs/en/music/

## Getting started

Lucy controls the player already installed on your PC. Yandex Music and Spotify get full control. Pause, next track and volume work with any player and with videos in the browser.

1. Add Yandex Music or Spotify to “Quick commands”.
2. Open Computer → Main and turn on “Control music in the background”.
3. Say “Lucy, play my liked songs”.

If the player was opened without Lucy, the first command restarts it once. The song stops for a couple of seconds. After that everything happens in the background and your game stays on screen.

#### Control music in the background

Default: Off.

Lucy presses buttons inside Yandex Music and Spotify without showing their windows. Without it “play my liked songs”, likes, playlists and startup with the PC don't work. Keep in mind: while it's on, other apps on this PC can control the player too.

Example: You're in a game and say “Lucy, play my liked songs”. Music starts and the game stays on screen.

Who it's for: anyone who listens to Yandex Music or Spotify.

## Music stays out of your game

You're playing and say “Lucy, play my liked songs”. Lucy presses the right buttons inside the player herself. The game stays on screen, and the mouse, keyboard and gamepad stay yours.

| Player | What works in the background |
|---|---|
| Yandex Music, Spotify | Liked songs, playlists, song search, likes, repeat |
| Another player, A video in the browser | Pause, next track and volume |

Yandex Music and Spotify need two things: “Control music in the background” is on, and Lucy opened the player. If you opened it yourself, Lucy restarts it once. It's best to do this before you play.

Lucy can press buttons in other apps the same way. How to set it up: [Buttons in apps while you play](https://kiyo-co.com/lucy/docs/en/scenarios/#scenario-press).

## Voice commands

Say Lucy's name before each phrase. You don't have to memorize exact words: “turn it down” and “quieter” mean the same.

### Any player

| Say | What happens |
|---|---|
| “pause”, “resume” | Pauses or resumes a song or a video |
| “next track”, “previous track” | Changes the track |
| “skip forward 30 seconds”, “go back 10 seconds” | Seeks the song or video |
| “what's playing” | Names the artist and the song |
| “volume 30”, “louder”, “quieter” | Changes the volume of the whole PC |
| “spotify volume 30” | Changes the volume of one app only |
| “mute”, “unmute” | Mutes and unmutes the PC |

### Yandex Music

| Say | What happens |
|---|---|
| “play my liked songs” | Plays your liked songs |
| “play calm from my liked songs” | Plays liked songs that match a mood |
| “play my vibe” | Plays My Vibe |
| “play calm music for work” | Plays My Vibe with those settings |
| “play song Believer”, “play music by Michael Jackson” | Finds it and plays the first match |
| “play podcast history” | Finds and plays a podcast |
| “play similar songs” | Plays songs like the current one |
| “add Believer to the queue” | Puts the song next |
| “what's in the queue” | Names the next tracks |
| “like this song”, “remove the like”, “dislike this song” | Rates the current track |
| “put this song on repeat”, “shuffle the songs” | Turns on repeat or shuffle |

### Spotify

| Say | What happens |
|---|---|
| “play my liked songs on spotify” | Plays Liked Songs |
| “play my mix”, “play daily mix 2” | Plays your mix |
| “like this song” | Adds the track to Liked Songs |

## Yandex Music

Where: Scenarios → Integrations → Yandex Music

The card works once Yandex Music is in Quick commands. The line under its name shows whether Lucy can see the player.

### Startup

#### When the PC turns on

Default: Off.

Opens Yandex Music minimized right after you sign in to Windows. Lucy itself must start with Windows too. Doesn't work with the Microsoft Store version.

Example: You turn on the PC and say “Lucy, play my liked songs”. The song starts right away, no need to open the player.

Who it's for: if you listen to music every day.

#### Together with Lucy

Default: Off.

Opens Yandex Music when you start Lucy.

Who it's for: if you start Lucy yourself rather than with the PC.

#### Window after launch

Default: Minimized.

How the player window appears: minimized, full screen or in its own place. For its own place, arrange the window and press “Remember the place”.

Who it's for: if your player lives on a second monitor.

### What to play by voice

#### Liked

Default: Always.

Plays your liked songs. Add a mood and Lucy picks only the matching tracks.

Example: “Lucy, play calm from my liked songs”. Calm tracks from your likes start playing.

#### My Vibe

Default: Off.

Lets you start My Vibe, an endless mix based on your taste.

Example: “Lucy, play my vibe”. My Vibe starts.

Who it's for: if you don't want to pick songs yourself.

#### Mood

Default: Off.

Lets you ask for music by mood: energetic, fun, calm or sad.

Example: “Lucy, play energetic music”. My Vibe switches to energetic tracks.

#### Vibe settings

Default: Off.

Lets you fine-tune My Vibe: for work, sleep, sport, the road or the morning, or unfamiliar, popular and liked tracks.

Example: “Lucy, play calm music for work”. My Vibe starts with calm tracks for work.

#### Your playlists

Default: Empty.

Lucy finds a Yandex Music playlist by its name with no setup. Here you can give a playlist your own word if its name is long or awkward to say.

Example: “Lucy, play the gaming playlist”. The playlist you named “gaming” starts playing.

Who it's for: if you keep your own playlists.

#### Where to look for a playlist

Default: Everywhere.

Where Lucy looks for a playlist by name. “Pinned”: only the ones pinned on the left, the fastest way. “My playlists”: the Collection, your own playlists and the ones you liked. “Everywhere”: pinned ones first, then the Collection. If you don't have such a playlist, Lucy searches all of Yandex Music.

Example: “Lucy, play the workout playlist”. Your playlist with that name starts playing.

### Current song

#### Repeat and shuffle

Default: On.

Turns repeat and shuffle on and off.

Example: “Lucy, put this song on repeat”. The song plays on a loop.

#### Similar songs and queue

Default: On.

Plays music like the current track and adds songs to the queue. A song normally goes next. Say “to the end of the queue” to put it last.

Example: “Lucy, add Believer to the queue”. Believer plays after the current song.

#### Like

Default: On.

Adds and removes a like on the current song.

Example: “Lucy, like this song”. The song goes to your liked songs.

#### Dislike

Default: Off.

Dislikes the song: the player skips it and stops suggesting it. Off by default so it can't happen by accident.

Example: “Lucy, dislike this song”. The song changes and won't come back in My Vibe.

Who it's for: if you train your recommendations.

### No name

#### Like without the name

Default: Off.

While Yandex Music plays, just say “like”. No need to say Lucy's name. It may trigger if someone says the word nearby.

Example: “Like”. Lucy likes the song.

Who it's for: if you like songs often and sit alone.

#### Dislike without the name

Default: Off.

The same for the word “dislike”. Turn on the regular Dislike first.

### Together

#### Listen together (Beta)

Default: Off.

You and your friends hear the same song. One person presses “Create a room” and shares the code, the others enter it and press “Join”. Anyone can pause or change the track. PCs differ by about a second.

Example: You and a friend share a game and a room. You start a song and it plays for both of you.

Who it's for: everyone in the room needs Lucy and Yandex Music with a subscription.

## Spotify

Where: Scenarios → Integrations → Spotify

Lucy controls the Spotify app on your PC. You don't need to sign in through Lucy.

#### Startup

Default: Off.

“When the PC turns on”, “Together with Lucy” and “Window after launch” work the same way as for Yandex Music.

#### Liked Songs

Default: Always.

Plays your Liked Songs.

Example: “Lucy, play my liked songs on Spotify”. Your Liked Songs start in Spotify.

#### My mix

Default: Always.

Plays your Daily Mix. You can name its number.

Example: “Lucy, play daily mix 2”. Daily Mix 2 starts.

#### Like in Spotify

Default: On.

Adds the song to your likes. Lucy can't remove a like there: do it in Spotify itself.

Example: “Lucy, like this song”. The song appears in Liked Songs.

## Volume and other sounds

Where: Computer → Main

#### Lower volume while I listen and reply

Default: On.

Music gets quieter while Lucy listens and replies. Then the volume comes back by itself.

Example: A loud song is playing and you say “Lucy, what time is it”. The music fades, Lucy answers, the music returns.

Who it's for: almost everyone. It helps Lucy hear you.

#### When another app plays sound

Default: Music quieter.

What to do with music when a video or a voice message starts: leave it alone, make it quieter or pause it. The music comes back afterwards.

Example: Music is playing and you open a voice message in Telegram. The music gets quieter while the message plays.

Who it's for: if you watch videos or listen to voice messages over music.

#### What triggers it

Default: Music, video and voice messages.

Which sounds count. “Voice messages only” ignores videos. “Any sound” reacts to games and notifications too.

#### How much quieter

Default: Much quieter.

Three levels: “Barely audible”, “Much quieter” and “A bit quieter”.

### Volume step

Where: Settings → Other

#### “Louder” and “quieter” step

Default: 10%.

How much “louder” and “quieter” change the volume. From 1 to 25%.

Example: Volume is 40 and you say “Lucy, louder”. It becomes 50.

If 10% is too much or too little for your speakers.

### Commands without the name

Where: Settings → No name

#### Music and video

Default: On.

“Pause”, “next” and “back” work without Lucy's name.

Example: “Pause”. The song pauses.

Turn it off if Lucy pauses because of people talking nearby.

#### Volume

Default: On.

Three switches inside. “Louder and quieter” is on. “Volume by number” and “Mute” are off.

Example: “Quieter”. The volume drops by one step.

## Music by name

Where: Computer → Main → Music by name

#### “Play song …”

Default: Yandex Music.

Where to look for a song you name: Yandex Music or Spotify. Lucy plays the first match.

Example: “Lucy, play song Believer”. Believer plays in the chosen player.

Switch it if you use Spotify.

#### “What's playing”

Default: Just say it.

Lucy names the song. She can also open a search for it: only for music from the browser, or always.

Example: A clip plays in the browser and you say “Lucy, what's playing”. Lucy names it. With “Look up music from the browser” she also finds it.

## Recognize a song

If a song plays in a video, a game or in the room, Lucy listens for about 10 seconds, names it and opens a search.

| Say | What happens |
|---|---|
| “recognize this song”, “shazam this” | Listens to the PC sound |
| “what song is playing in the room” | Listens through the microphone |

Lucy sends Shazam a digital fingerprint, not a recording. Speech can't be restored from it.

#### Recognize a song

Default: On.

Allows the command. You'll find it in Computer → Windows shortcuts → Sound and music.

#### Recognize songs via the phone

Default: On.

If the PC can't recognize it, your phone with the Lucy app listens instead. The setting is in Settings → Phone.

Who it's for: if your phone is connected.

## Sleep timer

Where: Computer → Main → Sleep timer

The music fades out and pauses at the time you choose.

| Say | What happens |
|---|---|
| “sleep timer for 30 minutes” | Starts the timer |
| “how long until sleep” | Says how much is left |
| “extend the sleep timer by 15 minutes” | Adds time |
| “cancel the sleep timer” | Cancels the timer |

#### Right away

Default: Nothing.

What to do right after the command: nothing, turn the screen off or lock the PC.

Example: You're in bed and say “Lucy, sleep timer for 30 minutes”. With “Turn the screen off” the room goes dark at once and music plays for half an hour more.

#### At the end

Default: Pause only.

What to do when time is up: just pause, turn the screen off, lock, sleep or shut down the PC.

Pick “Shut the PC down” if you fall asleep to music.

#### No time said

Default: 30 minutes.

How long the timer runs if you just say “sleep timer”.

## Taskbar widget

Where: Computer → Widget

A small player right on the taskbar: artwork, title, buttons and progress. It hides in full-screen games.

#### Taskbar widget

Default: Off.

Shows the widget. Works when the taskbar is at the bottom or top of the screen.

Who it's for: if you want to see the song and change it with the mouse.

#### Artwork, player buttons, track progress

Default: On.

What the widget is made of. Each part can be hidden separately.

Hide parts if the taskbar is crowded.

#### Like, dislike and shuffle buttons

Default: Off.

Add buttons to the widget. Like works with Yandex Music and Spotify, dislike only with Yandex Music.

#### Seek with the bar

Default: Off.

Click the progress bar to seek. Off so you don't hit it by accident.

#### Volume with the wheel

Default: On.

Scroll over the widget to change the volume.

#### Equalizer

Default: Off.

Bars that move with the music. They don't change the sound.

#### Hide music when paused

Default: Off.

Removes the player from the taskbar while music is paused. “Hide after pause in” sets a delay of up to 10 seconds.

#### Match artwork color

Default: On.

Tints the widget with the artwork colors.

#### Timer next to the music

Default: On.

Shows a running timer next to the player instead of replacing it.

#### Whose music to show

Default: All players.

Which players to follow: all, only checked ones or all except checked.

Example: You choose “All except checked” and check the browser. Browser videos no longer show up in the widget.

#### Work more precisely

Default: Off.

Updates the widget, lyrics and in-game animations more often. Motion is smoother but the PC works harder.

For powerful PCs only.

## Song lyrics

Where: Computer → Widget → Song lyrics

Lucy shows lyrics in time with the song, karaoke style. Lyrics come from the open LRCLIB database, so some songs don't have them.

| Say | What happens |
|---|---|
| “show the lyrics” | Shows lyrics in the widget |
| “show the lyrics on screen” | Shows big lyrics on screen |
| “hide the lyrics” | Hides the lyrics |

#### In the widget (Beta)

Default: Off.

Shows the current line in the widget. “As the main line” puts it in place of the song title.

#### Big on screen (Beta)

Default: Off.

Shows the line in big letters over all windows. Choose the place, bottom or top, and a text size from 18 to 72.

Who it's for: if you like to sing along.

#### Line style

Default: Karaoke.

How a line appears: Karaoke, Word by word, Smooth, Wave, Pop up, Typewriter or Neon.

#### Wrong lyrics

Buttons for the current song. “Earlier” and “Later” shift lines by half a second, “Another version” picks different lyrics, “Don't show lyrics for this song” hides them for good.

## Common problems

### Lucy replies but music doesn't start

Check that Yandex Music or Spotify is in Quick commands and that Computer → Main → “Control music in the background” is on. Then open the player's card in Scenarios → Integrations. If it says the player wasn't opened through Lucy, restart it with the button there.

### The player restarted by itself

The player was opened without Lucy and she needed access to it. It happens once. To avoid it, turn on “When the PC turns on” in the player's card.

### The player starts with Windows on its own, not through Lucy

Turn it off in Windows Settings → Apps → Startup. Then turn on “When the PC turns on” in Lucy.

### The wrong song plays

Name the artist too: “Lucy, play song Believer by Imagine Dragons”. Lucy plays the first match the player finds.

### Music gets quieter by itself

That's “When another app plays sound”: a video or a voice message started. Choose “Leave music alone” in Computer → Main.

### Music pauses while people talk

Lucy heard “pause” without her name. Turn off “Music and video” in Settings → No name.

### Buttons and the widget don't see the player

Sometimes the Windows service behind media players hangs. Say “Lucy, fix the media player” and Lucy restarts it. Windows will ask for permission.

### No lyrics, or they run late

If there are no lyrics, LRCLIB doesn't have them. If lines run early or late, use “Earlier” and “Later”. Timing is best when Yandex Music is opened through Lucy.
