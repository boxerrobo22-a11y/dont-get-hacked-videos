# DON'T GET HACKED: Shorts guide

Everything in the videos is in English. Format: 1080x1920, 30 fps, 15 to 45 seconds.
Channel: https://www.youtube.com/@dontgethacked.1 (id UCtofiu1fM-F7ZJVvzXgXY2g, uploads playlist UUtofiu1fM-F7ZJVvzXgXY2g)
Game: https://dont-get-hacked.boxerrobo22.workers.dev/   Discord: https://discord.gg/yJjS89QzD

## Facts you may use (nothing else about the game)
- Multiplayer browser game. Pick a name and a one-letter password, then a survival timer runs.
- Passwords start with 1 letter. Letter 2 unlocks after 6 hours, letters 3 and 4 after 24 more hours each. Letters 5 to 7 can only be bought for a lot of coins. (Short 1 said five letters: do not repeat that.) Players crack each other's passwords. Getting hacked resets the timer and the password. The timer also runs while you are offline.
- Hacking is a puzzle: 2 tries per attack (videos before 1 Jan 2027 say 3, do not repeat that), every wrong try gives a hint. With 1 letter the hint is "earlier" or "later in the alphabet", with more letters green = right place, yellow = wrong place, gray = not in the password. After a failed attack the target is on alert for a while (30 minutes with 1 letter, up to 2 days with 7). Hints stay until the password changes.
- After an attack the victim can change the password for free, once every 3 hours. Revenge: hack back within 24 hours, 5 tries, and half of the lost time comes back. New accounts are protected for 30 minutes. After a hack the timer starts again at 0 by itself with a random letter, and the player can choose an own one for free.
- Missions: 50 levels against computers in 5 worlds (The Basement, Neon Mall, Megacorp, Orbit, The Vault), each with a boss. Puzzles: crack the word, break the cipher, copy the signal, find the bytes, find the route, shut it down. Endless mode with its own leaderboard.
- Daily hack: one 5-letter word a day, the same for everyone, 6 tries, result can be shared.
- Duels: both players get the same 3 puzzles, more solved wins, then the faster time. For fun or for up to 500 coins.
- Heist: 10 rooms, 3 lives, take a perk after every room and go deeper or leave with the loot. The last room is the vault.
- Boss of the week: everybody fights together against one boss, a new one every Monday.
- The network: a map with 12 servers that players take and protect with puzzles, they earn coins.
- Hideout: decorate your own hacker room (cat, robot dog, tiny dragon, arcade machine, throne), everyone can see it.
- Invite friends: both get 150 coins when the friend reaches level 5.
- 5 practice bots every day (always say that they are bots).
- Live events by themselves every 2 hours, and a show with 6 events every evening at 7 pm German time.
- Levels, skills, 62 achievements, weekly league. No email needed to sign up.
- Leaderboards, titles, name colors, a special ability for first place.
- From 3 letters on, you can reveal one letter of a player's password for 200 coins, without its position.
- Clicker: tap a big HACK button, buy 12 upgrades that change how the button looks, from 0.0001 up to 5 coins per click, with its own leaderboard for the most clicks.
- Settings page with colors, presets, streamer mode and more; background music.
- Coins and a shop. Coins are kept when you get hacked.
- Own music on your profile, profile likes (one per player, no dislikes), friends by request.
- Clans with up to 25 players; the founder can require a number of hacks to join.
- The owner can be hacked too and is on the leaderboard.
- The team is looking for admins, Discord moderators and testers, and wants feedback.

