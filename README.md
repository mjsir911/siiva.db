# siiva.db

A simple siivagunner database. Easier than navigating the fandom wiki.

Download dump from <https://siivagunner.fandom.com/wiki/Special:Statistics>


- [ ] make a web interface
    - pages
      - main page: search bar
      - /rip/:rip:
      - /search?ripper=wasd
      - /search?query=wasd
      - /search?album=wasd
      - /search?joke=wasd
      - do I want to split these up into more paths? how much can I pigeonwhole into just search.
    - what do I Want it to do?
      - [ ] search by video game, name, jokes within rip, ripper
      - [x] create a playlist from search results
        - https://webapps.stackexchange.com/a/120454
      - get list of jokes from specific video
        - [ ] figure out local LLMs
        - [ ] figure out prompt
        - [ ] or just use "list of references to musicians"
    - [x] do I want a single page app?
      - yes
      - would be cool for it to be very fast.
    - [x] do I want the DB to be on the frontend?
      - yes
      - https://news.ycombinator.com/item?id=41851051
      - https://phiresky.github.io/blog/2021/hosting-sqlite-databases-on-github-pages/
- [ ] figure out database schema
  - jokes (song, artist, album)
  - ripper
  - video game
  - song
  - siiva album
- [x] connect database to web interface
    - what does this mean lol
- [ ] I want to get usage staticstics somehow.
- [ ] I want to plug my curated playlists into this somehow...
- [ ] maybe BPM integrations n such? Send to decks, etc, etc.
- [ ] style the fucker
- [ ] figure out a decent search format
- [ ] port the database scrape over the siivagunner.wiki
    - [ ] add "wiki link" to database schema
- [ ] add timestamps to the on-rip videos
- [ ] m3u download
- [ ] add a straight sql search
- [ ] add a m3u file deducer ( given an m3u file, show me the most common rips)



is the end result of this just creating a better mediawiki that has per-artist pages?


https://computer.rip/
