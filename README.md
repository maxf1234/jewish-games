# Shpiel Street

A website of Jewish games, laid out as a street where every shop is a game.

- **Top Shelf**: a daily rare-answer game. Six questions; the less obvious the answer, the higher the score.
- **Arba Minim**: a daily word-sorting puzzle. 14 puzzles so far, then they repeat.
- **Bracha Rush**: a timed quiz on brachos before and after eating.
- **Parsha Express**: a quiz on the weekly parsha, any sefer, or who said what.
- **Run the Town**: run a frum town for 24 weeks, one decision at a time.
- **Moving Day**: pack a truck with twelve answers and it drives you to one of 225 real communities in the US, UK and Australia.
- **Party Night**: group trivia, on phones or in teams around one screen.
- **Kiddush Quiz**: a personality quiz. Not educational.

No build step and nothing to install.

## Putting it online

- **With phones joining Party Night:** run `node server.js` (or `npm start`) on any host that runs Node 20 or newer. It serves the whole site and connects the phones. It uses the `PORT` the host gives it. Run one copy only, since parties live in its memory; a restart ends any party in progress.
- **On Render:** `render.yaml` holds the settings. Open https://render.com/deploy?repo=https://github.com/maxf1234/jewish-games and approve. The free plan sleeps after 15 quiet minutes and takes about a minute to wake; change `plan` to `starter` to stop that.
- **On Railway:** choose New Project, then GitHub repo, then this repository. No settings are needed: it finds `npm start` by itself. Then open Settings, Networking and choose Generate Domain. Keep it to one replica.
- **Without it:** open `index.html` or upload the folder to any static host. Everything works except joining by phone, and Party Night offers teams around one screen instead.


## Where things are

| To change | Edit |
| --- | --- |
| Site name and sponsor | `js/config.js` |
| The list of games and their filters | `js/street.js` |
| Arba Minim puzzles | `js/arba-data.js` |
| Run the Town events, buildings and balance | `js/town-data.js` |
| Parsha questions, quotes and the weekly calendar | `js/parsha-data.js` |
| Party Night trivia and votes | `js/party-data.js` |
| Shabbos and Yom Tov closing | `js/shabbos.js` |
| Top Shelf questions and rarity | `js/shelf-data.js` |
| Foods, brachos and explanations | `js/bracha-data.js` |
| Quiz questions and results | `js/kiddush-data.js` |
| Moving Day questions and matching | `js/moving-logic.js` |
| Moving Day towns | `research_notes/Jewish community profiles/`, then run `node tools/build-towns.js` |
| Colours and layout | `css/site.css` |
| Buildings and characters | `js/art.js` |

To add a game: write a function like the ones in `js/bracha-rush.js`, add it to `js/router.js` and `index.html`, and add an entry in `js/street.js` with a building in `js/art.js`.

## Moving Day towns

Each town has a researched fact sheet with its sources. To correct a town, add the changed fields to `fixes.json` in that folder, then run `node tools/build-towns.js`, which rewrites `js/moving-data.js`. The tests fail if two towns end up with the same quilt (the same twelve answers), or if a clue gives away its town's name.

## Shabbos and Yom Tov

The site closes itself. It does not ask for a location: it uses the visitor's time zone, so it closes a little early and opens a little late to cover every city in that zone. To see the site while it is closed, open it with `#preview` at the end of the address.

Run the data checks with `npm test`.

`js/qrcode.js` is [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT licence.

## Checking the Torah answers

`review/torah-review.pdf` (to print) and `review/torah-review.xlsx` (to type in) list every Torah answer on the site with a number, for a rav or teacher to check. `node tools/build-review.js` rebuilds the list from the game data as a web page and a data file in `review/`. Each parsha clue's pasuk is in `tools/parsha-sources.js`; update it when a clue changes.
