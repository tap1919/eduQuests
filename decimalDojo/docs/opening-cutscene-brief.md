# Decimal Dojo: Opening Cutscene Art Brief

**Story:** Kage and his three bandits (Rocco, Vex, Brutus) raid the dojo and steal the Decimal Scrolls. Sensei asks the new student to train and win them back.

## What I assumed (tell me if you want any of these changed)

- **Format:** a 6-panel animated comic, built the same way as the Kage ending cutscene. Each panel has a painted background, with characters layered on top as separate cut-outs. That lets me add light motion: slow pans, a door-burst screen shake, characters sliding in, and scrolls glowing.
- **Voice:** Sensei narrates in the same ElevenLabs voice as the lesson videos ("Bob - Calm"). I'll record it. Every line also shows as a caption.
- **Length:** about 45 seconds.
- **When it plays:** automatically the first time the game opens on a computer, before the name screen. A **Skip** button is always visible, and a "▶ Story" button on the title screen replays it.
- **Music and sound effects:** made in code (gong, door crash, wind). No audio files are needed from you.

## Shot list

| # | Scene | Characters on screen | Caption / Sensei line | Motion |
|---|---|---|---|---|
| 1 | Dojo on a hill at night, lanterns glowing | none | "For a hundred years, the Decimal Dojo has guarded the Scrolls of Place Value." | Slow pan down from moon to dojo |
| 2 | Scroll hall: six glowing scrolls on a shrine shelf | Sensei (proud, hand toward shelf) | "Six scrolls. Six skills. Every student who learns them becomes stronger." | Scrolls pulse with light |
| 3 | Dojo doors smashed open, moonlight and smoke | Kage (leaping in), bandits behind as silhouettes | "Until one night... the shadows came." | Screen shake, Kage slides in |
| 4 | Scroll hall, messy, shelf being emptied | Rocco, Vex, Brutus running with loot; Sensei (worried) | "Kage's bandits took every scroll!" | Bandits dash across screen |
| 5 | Rooftop under a full moon | Kage holding a scroll up high | Kage: "Without these scrolls, no one will ever master decimals!" | Kage's scarf flutters, fade to black |
| 6 | Scroll hall, empty shelf, warm lantern light | Sensei (bowing, hand out to the viewer) | "I need a new student. Train with me, earn your belts, and win the scrolls back. Will you join the dojo?" | Slow zoom on Sensei, then **Decimal Dojo** title and "Begin" button |

## Art needed (15 images)

### A. Backgrounds (5 images)

- **Size:** **1920 × 880 px** (the cutscene area is 960 × 440, drawn at 2x).
- **Format:** PNG or JPG, not transparent, with **no characters and no text**.
- **Layout:** keep the floor line at about **93% of the height** (y ≈ 816 px) for indoor scenes, and keep the center fairly calm because characters stand there.
- **Style for every background:** "Wide side-view cartoon background, flat cel-shaded style with thick dark outlines, rich colors, matches chunky cartoon fighting-game sprites, no characters, no text, 1920x880."

**BG1 (dojo-night.png):**
> Wide side-view cartoon background of a traditional Japanese-style martial arts dojo on a grassy hill at night, big full moon above, red paper lanterns glowing along the path, pine trees, stars, a wooden sign over the gate with a big decimal point symbol. Flat cel-shaded style with thick dark outlines. No characters, no text. 1920x880.

**BG2 (scroll-hall.png):**
> Wide side-view cartoon background of the inside of a dojo scroll hall, polished wooden floor across the bottom, a carved wooden shrine shelf in the center-left holding six rolled scrolls that glow softly gold, paper wall panels, hanging lanterns, warm light. Flat cel-shaded style with thick dark outlines. No characters, no text. 1920x880.

**BG3 (doors-burst.png):**
> Wide side-view cartoon background of a dojo's big wooden front doors smashed open from outside at night, splinters flying, cold blue moonlight and drifting smoke pouring through the doorway, a tipped-over lantern on the floor. Dramatic but kid-friendly. Flat cel-shaded style with thick dark outlines. No characters, no text. 1920x880.

