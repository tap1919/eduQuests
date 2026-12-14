# Decimal Dojo: Build Plan (Story, Scrolls, Raiders)

Working file: `decimal-dojo/decimal-dojo.html`. I'll back up the current file before each step, so any step can be rolled back.

**Status:** waiting for Lou's asset zip. Nothing is built yet.

---

## Step 0. Unpack the zip and give feedback
- [ ] Unzip into `decimal-dojo/assets/`, list everything, and match each file to the briefs.
- [ ] Give feedback on the sample scroll slides and art: readability at game size, style match with Kage, and anything missing.
- [ ] Flag any art that is missing or needs a redo before I build that step.

## Step 1. Opening cutscene (before the name screen)
Brief: `opening-cutscene-brief.md`
- [ ] Build a 6-panel animated comic: pans, a door-burst shake, characters sliding in, and glowing scrolls.
- [ ] Record Sensei's narration in the lesson-video voice, with captions on every line.
- [ ] Make it play on first open, then show the title and "Begin", then the name screen.
- [ ] Add a Skip button, plus "▶ Story" on the title screen to replay it.
- [ ] Compress the art so the game still loads fast (target: under about 1 MB added).
- [ ] Test it on a desktop at 1024×768 and 1920×1080.

**Needs from the zip:**
- 5 backgrounds
- Sensei: 4 poses
- Kage: leap and scroll poses
- Bandits: 3 run poses
- The scroll prop

## Step 2. Sensei's Scrolls (help slides during training)
One scroll per belt skill:
1. Place value
2. Adding
3. Subtracting
4. Add/sub word problems
5. Multiplying
6. Multiplication word problems

Each scroll is a short slide set (2 to 4 slides) that the student can flip through.
- [ ] **Scroll button** in training: opens the scroll for the current skill at any time.
- [ ] **Auto-pop:** after 3 misses in a row, the scroll opens on its own: "Sensei unrolls a scroll for you…"
- [ ] **Hint link:** the existing "Ask Sensei for a tip" button also offers "📜 Open the scroll".
- [ ] **Scroll shelf** on the home screen. Each scroll you earn back glows on the shelf, which ties into the story: every belt wins back a stolen scroll.
- [ ] Slides open over the board, and the board stays as it was. Closing the scroll returns the student to the same question.

**Needs from the zip:**
- Scroll slides for each skill, as PNG or JPG, about 1600×1000 (16:10) so the text stays sharp.
- The scroll frame or prop art.

## Step 3. New raid attackers
Brief: `raider-art-brief.md`
- [ ] Replace Kage in raids with bandits picked by belt: **Rocco** for White to Orange, **Vex** for Green to Purple, **Brutus** for Brown and Black.
- [ ] Update the alert portrait, the raider names and the raid backdrop (if provided).
- [ ] Kage stays only as the Black Belt test boss and in the cutscenes.
- [ ] Test that every raid tier shows the right bandit with all of its animations: idle, punch, hit, KO and win.

**Needs from the zip:**
- For each bandit: front, idle ×2, punch ×3, hit, KO and win.
- An optional raid backdrop.

## Final
- [ ] Finishing pass with edu-game-polish: load-speed test, old-browser check, and no errors.
- [ ] Confirm old saves still load (save key `decimal-dojo-v1` unchanged).

---

## Open questions for Lou (my recommendation in bold)

1. **Scrolls during raids and the Kage fight?** **Recommend: closed during raids and Kage.** Those are the "show what you know" fights, and the scratch pad is still there. The alternative is to let them open the scroll but pause the timer while it's open.
2. **Does opening a scroll cost Ki like the tip does?** **Recommend: free.** We want kids to use it, and the auto-pop should never feel like a punishment.
3. **How many misses before the auto-pop?** **Recommend: 3 in a row.** It opens once per skill session, so it doesn't nag.
4. **Should the cutscene play once per computer or once per student?** **Recommend: once per computer.** It plays before login, so it can't know the student yet. Anyone can replay it with "▶ Story".
5. **Story tie-in: does each belt earned "win back" a scroll, with Kage handing back the last one at Black Belt?** **Recommend: yes.** It reuses the scroll shelf and gives the cutscene a payoff.
