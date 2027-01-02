# Phone and smart home in Lucy

How to control your PC from a phone and your lights from the PC.

Updated: 2027-01-02. https://kiyo-co.com/lucy/docs/en/phone/

## Pairing your phone

Where: Settings → Phone

### Android

1. Turn on “Control Lucy from your phone”. If Windows asks about the firewall, allow access on private networks.
2. Point your phone's camera at the “Android app” code and install Lucy.
3. In the app, tap “Scan QR code” and point the camera at the second code on the PC screen.

At home the phone and PC talk over Wi-Fi. Elsewhere commands go over the internet, encrypted. The PC must be on.

### iPhone

There's no iPhone app yet. Open the code with the camera and the remote appears in the browser. It works only at home over Wi-Fi and the connection isn't protected, so use it only on your own home network.

#### Browser remote

The code for iPhone and phones without the app.

## What the remote can do

| Tab | What it is |
|---|---|
| Commands | Say or type any command, run a scenario |
| Volume and music | Overall volume, volume of each app, pause and tracks |
| Screen | A touchpad, a keyboard and a snapshot of the PC's screen |
| Files | “Share → Lucy” sends a photo or file to the PC |

It works the other way too, from the PC to the phone.

| Say | What happens |
|---|---|
| “where's my phone” | Your phone rings, even on silent |
| “send to my phone: buy bread” | Sends the text to your phone |

## Phone settings

#### Control Lucy from your phone (Beta)

Default: Off.

Turns on the link with your phone.

#### Folder for files from the phone

Where photos and files you send are saved.

#### Link instead of the QR code

If the code won't scan, send the link to your phone and paste it in the app.

#### Unlink all phones

The old code stops working and phones need to be paired again. Press it if you lost your phone.

## Smart home

Where: Settings → Smart home

Lucy controls lights, plugs and switches from the Yandex smart home app and Smart Life.

### Yandex

1. Press “Sign in”. Yandex's site opens.
2. Enter the code Lucy shows. She never sees your password.

### Smart Life and Tuya

1. Create a Smart Home project on iot.tuya.com.
2. There, open Link App Account and scan the code with the Smart Life app.
3. Paste the Access ID and Access Secret into Lucy and press “Connect”.

| Say | What happens |
|---|---|
| “turn on the light”, “turn off the light” | Controls the lights |
| “light to 30” | Changes the lights' brightness |
| “run the movie scenario” | Runs a scenario from the Yandex app |

#### Data center

Smart Life only: Europe, America, China or India, the same as in your account.

#### Scenes by name

Default: On.

Say the name of a scene from the Yandex app and it runs.

Example: “Lucy, good night”. Runs the scene with that name.

#### Station announces

Default: Nothing.

What the speaker says when a timer or reminder goes off: nothing, what happened, your own text or an Alice scene. In your text {что} becomes the event and {время} the time.

#### Speaker directly (Beta)

Lucy sends text, music and timers to a Yandex speaker. This way is unofficial and Yandex may turn it off.

Example: “Lucy, say dinner is ready on the speaker”. The speaker says it out loud.

Who it's for: if you have a Yandex speaker.

## Common problems

### The phone won't connect

Check that the PC is on, Lucy is running and “Control Lucy from your phone” is on. At home the phone must be on the same Wi-Fi, and Windows Firewall must allow Lucy on private networks.

### Lucy doesn't see a light

Add it in the Yandex smart home app or Smart Life, then press “Refresh” in Lucy.
