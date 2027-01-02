# Name and voice in Lucy

How to call Lucy so she hears you, which voice she answers with and what works without the name.

Updated: 2027-01-02. https://kiyo-co.com/lucy/docs/en/voice/

## The name

Where: Settings → General

#### Assistant name

Default: Lucy.

The name she answers to. You can type your own, names with two or three syllables work best. The default name is heard best because it has its own neural network.

#### How to call me

Default: Just the name.

Just “Lucy”, “Hey, Lucy” or “Ok, Lucy”. With a word in front there are fewer accidental triggers.

Who it's for: if someone at home has the same name.

#### Gender

Default: Match the name.

Feminine or masculine. It matters in Russian, where verbs change.

#### Name sensitivity

Default: Normal.

Not responding: set High. Waking up by mistake: set Low.

#### Command right after the name

Default: On.

You can say the name and the command without a pause.

Example: “Lucy, open Steam” in one breath. Steam opens, no need to wait for the sound.

## Helping her hear you

Where: Settings → Microphone

#### Listen to microphone

Default: On.

The main hearing switch. When it's off Lucy hears nothing, not even her name.

1. Choose the right microphone. If it's unplugged, Lucy waits until it's back.
2. Stay silent and watch “Microphone level”. If it's bright in silence, the microphone picks up other sound.
3. Press “Train name recognition” and say the name 8 times the way you usually do. Everyone who calls her should record.

#### Train name recognition

Remembers how you say the name. The recording stays on the PC.

Who it's for: if Lucy only hears you some of the time.

#### Learn from my calls

Default: On.

Every successful call helps Lucy recognize you. The sound stays on this PC.

#### Watch a movie with me

Default: Off.

While a movie or game runs, Lucy sometimes quietly asks you to call her to learn to hear you over noise.

Who it's for: if you listen through speakers.

#### What I heard

Recent phrases as Lucy understood them. Use “That was the name” and “Wasn't me” to correct her.

#### Keep recent phrases even when this page is closed

Default: 5.

How many phrases to keep: 3, 5, 10 or none.

### Teaching your words

#### Train “stop” recognition

Record “stop” words so speech cuts off at once.

#### Teach my own words

Volume and music commands get “Teach” and “Didn't say it” buttons: record how you say them.

#### Add a variant as text

If “What I heard” shows another word instead of the name, type it in and Lucy will respond to it.

#### Learned variants

Words Lucy takes for her name. Remove the wrong ones.

#### Learned phrases

Phrases you taught her. “Forget” removes any of them.

#### Hearing check

Uses your recordings to see how often Lucy hears the name and how often she's wrong.

### Speech model

#### Language and speech model

Default: Russian and English.

The model Lucy understands speech with. “Russian and English” suits almost everyone, it's the most accurate and the lightest. Under “Other languages and models” there are Russian uncompressed, Russian small, English, 25 languages and Multilingual by OpenAI.

#### Speech recognition device

Default: CPU.

On the processor or the graphics card. The processor is better for gaming: the graphics card stays free.

### Noise and speakers

Where: Settings → General → Hearing

#### Noise suppression

Default: On.

Removes fan hum and background noise.

#### Ignore own speakers

Default: On.

Removes your speakers' sound from the microphone, so you can call Lucy over music and interrupt her.

#### Headphones mode

Default: On.

With headphones there's no echo to remove, so the name is heard better. With speakers it switches back by itself.

#### Adapts to noise

Default: Off.

Listens harder for the name in noise and normally in silence. Uses a little CPU.

#### Clean sound (trial)

Default: Off.

Removes microphone hiss and ringing. If Lucy hears you worse, turn it off.

## Only known voices

Where: Settings → Microphone → Only known voices

Lucy can obey only people whose voice is recorded. Voices from Discord, videos and streams are ignored.

1. Download the voice model. It runs on your PC, your voice never leaves it.
2. Press “Add voice” and read the phrases on screen.
3. Turn on “Check voice before every command”.

#### Check voice before every command

Default: Off.

Compares the voice with the recorded ones. If it isn't recognized, the command doesn't run.

Who it's for: if you don't live alone or you stream.

#### Strictness

Default: Normal.

Not obeying you: Soft. Obeying others: Strict.

#### Add voice

Records another person's voice. A voice model is downloaded once for this. “Listening to this voice” can be turned off for each person.

#### What to call you

What Lucy calls the owner of this voice.

#### Own phrases

Default: Empty.

The same phrase can mean different things for different people.

Example: Two people say “my music”. Each one gets their own.

Families sharing one PC.

## Commands without the name

Where: Settings → No name

Short commands can work without the name. Say just the command: “pause” works, “pause it, I'm stepping away” doesn't. AI questions always need the name.

#### Words without the name (Beta)

Default: Off.

Lucy always hears “louder” and “quieter”, and “next” and “back” while music plays. A separate small network handles them, so the response is almost instant.

### Command groups

#### Macros

Default: On.

Words from Macros, for example “shield”.

Who it's for: gamers: there's no time for a name in a fight.

#### Timer

Default: Off.

“Timer for 5 minutes”, “cancel timer”.

#### Screenshot and clip

Default: Off.

“Screenshot”, “clip that”.

#### Lock

Default: Off.

