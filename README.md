# Needle Drop

A music timeline party game in Polish, for up to 12 phones. An ordinary deck of cards is optional.

Players take turns: pick a card, hear a song, and place it in your timeline by release year. Before the year is shown, the others have 30 seconds (a minute in a slow game) to point out a mistake: a better spot and, if they like, the exact year. If the placement was wrong, a correct spot takes the card. Between several, an exact year wins, then the faster tap. First to 10 cards wins.

- **Songs:** edit `songs.js`, one per line as `year | artist | title`, with `| pl` at the end for Polish songs. When you change it, raise the `?v=` numbers and `BUILD` in `index.html`.
- **Song check:** open the page with `#check` (or `?pl#check` for Polish songs only) to list songs without a matching clip.
- **Sound:** short previews come live from Deezer, with Apple's iTunes search as a backup. No music is stored here.

## How phones connect

Phones share one game through three free public message relays (EMQX, HiveMQ and shiftr.io). Nicknames, cards and moves are sent, and nothing is stored on them. Anyone who knows or guesses a game code could see or join the game, so use nicknames. Each phone times its own reaction, so connection delays do not decide who was first.

`mqtt.min.js` is MQTT.js 5.10.1 and `qrcode.js` is qrcode-generator 1.4.4 (both MIT licence).

For personal use.