**BG4 (scroll-hall-messy.png):** use BG2 as the reference image so it matches.
> Same dojo scroll hall as the reference, but ransacked: the shrine shelf is empty, scroll ribbons and a few loose grains of rice on the floor, a practice-board rack knocked over, one lantern swinging crooked. Flat cel-shaded style with thick dark outlines. No characters, no text. 1920x880.

**BG5 (rooftop-moon.png):**
> Wide side-view cartoon background of curved dojo rooftop tiles at night, an enormous full moon behind, wispy purple clouds, distant mountains, the roof ridge running across the lower third so a character can stand on it. Flat cel-shaded style with thick dark outlines. No characters, no text. 1920x880.

Panel 6 reuses BG4 with warmer light, which I'll add in code.

### B. Sensei (4 poses, new character)

Sensei has no art in the game yet. All four poses use the same rules as the bandit brief:
- A **transparent PNG** at **512 × 512 px**.
- Feet on the bottom edge, with the character about 430 px tall.
- Facing **left** unless the pose says otherwise.
- Make pose 1 first and use it as the reference image for the rest.

**Sensei description (use in every prompt):**
> Full-body cartoon fighting-game character, chunky style with thick dark outlines and flat cel shading. A kind, elderly martial arts master, short and sturdy, with a long white beard, bushy white eyebrows, a bald head with a small white topknot, a light-grey gi with navy-blue trim, a black belt with three gold stripes, and a wooden walking staff. Warm, wise smile. Transparent background, feet at the bottom edge, 512x512.

| File | Pose line to add |
|---|---|
| sensei-front.png | Facing the camera, both hands resting on top of the staff, calm smile. |
| sensei-present.png | Side view facing LEFT, one open hand sweeping out to the left as if showing off a treasure, proud smile. |
| sensei-worried.png | Side view facing LEFT, leaning on the staff, one hand on his forehead, worried eyebrows, mouth open in surprise. |
| sensei-invite.png | Facing the camera, a small respectful bow, one open hand held out toward the viewer as an invitation, gentle hopeful smile. |

### C. Kage (2 new poses)

Use the current Kage sprite sheet as the reference image so he matches exactly: grey topknot, black mask, black gi with gold trim, red scarf and red belt.

| File | Prompt |
|---|---|
| kage-leap.png | Same character as the reference, mid-air flying leap toward the LEFT, one knee up, arms spread, red scarf streaming behind, fierce eyes. Transparent background, 512x512. |
| kage-scroll.png | Same character as the reference, standing facing LEFT on one foot on a rooftop edge, one arm raised high holding a glowing golden rolled scroll, smug eyes above the mask, scarf blowing. Transparent background, feet at the bottom edge, 512x512. |

### D. Bandits (1 new pose each)

Use each bandit's art from your new sprite sheet as the reference.

| File | Prompt |
|---|---|
| rocco-run.png | Same character as the reference, running fast to the LEFT, sneaky tiptoe-sprint, rice sack bouncing, a glowing golden scroll clutched under one arm, gleeful face. Transparent background, feet at the bottom edge, 512x512. |
| vex-run.png | Same character as the reference, running fast to the LEFT, crouched low and sly, scarf trailing, two glowing golden scrolls held up in one hand. Transparent background, feet at the bottom edge, 512x512. |
| brutus-run.png | Same character as the reference, stomping run to the LEFT, a big armful of three glowing golden scrolls hugged to his chest, laughing. Transparent background, feet at the bottom edge, 512x512. |

### E. Prop (1 image)

**scroll.png** (transparent, 256 × 256):
> A single rolled-up golden paper scroll tied with a red ribbon, glowing softly, a small decimal point symbol on the seal. Cartoon style with thick dark outlines and flat cel shading. Transparent background, 256x256.

## How to send it

- Put the files in `decimal-dojo/cutscene/` using the file names above.
- Separate PNGs are best, but a sprite sheet is fine too. I'll trim, line up and compress everything so the game stays fast to load.
- If you'd rather paint full panels with the characters already in them, that also works. I'd just use slow pans and zooms instead of moving characters.