“Lock the computer”.

#### Quick commands

Default: Off.

“Open …” and “close …” without the name.

#### Your phrases

Default: Empty.

Any command Lucy knows, said in full.

Example: You added “open discord” and say it. Discord opens without the name.

#### Only short phrases in games

Default: On.

In games Lucy treats long phrases as conversation and skips them.

Music and volume without the name are covered in Music.

### Other ways to call

Where: Settings → General → More hearing settings

#### Listen for a follow-up

Default: No, only by name.

For 7 seconds after a command you don't need the name. Turn it on after commands, or after commands and answers.

Example: “Lucy, louder”, then just “louder”. The volume goes up again.

#### Double clap (Beta)

Default: Off.

Two claps or snaps instead of the name. They can make Lucy listen, pause music or run your command.

#### Clap sensitivity

Default: Normal.

High hears even a soft snap, Low only a loud clap.

#### Gamepad push-to-talk

Default: Off.

Hold a button combo on the gamepad and speak without the name.

Who it's for: if you play with a gamepad.

## Reply voice

Where: Settings → Voice and sounds

#### Speak replies

Default: On.

AI answers, weather and timers are spoken. Turn it off and Lucy replies with text.

#### Voices

Choose and download a voice, each one has a “Listen” button. Download a Russian and an English voice and each reads its own language. They work offline.

#### Speech rate

Default: Normal.

Slower, normal or faster.

#### Quieter at night

Default: Off.

From 23:00 to 8:00 Lucy speaks quietly and briefly, the rest is on screen.

Who it's for: if you stay up while others sleep.

#### “Stop” with a shortcut

Cuts off speech, an AI answer or a scenario at once. If it isn't set, Ctrl+Alt+Backspace works while Lucy is busy.

#### Voice volume

Default: Normal.

Quieter, normal or louder. The PC volume doesn't change.

#### Stress and «ё»

The Russian voice puts stress by meaning. Needs a 38 MB download.

#### Stop key ends listening

Default: On.

If Lucy started listening by mistake, the Stop shortcut ends it.

### Which voices there are

| Pack | Who's in it |
|---|---|
| Russian voices | Vera, Anna, Maria, Dmitry, Alexey |
| Russian voices: Sveta and Masha | Sveta and Masha |
| Russian voices: Olga, Artyom and 8 more | Ten voices in one pack |
| English voices | American and British |
| Old English voices | From past versions, pick or delete them |

Lucy's short sounds and choosing headphones: [Sounds](https://kiyo-co.com/lucy/docs/en/sounds/).

## How Lucy understands you

Where: Settings → General → Hearing

| Say | What happens |
|---|---|
| “no, I said open steam” | Corrects the last command and remembers the fix |
| “what did you just do” | Tells how she understood your last phrase and what she did |

#### Wait for the full command

Default: 4 s.

If you pause mid-sentence, Lucy waits.

Who it's for: if you think mid-sentence.

#### “Did you mean…”

Default: On.

If a command isn't clear, Lucy offers two or three similar ones. Say “the first one” or click.

#### “Say it again” hint

Default: On.

If Lucy almost caught the name, a hint shows up next to the character.

#### “No, I said …”

Default: On.

Correct her by voice and Lucy does the right thing and remembers the fix.

Example: “Lucy, open Steam” and she hears “stem”. “No, I said Steam”. Steam opens, and next time she gets it right away.

#### Remembers what you're talking about

Default: On.

Understands short follow-ups to the previous command and to her own question: “close it”, “in an hour”, “no, 10”, “and now Discord”. She remembers the previous command for three minutes and her shutdown question for five. She never does anything risky without your “yes”.

Example: “Lucy, open Steam”, then “Lucy, close it”. Steam closes. And if you answer “in an hour” to “Shut down the computer now?”, Lucy asks about shutting down in an hour.

#### Understand by meaning

Default: Off.

Understands your own wording offline and without AI. Downloads 135 MB once and uses about 200 MB of memory.

Example: “Lucy, hide all the windows”. The windows minimize.

#### My words

Default: Empty.

Add the correct spelling of games, apps and names that Lucy gets wrong.

### Voice typing

| Say | What happens |
|---|---|
| “type hello, back in an hour” | Types the text at the cursor |
| “start voice typing” | Types everything you say at the cursor |
| “stop”, “cancel” | Turns voice typing off and keeps the text. Esc, the Stop shortcut and the “Stop voice typing” button in the widget and the command window do the same |

#### Clean voice typing

Default: On.

Leaves out “um”, “uh” and repeated words.

#### Numbers as digits

Default: On.

Types “twenty five” as “25”.

#### No period in chats

Default: On.

In messengers there's no period at the end of a message.

## Common problems

### Lucy wakes up by herself

Press “Wasn't me” next to the phrase in Settings → Microphone → What I heard: Lucy saves the sound to learn to skip it. If it happens often, set the sensitivity to Low or use “Hey, Lucy”.

### Doesn't hear over music

Check that “Ignore own speakers” is on and the sound comes from the PC Lucy runs on. She can't remove the sound of a TV or someone else's speaker.

### Lucy doesn't speak

The voice may not be downloaded. Open Settings → Voice and sounds and check that a voice is downloaded and “Speak replies” is on.