## Stay close to the real website (binding, wish of the owner since 1 Jan 2027)
Many earlier videos were cartoon stories about ONE single function (only the clicker, only the heist). Viewers did not learn what the game is and did not recognise the website afterwards. From now on:
- Real recordings of the website (kit/site, see below) fill at least two thirds of the video, large enough to read on a phone. The first one is visible within the first 2 seconds. Drawn or 3D parts only support them (background, hook, transitions, reactions).
- Every video explains the WHOLE game in simple words: your survival timer runs, a password of one letter protects you, you hack others with hints, others can hack you and your timer is gone, you take revenge, the leaderboard shows who survives longest. Then 2 to 4 other things you can do (missions, heist, boss, hideout, daily word, live events, network, shop, clicker). Never a video about one function only. An idea gives the angle and the hook, not the only content.
- Show on screen what the voice says at that moment. Do not draw invented menus, buttons or screens of the game: if there is no recording of something, say it without showing it or leave it out.
- The players in the recordings are invented demo players. Show a small line such as "real game screens, demo players" and never talk about them as real people or real records.
- Videos still have to differ: other hook, angle (story of one player, challenge, countdown, mistakes, day 1 to day 7, quiz, fast tour, comparison), script, order and choice of clips, frame (phone, full screen with zoom, split screen, phone in a 3D scene), background, captions, voice and music. Do not reuse the script or the look of kit/example-site.

## How viewers get to the game (binding, since 1 Jan 2027)
Links in Shorts descriptions and comments cannot be tapped, and the TikTok bio link is plain text too. After 2,750 views only a handful of people found the game. So every video must:
- keep the name DON'T GET HACKED visible and say it clearly once, and say that it is a free browser game without download
- end with about 3 seconds of a large, simple call to action, shown AND spoken: "Tap our name, then the link." Show it as two steps (1. tap our name, 2. tap the link). No other request in the same seconds.
- start from something a viewer can play right now, not only a story about characters

## Never
- Invented player numbers, reviews, quotes, records, giveaways, prizes, dates or updates.
- Demo players presented as real players. Edited or invented game screens: use the recordings as they are (crop, zoom and speed are fine).
- Tips for real hacking, or anything that suggests real accounts are hacked.
- Roblox or any other brand, logo, character, song, meme footage or real person. All characters, music and pictures are made by the kit.
- Asking for likes, subs or comments in exchange for something.

## Kit (folder kit/)
1. `./setup.sh` (about 350 MB voice model, 3D library)
2. Write `script.json`: [[key, line], ...]. `python3 vo.py` speaks it. It exits 3 and lists every OOV word that was SKIPPED: fix with `python3 lexfix.py word` or reword, then run again until none is left. VOICE: 18 puck, 16 michael, 14 fenrir, 11 adam, 3 heart, 2 bella, 7 nova, 9 sarah. British: 26 (calm male narrator). SPEED around 1.
   To speak the letter A write `ayy` in script.json (plain `a` is not safe) and keep your own caption text in main.js.
3. `main.js` is example 1 (three.js). `window.draw(t)` draws the frame at second t, `window.DUR` is the length, `window.VO` the lines, `window.ready=1` when loaded. Keep those four. Everything else can be rewritten: other scenes, camera, colors, or no 3D at all (2D canvas, HTML/CSS, SVG, pixel art).
4. `audio.py` writes mix.wav (voice, own synth music, effects). Its effect times belong to example 1: rewrite them for your scenes, and change tempo, chords and sounds.
5. `python3 shot.py` saves test frames of every scene to fr/. LOOK at them. Fix cut-off text, overlaps and empty scenes before rendering.
6. `./build.sh` renders out.mp4 (5 to 8 minutes; run with a 10 minute limit). Look at a contact sheet of it.
   Grainy styles get big: if out.mp4 is over 40 MB, encode it once more with crf 24 before hosting.
7. `./host.sh dont-get-hacked-short-N.mp4` prints a public URL for the YouTube upload.

