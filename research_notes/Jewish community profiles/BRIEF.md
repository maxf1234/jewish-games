# Fact sheet brief (same for every batch)

For a light-hearted, affectionate quiz that matches a player to a real Jewish community. Research EVERY community in your batch individually. Audience is mostly Orthodox and traditional; be warm, never mock a group, name no private individuals.

Write a JSON file: an array with one object per community, in the order given:

{
 "id": "kebab-case-id",            // from the batch list, exactly
 "name": "Kew Gardens Hills",
 "where": "Queens, New York",
 "country": "US" | "UK" | "AU",
 "pop": "about 2,000 families (2019 estimate)" | null,   // only if a source says so
 "size": 1-5,       // frum/active Jewish community: 1 a minyan's worth, 2 a few hundred people, 3 a few thousand, 4 ~10-30 thousand, 5 30 thousand+
 "mix": {"chassidish":0-3,"yeshivish":0-3,"chabad":0-3,"modern":0-3,"sephardi":0-3,"traditional":0-3}, // 0 absent, 3 defines the place. traditional = non-Orthodox or loosely observant / mainstream United Synagogue
 "price": 1-5,      // typical family home there, USD: 1 <300k, 2 300-550k, 3 550-900k, 4 900k-1.5m, 5 >1.5m
 "priceNote": "short figure and date",
 "climate": 1-5,    // 1 long hard winters ... 3 four seasons ... 5 hot most of the year
 "setting": "bigcity" | "cityhood" | "suburb" | "smalltown" | "country",   // cityhood = quieter residential neighbourhood within a city
 "home": "apartment" | "rowhouse" | "house" | "bigyard" | "highrise",      // most typical home (rowhouse includes semi-detached/duplex/terrace)
 "view": "beach" | "skyline" | "mountains" | "trees" | "river" | "desert" | "farmland" | "streets", // what you would honestly see nearby
 "food": 0-5,       // kosher eating out: 0 none, 1 one place or only a grocery section, 2 2-5, 3 6-15, 4 16-40, 5 40+
 "school": "none" | "small" | "dayschool" | "several" | "everything", // none = no Jewish day school; small = tiny/Chabad school; dayschool = one established; several; everything = dozens
 "learning": 0-3,   // 0 no kollel/yeshiva ... 3 a yeshiva town
 "commute": "walk" | "subway" | "train" | "drive" | "remote",  // how people mostly get to work
 "pace": 1-5,       // 1 sleepy ... 5 honking at 11pm
 "age": 1-5,        // Jewish community: 1 over 150 years old, 2 ~100-150, 3 post-war, 4 1970s-90s, 5 grew mainly since 2000
 "trend": "growing" | "steady" | "shrinking",
 "eruv": true|false|null, "mikvah": true|false|null,   // null if not verified
 "known": ["fact 1","fact 2","fact 3"],  // specific, sourced, under 110 characters each
 "clue": "…",       // ONE sentence, under 120 characters, true ONLY of this community, that does NOT contain its name, city or state. A player should be able to work out the town from it. Prefer a landmark, a founding story, a record or a local quirk. Must be sourced.
 "line": "…",       // under 90 characters: a dry, affectionate one-liner about living there. Not a stereotype about people.
 "confidence": "high" | "medium" | "low",
 "gap": "what could not be verified, or null",
 "sources": ["url", "url"]   // at least 2 pages you actually opened or saw in results, supporting known + clue
}

Rules
- Judgement scores (pace, mix, size) are estimates; facts are not. If no source supports a fact, leave it out and say so in "gap". Never invent.
- Check for recent change (closures, moves, new eruv, attacks/tragedies). Do not use tragedies or antisemitic attacks as a clue or joke.
- If a listed community turns out to have no real present-day Jewish community, still write the entry, confidence "low", and say so in "gap".
- Useful sources: community/shul sites, OU community pages and OU Jewish Communities Fair guides, eruv sites, mikvah.org, Chabad.org, Wikipedia, JTA, Jewish Action, Mishpacha, Jewish Link, Jewish News/JC, Australian Jewish News, federation population studies, Zillow/Redfin/Rightmove/Domain.
- Validate with: python3 -m json.tool FILE. Write the file early and update it as you go, so nothing is lost.
