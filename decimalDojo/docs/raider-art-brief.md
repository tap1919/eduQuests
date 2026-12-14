# Dojo Raid Bandits: Art Brief

Three new raiders, so the "Dojo under attack!" fights stop reusing Kage. Each one should look like it belongs with the Karate, Ninja and Kage sprites already in the game.

## Style rules (all three bandits)

- **Look:** chunky cartoon fighter, the same style as Kage. Thick dark outlines, flat colors with simple cel shading, a slightly big head (about 1/4 of body height), and a friendly-tough face. Kid-friendly: no weapons with blades, no blood, nothing scary.
- **Facing:** the character faces **LEFT** (toward the player) in every pose, because the game places raiders on the right side of the arena.
- **Background:** **transparent PNG** (no floor, no shadow, no text). The game draws its own shadow.
- **Size:** each pose sits on its own **512 × 512 px** canvas. The character's feet touch the bottom edge and the character fills about 85% of the height (about 430 px tall). I scale everything down to match Kage, who is about 225 px tall in the game.
- **Same character in every pose:** same outfit, colors and proportions. Generate the "front" pose first and use it as the reference image for the rest.
- **File names:** `bandit1-idle-a.png`, `bandit1-idle-b.png`, `bandit1-punch-1.png`, and so on. Drop them in `decimal-dojo/raiders/` and I'll cut, pack and wire them in.

## Poses each bandit needs (8 images)

These match exactly what the raid fight code plays (idle, punch, hit, ko, win), plus the portrait on the alert screen.

| Pose | Images | What it shows |
|---|---|---|
| front | 1 | Facing the camera, arms crossed, smug grin. Used on the "Dojo under attack!" alert. |
| idle | 2 (a, b) | Fighting stance, fists up. In frame b the body bobs about 3% lower (breathing). |
| punch | 3 (1, 2, 3) | 1 = wind-up (fist pulled back), 2 = arm fully extended LEFT, 3 = pulling back. |
| hit | 1 | Knocked back to the right, head snapped back, eyes squeezed shut, "oof" face. |
| ko | 1 | Sitting slumped on the floor, dizzy swirl eyes, little stars over the head. Feet still at the bottom edge. |
| win | 1 | Laughing, one fist pumped in the air (used when the timer runs out). |

Optional extra: a 2nd "front" with a sheepish defeated face for a future "the bandit runs away" moment.

## Bandit 1: Rocco the Rice Thief (raids during White, Yellow and Orange belts)

**Look:** a short, round, bouncy bandit. Mustard-yellow patched gi tied with a frayed rope belt, a brown cloth bandit mask over the eyes (like a raccoon), a big burlap sack of rice slung on his back with a few grains spilling out, and mismatched sandals. Cheeky and clumsy rather than mean.

**Image prompt (front):**
> Full-body cartoon fighting-game character, chunky style with thick dark outlines and flat cel shading. A short, round, cheeky bandit in a mustard-yellow patched martial arts gi with a frayed rope belt, a brown cloth mask over his eyes like a raccoon, a burlap rice sack slung over his back, and mismatched sandals. Facing the camera, arms crossed, smug grin. Kid-friendly, no weapons. Transparent background, feet at the bottom edge, 512x512.

For the other poses, reuse the same description with the pose line swapped. Example for punch 2:
> ...same character, side view facing LEFT, right arm fully extended in a punch to the left, other fist guarding the chin, sack bouncing on his back.

## Bandit 2: Vex the Scroll Snatcher (raids during Green, Blue and Purple belts)

**Look:** a tall, skinny, sneaky bandit. A deep purple hooded vest over a grey gi, teal sash, wrapped forearms, and a long teal scarf. Two stolen dojo scrolls (one says ".5" and one says "0.25") are tucked in the sash. Pointy grin and narrowed eyes, plus a sly confident pose.

**Image prompt (front):**
> Full-body cartoon fighting-game character, chunky style with thick dark outlines and flat cel shading. A tall, skinny, sneaky bandit wearing a deep purple hooded vest over a grey martial arts gi, a teal sash with two rolled paper scrolls tucked in it, wrapped forearms, and a long teal scarf. Facing the camera, arms crossed, sly pointy grin, narrowed eyes. Kid-friendly, no weapons. Transparent background, feet at the bottom edge, 512x512.

## Bandit 3: Brutus the Board Breaker (raids during Brown and Black belts)

**Look:** a big, broad, burly bandit, the toughest raider. A sleeveless dark-red gi with orange trim, a black belt tied in a big bandit knot, spiky orange hair, a thick orange bandana mask over the lower face, heavy wrist guards, and a stack of cracked wooden boards strapped to his back like a trophy. Loud and show-offy, not frightening.

**Image prompt (front):**
> Full-body cartoon fighting-game character, chunky style with thick dark outlines and flat cel shading. A big, broad, burly bandit with spiky orange hair, a thick orange bandana covering his mouth and nose, a sleeveless dark-red martial arts gi with orange trim, a black belt, heavy brown wrist guards, and a stack of cracked wooden boards strapped to his back. Facing the camera, arms crossed, flexing, confident eyebrows. Kid-friendly, no weapons. Transparent background, feet at the bottom edge, 512x512.

## Scene art (optional, 1 image)

The raid currently uses the same dojo backdrop as the Kage fight. A raid-only backdrop would make raids feel different.

- **Size:** **1920 × 880 px** PNG or JPG (the arena is 960 × 440, drawn at 2x). Not transparent.
- **Floor line:** the wooden floor must start at about **93% of the height** (y ≈ 816 px), because fighters stand on that line.
- **Keep the middle calm:** the fighters stand there, so keep busy detail to the edges and the top.

**Image prompt:**
> Wide side-view cartoon background of a Japanese-style dojo training hall at dusk during a raid. Wooden floor across the bottom, paper sliding doors torn open on the right with orange sunset light pouring in, a knocked-over weapon rack and scattered broken practice boards near the edges, red paper lanterns swinging, a hanging banner with a big decimal point symbol. Flat cel-shaded style with thick outlines to match chunky cartoon fighter sprites. No characters, no text. 1920x880.

## How I'll use them

- Raids pick the bandit by the student's belt: Rocco for White to Orange, Vex for Green to Purple, Brutus for Brown and Black. The alert portrait and the arena fighter both switch to that bandit.
- Kage stays the boss of the Black Belt test and the rematch fights, so he feels special again.
- You don't need to make sprite sheets or line anything up. Separate PNGs are fine; I'll trim, foot-align, pack and compress them into the game file.