### Real website recordings
`./clips.sh` once (makes fr_site/). Then in main.js: `import {clips,phone,LEN} from './site.js'`, `await clips(['06-revenge'])`, and in draw `phone(ctx,'06-revenge',second,{cx,top,w,zoom,fx,fy,r,a,frame})`. Needs a 2D canvas; in three.js draw into a canvas and use it as a texture. Recordings are 780x1560, 30 fps. With w=870 a zoom over 1.12 cuts the text at the sides. Popups sit in the upper two thirds of the page.
| clip | seconds | shows |
|---|---|---|
| 01-start | 6.7 | front page, guess the letter of a practice computer, ACCESS GRANTED, sign up, timer starts |
| 02-timer | 4.4 | home page with a running timer, scrolls down |
| 03-hack-one-letter | 4.5 | player list, attack, first wrong letter, hint "later in the alphabet" |
| 04-access-granted | 3.5 | goes on from 03: right letter, ACCESS GRANTED, target loses the run |
| 15-hack-four-letters | 5.5 | guesses TILT and MIND, green tiles, then the target is on alert |
| 16-four-letters-cracked | 3.9 | goes on from 15 after the alert: MINT, ACCESS GRANTED |
| 05-you-got-hacked | 5.1 | timer of 2 days, alarm "NightOwl_ hacked you", timer back at 0 |
| 06-revenge | 6.4 | take revenge, crack the letter, timer jumps to 1 day |
| 07-leaderboard | 3.4 | leaderboard scrolls |
| 08-missions | 7.5 | mission map, puzzle "Shut it down" from about 4.3 s, three stars |
| 09-heist | 6.3 | copy the signal, then pick a perk or leave with the loot (from about 4.7 s) |
| 10-daily-word | 4.4 | daily word with CRANE and SLOTH (practice word, not a real day) |
| 11-hideout | 6.8 | empty room gets decorated |
| 12-boss | 4.2 | boss of the week, Fight |
| 13-network | 4.4 | network map |
| 14-shop | 4.8 | shop |
| 17-clicker | 3.7 | HACK button |
| 18-live-event | 4.2 | event "Catch the meteors!" (none is caught in the clip) |
Pictures in site/*.png. A finished video made this way is in kit/example-site (copy its files into kit/ to try it): look at it for the technique, not as a template. Its render takes about one minute.

Characters: check that shape, color and face together do not look like a known game figure (a round yellow bird with angry brows did, a paper bunny did not).

Layout: keep text out of the top 130 px, the bottom 420 px and the right 130 px. At 42 degrees fov the visible half width is about 0.21 x camera distance.

## Idea pool (each once, then invent new ones; every idea is only the angle, the whole game is always explained)
1. "I hacked the number one player": tense heist on the leaderboard's top spot
2. One letter vs seven letters: how many combinations (26 against 8,031,810,176, plain A to Z)
3. Story: the owner thought he was safe
4. "Worst passwords you can pick" (A, first letter of your name)
5. A day in the life of a one-letter password (the password is the character)
6. "POV: you are first place and everyone knows it"
7. Clan of 25 against one player
8. The coin rule: you lose the timer, you keep the coins
9. "We are looking for admins": job interview comedy
10. Nature documentary about hackers in the wild
11. Horror style: something is guessing your letter
12. 5 levels of players: noob to first place
13. Arcade / 8-bit intro of the game
14. Quiz: can you guess the letter in 5 seconds?

15. The HACK button gets bigger and wilder with every upgrade (clicker)
17. How to crack one letter in 5 tries (always guess the middle of what is left)
18. Revenge story: hacked at 3 am, half of the time back by breakfast
19. Boss fight trailer for one of the 5 mission worlds
20. The evening show: 6 events in a row
22. Heist with a crew: greedy or smart? Leave at room 7 or open the vault
23. Hideout makeover: from an old laptop to a throne with a tiny dragon
21. Daily word: viewers guess along (use an invented example word, never today's)
16. "0.0001 coins per click. How long until you are rich?"

## Style pool (look of everything around the recordings; never the same as either of the last two videos)
3D blocky in a new world (space, snow, neon city, candy, underwater) · 8-bit pixel art · paper cut-out · comic panels with halftone · terminal / green code screen · kinetic typography · chalkboard doodle · neon outlines on black · isometric toy diorama · claymation-like soft 3D · retro TV commercial · blueprint

## YouTube times (set by the owner on 1 Jan 2027, Berlin time)
Friday 16:00 and 19:00, every other day 18:00 and 21:00. Build first, then run `python3 kit/ytslot.py` again and again until it prints GO, and only then upload.

## TikTok (account dont.get.hacked1, through Buffer)
Only at the owner's times, Berlin time: Mon 9-10, Tue 6-7, Wed 6-7, Thu 6-7, Fri 22-23, Sat 17-18, Sun 9-10. `python3 kit/nextslot.py <taken times>` prints the next free one.
