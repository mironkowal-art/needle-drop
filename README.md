# Needle Drop

A music timeline party game played with an ordinary deck of 52 cards.

Everyone opens the page and enters the same game code. Draw a card, tap it on your phone, hear a song, and place it in your timeline by release year. First to 10 cards wins.

- **Songs:** edit `songs.js`, one per line as `year | artist | title`. Keep at least 52 songs in each mix.
- **Song check:** open the page with `#check` at the end of the address to list songs without a matching clip.
- **Sound:** short previews come live from Deezer, with Apple's iTunes search as a backup. No music is stored here.

For personal use.

## How phones connect

Players in the same game see each other through three free public message relays (EMQX, HiveMQ and shiftr.io). Only the nickname, card count and used cards are sent, and nothing is stored on them. Anyone who knows or guesses a game code could see these, so use nicknames. `mqtt.min.js` is MQTT.js 5.10.1 (MIT licence).

`qrcode.js` is qrcode-generator 1.4.4 (MIT licence).
