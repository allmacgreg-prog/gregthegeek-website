/* =====================================================================
   GREG THE GEEK — PROJECTS
   This is the only file you need to edit to add a project or post an update.
   - New project: copy one { ... } block, paste it at the TOP of the list, edit it.
   - New update: add a line at the TOP of that project's "updates" list.
       Optional link on an update: link: { label: "Watch on TikTok", url: "https://..." }
   - status: "dev" (In development), "soon" (Coming soon), "live" (Available now)
   - featured: true = also shows on the home page
   - art: "pinball", "book", or an image path like "assets/my-project.jpg"
   - cover: (books) a cover image shown on the book art, e.g. "assets/cover.jpg"
   - covers: (books) several covers shown side by side, newest last
   - videos: gameplay videos shown above the screenshots
       { src: an .mp4 under 50 MB in assets/, poster: a still image, caption: short text }
       or a YouTube video: { youtube: "the video id", portrait: true for Shorts / vertical videos, caption: short text }
   - gallery: screenshots shown under the project on the Projects page
       { src: full-size image, thumb: small version, caption: short text }
   - page: the project's own page (e.g. "pinball-parallax.html"); the Projects
       page shows a tile linking to it. A new project needs its own page too:
       copy pinball-parallax.html and change data-projects="..." to the new id.
   ===================================================================== */
window.PROJECTS = [
  {
    id: "pinball-parallax",
    page: "pinball-parallax.html",
    title: "Pinball Parallax",
    status: "dev",
    statusLabel: "In development · PC",
    featured: true,
    art: "assets/pinball/lobby.jpg",
    artAlt: "Pinball Parallax table-select arcade with the Sunset Circuit, Mirrorball Fever and Saturday Morning Mayhem cabinets",
    summary:
      "A next-generation pinball game built in Unreal Engine 5, designed to look and feel like a real modern arcade machine. Walk up to a row of cabinets in a neon arcade and pick a table: Sunset Circuit, Mirrorball Fever and Saturday Morning Mayhem are free to play, with more themed tables to follow.",
    features: [
      "3D-rendered art on every table: the playfields, backglasses and cabinets are rendered scenes, not flat drawings",
      "Glowing neon shot inserts that light up the art around them as you play",
      "Built as a pinball simulator: every part fits inside a real cabinet, targets drop into the playfield instead of vanishing, and toys interact with each other like on a real machine",
      "Real arcade rules on every table: replays, the knocker, an end-of-game match for a free game, and an easy-to-reach Double Ball on the way to full multiball",
      "Real recorded sound effects, from the coin drop at the start to the knocker and the game-over chimes",
      "Optional webcam head tracking: lean left or right and the whole table shifts like you're really leaning over a machine",
      "A camera that follows the ball up the table to the display and backglass, and straight back down to the flippers",
      "Real pinball hardware on every table: star posts, rubber-band slingshots, pop bumpers, drop targets and wire ramps",
      "Adaptive music that builds with your play, lights that pulse to the beat, and controller rumble that kicks in during multiball",
      "A one-click Recommended graphics setting, tuned to your PC by a built-in multiball benchmark and aimed at 120 fps",
      "Plays in landscape or portrait (great for rotated monitors and cabinet builds)",
      "Achievements and high-score leaderboards, and a photo mode with a free-roam camera",
      "On the roadmap after the PC launch: VR, Meta Quest and Android",
      "Its own 18-track soundtrack, Pinball Parallax Vol. 1 (Original Soundtrack), out now on Spotify, Apple Music and YouTube Music"
    ],
    links: [
      { label: "Join the Discord", url: "https://discord.gg/AAPrEfvS5f" },
      { label: "Soundtrack on Spotify", url: "https://open.spotify.com/album/3eqtEtMmigobIDDRwvfJAf" },
      { label: "Soundtrack on Apple Music", url: "https://music.apple.com/us/album/pinball-parallax-vol-1-original-soundtrack/6827988104" },
      { label: "Soundtrack on YouTube Music", url: "https://music.youtube.com/browse/MPREb_gSSqNzhaZ5U" },
      { label: "Follow on TikTok", url: "https://www.tiktok.com/@gregthegeekai" },
      { label: "Watch on YouTube", url: "https://www.youtube.com/@GregTheGeekAI" },
      { label: "Follow on Facebook", url: "https://www.facebook.com/profile.php?id=61595696966480" },
      { label: "Follow on X", url: "https://x.com/GregTheGeekAI" }
      // { label: "Wishlist on Steam", url: "https://store.steampowered.com/app/XXXX" }
    ],
    videos: [
      { youtube: "53m2PeRJ43g", portrait: true, caption: "Trailer: the Arcade Lounge, every table's film on the kiosk, the coin pusher and the collectable figurines (4:15)" },
      { youtube: "X0CFQA0eehI", portrait: true, caption: "Teaser: the opening film, Every Machine Sings (1:51)" },
      { src: "assets/pinball/video/promo-oct-2026.mp4?v=2", poster: "assets/pinball/video/promo-oct-2026.jpg", caption: "Gameplay: Sunset Circuit and Mirrorball Fever, with the facecam on to show the head tracking (2:52)" }
    ],
    gallery: [
      { src: "assets/pinball/lobby.jpg", thumb: "assets/pinball/thumb-lobby.jpg", caption: "The table-select arcade: walk up to a cabinet and press start" },
      { src: "assets/pinball/sunset-inserts.jpg", thumb: "assets/pinball/thumb-sunset-inserts.jpg", caption: "Sunset Circuit: neon shot inserts over the new 3D-rendered road" },
      { src: "assets/pinball/sunset-bumpers.jpg", thumb: "assets/pinball/thumb-sunset-bumpers.jpg", caption: "Sunset Circuit: pop bumpers under the wire ramps, with the sun on the horizon" },
      { src: "assets/pinball/sunset-cabinet.jpg", thumb: "assets/pinball/thumb-sunset-cabinet.jpg", caption: "Sunset Circuit's cabinet, with its 3D-rendered side art" },
      { src: "assets/pinball/mirrorball-floor.jpg", thumb: "assets/pinball/thumb-mirrorball-floor.jpg", caption: "Mirrorball Fever: the light-up dance floor and DJ booth" },
      { src: "assets/pinball/mirrorball-bumpers.jpg", thumb: "assets/pinball/thumb-mirrorball-bumpers.jpg", caption: "Mirrorball Fever: the pop bumpers and the mirror ball" },
      { src: "assets/pinball/smm-room.jpg", thumb: "assets/pinball/thumb-smm-room.jpg", caption: "Saturday Morning Mayhem: a sunny living room, rendered in 3D" },
      { src: "assets/pinball/smm-cabinet.jpg", thumb: "assets/pinball/thumb-smm-cabinet.jpg", caption: "Saturday Morning Mayhem's cabinet in the arcade" },
      { src: "assets/pinball/smm-multiball-comic.jpg", thumb: "assets/pinball/thumb-smm-multiball-comic.jpg", caption: "Saturday Morning Mayhem multiball: ink-outlined balls and comic pop-ups on every hit" }
    ],
    updates: [
      { date: "2026-12-10", text: "New DLC table: Casino Shadows. A pit boss and her rookie dealer run a casino at night, with a roulette wheel in the playfield, falling domino tiles and a brass scale that weighs your locked balls." },
      { date: "2026-12-10", text: "The Arcade Lounge: walk around an arcade with a dance floor, a working jukebox, a real projector, leaderboards and a themed room for every theme." },
      { date: "2026-12-10", text: "A coin pusher with real physics: every token on its bed is its own physics object, hundreds of them, and the figurines wobble and topple toward the edge on top of them. It stays exactly as you left it, even after you close the game." },
      { date: "2026-12-10", text: "Playing earns tokens. Spend them in the coin pusher to win 18 collectable figurines, each in painted, bronze, chrome and gold, shown in the Hall of Collectibles." },
      { date: "2026-12-10", text: "Record Highlights films your multiballs, jackpots and high scores, starting five seconds before the moment." },
      { date: "2026-12-10", text: "Every machine has real cabinet depth and new cabinet art, plus 21 new LED display movies and simple top-view screen layouts." },
      { date: "2026-12-03", text: "A new opening film, cut to its own song: Every Machine Sings plays in three styles, one for each machine (synthwave, synthpop and disco rock), while the three machines power up, test their lights and coils, run a ball up their ramps and play along. It ends with a laser light show on the disco machine's giant mirror ball that sweeps reflections round the whole arcade, and stops right where you stand to pick a table. Any key skips it once you have seen it." },
      { date: "2026-12-03", text: "Multiballs that transform the table: Glitch District glitches into a neon wireframe wherever the plasma balls go (Render Crash), Quantum Reactor phases into a window on deep space (Phase Out), and night falls where the balls roll on Sunset Circuit (Night Drive). Mirrorball Fever's balls are now little mirror balls lit by lasers that follow the music, Shardfire burns, Giant's Toll freezes over, Doubloon Reef turns to gold and Saturday Morning Mayhem becomes a hand-drawn cartoon. It is all for the eyes: the ball always behaves like a real steel ball." },
      { date: "2026-12-03", text: "Every toy now moves: the toys on all eight tables were rebuilt as animated models. A dragon coiled up a spire that breathes fire, a kraken, a galleon that fires back, a frost giant who laughs, roars and slams his fist on the table, a rocket that lifts off in smoke, a giant VCR and a rival car with pop-up headlights." },
      { date: "2026-12-03", text: "New options: Record Highlights saves every multiball as a video clip, with a viewer in the game to watch them back (off by default). Flashing Effects offers Full, Reduced, No Flashing and Calm for players who are sensitive to flashing light, with a warning at first launch. The Options menu is now split into tabs." },
      { date: "2026-12-03", text: "Giant's Toll has a new playfield layout with longer ball times and easier ramps. In testing: VR, where the opening film plays in the headset and your table stands in the arcade row between its neighbours." },
      { date: "2026-11-20", text: "Sneak peek: Quantum Reactor, a new DLC table! Keep an unstable reactor from melting down: drop the four Control Rods, shoot the Core, and the Gravity Well folds your ball into a pocket dimension. Three flippers, three new songs, a four-ball Core Surge multiball where every ball turns into a tiny black hole that warps the table around it, and a Starbirth finale. Subscribe on YouTube, follow on TikTok and join the Discord for more reveals!", link: { label: "Watch the Quantum Reactor demo", url: "https://www.youtube.com/shorts/s4FlFF81JX4" } },
      { date: "2026-11-19", text: "Pinball Parallax is on YouTube! Subscribe to @GregTheGeekAI for portrait gameplay Shorts: table demos with regular play and multiball. Follow on TikTok and join the Discord too!", link: { label: "Subscribe on YouTube", url: "https://www.youtube.com/@GregTheGeekAI" } },
      { date: "2026-11-15", text: "Meet Glitch District, the fourth DLC table: every night at three, reality skips. Three flippers, a clock the whole game runs on, its own voiced characters, Jitter and Moth, and a multiball where the balls turn into crackling plasma globes. Its three songs will open the soundtrack's Volume 2." },
      { date: "2026-11-15", text: "A new opening: the machine powers up and runs a real self-test, firing every lamp, flipper, pop bumper, slingshot, spinner and toy one after another while the display names each part. Any button skips it." },
      { date: "2026-11-15", text: "A new camera: it follows the ball up to the top of the table, where you can see the display and the backglass, and swings back down the moment the ball heads for the flippers. If a ramp or toy hides the ball, it tilts to a higher angle. Multiball still pulls back so every ball stays in view, and demo mode now uses the same camera." },
      { date: "2026-11-15", text: "New art on every table: new character art, backglasses, cabinets and busier playfields, plus signs on the ramps, printed plastics and instruction cards." },
      { date: "2026-11-15", text: "New lights with a purpose on every table: chasing arrows, a 2X to 6X multiplier ladder, a ring that tracks your mode progress, inlane lights, and outlane lights that flash when a ball heads for the drain. Many of them pulse with the music." },
      { date: "2026-11-15", text: "New sound effects across the tables, and a wooden clack when the ball hops and lands. From playtesting: Doubloon Reef's bonus multiplier is much easier to raise, and Saturday Morning Mayhem's comic pop-ups are now see-through so they never hide the ball." },
      { date: "2026-11-07", text: "Dev update: a busy few days under the hood. The UI overhaul is underway (less glare, a ball that stands out, and a cabinet-style side panel in landscape), the LED display is moving to a sharper 128x48, 256-colour panel with all-new animations, spoken callouts are on the way, the new Recommended setting aims for 120 fps tuned by a multiball benchmark, and portrait mode keeps the whole table in view. Release is still \"when it's polished enough.\"", link: { label: "Watch the latest clip on TikTok", url: "https://www.tiktok.com/t/ZPL4GkgeP/" } },
      { date: "2026-11-04", text: "Portrait mode is in, for rotated monitors and cabinet builds: you see the whole table from above, the camera only zooms in on the ball while you pull back the plunger, and the facecam sits small in the bottom-right corner. Portrait, landscape and VR are each tuned on their own, so a fix for one never changes the others." },
      { date: "2026-11-03", text: "The LED score display is getting a big upgrade: a sharper 128x48 panel with 256 colours, and every table's animations are being remade from scratch to look like a modern 2010s-era cabinet, never below 10 fps. The display stays clear of the backglass art and its title." },
      { date: "2026-11-03", text: "Spoken callouts are coming: \"Jackpot!\" and more, called out on every table." },
      { date: "2026-11-03", text: "The ball is a true mirror on the Cinematic and EXTREME settings and in photo mode, reflecting the lights and playfield around it; the other settings use lighter reflections so the frame rate holds at 120." },
      { date: "2026-11-03", text: "Roadmap: after a solid PC launch, Pinball Parallax is headed to Meta Quest 3 and Android, with touch-screen controls on the way." },
      { date: "2026-11-02", text: "A new Recommended graphics setting: the game checks your PC and picks one preset for everything, based on a multiball stress test on the three free tables, targeting 120 fps (90 in VR) with real frames, no frame generation needed." },
      { date: "2026-11-02", text: "Webcam head tracking is now off by default. Switch it on in the settings whenever you want the holographic lean-over-the-table effect." },
      { date: "2026-11-02", text: "A UI overhaul is underway: less bloom and glare, a ball that stands out better with stronger shadows, and in landscape a cabinet-style side panel that holds the backglass art, the LED display and the instruction card." },
      { date: "2026-11-01", text: "Pinball Parallax is now built as a pinball simulator. Everything fits inside a real cabinet with a glass top and a real playfield floor, nothing floats, and targets drop into the cabinet when hit instead of disappearing. The fun multiball surprises stay in as easter eggs." },
      { date: "2026-11-01", text: "Toys now work together like on a real machine, with magnets, locks and diverters handing the ball from one toy to the next. Giant's Toll's tilting Giant's Table is the first to get it." },
      { date: "2026-11-01", text: "Flippers are now simple on/off on controllers too: triggers and bumpers both fire the flippers, just like real flipper buttons." },
      { date: "2026-10-29", text: "Every table now has replays, a real knocker and an end-of-game match for a free game, plus an easier Double Ball: lock a ball, hit the Unlock shot and play two balls at once. Full multiball is still a challenge, and pays more." },
      { date: "2026-10-29", text: "More real recorded sounds and fewer synthesised ones, including a coin drop when you start a game, a real knocker and new game-over chimes." },
      { date: "2026-10-29", text: "The soundtrack is now on Apple Music too! Pinball Parallax Vol. 1 (Original Soundtrack) is streaming on Spotify, Apple Music and YouTube Music." },
      { date: "2026-10-28", text: "Pinball Parallax is on TikTok! Follow @gregthegeekai for gameplay clips, head-tracking demos and soundtrack previews." },
      { date: "2026-10-28", text: "The soundtrack is out: Pinball Parallax Vol. 1 (Original Soundtrack), 18 tracks by GregTheGeek, is streaming now on Spotify and YouTube Music. Apple Music is coming soon." },
      { date: "2026-10-28", text: "Three DLC tables are coming on launch day: Doubloon Reef, Shardfire and Giant's Toll. You can already hear their music on the soundtrack." },
      { date: "2026-10-22", text: "Wire ramps now look and ride like a real machine's: every rail is one continuous wireform, ramps that meet share one wire on the way down to the flippers, and where two ramps cross, one passes cleanly over the other." },
      { date: "2026-10-22", text: "A new ball-clearance check runs on every table: the ball never clips through a rail, toy or decoration, whether it's rolling on the playfield or riding a ramp." },
      { date: "2026-10-22", text: "Facecam option: show your webcam in a corner of the screen so videos you record with NVIDIA App, Xbox Game Bar or OBS show the table moving with your head." },
      { date: "2026-10-22", text: "DLSS support, and simpler head tracking: it switches on by itself when a webcam is connected, detects your screen size, and you just pick whether the camera sits above or below your screen." },
      { date: "2026-10-21", text: "Saturday Morning Mayhem's multiball now has a cartoon look: ink-outlined balls, speed lines, comic pop-ups (BOING! BAM! ZAP!) on every bumper and slingshot hit, and KABOOM! when two balls collide." },
      { date: "2026-10-21", text: "A polish pass on every table: a new clipping check makes sure no part passes through another, and the ball never rolls through a toy or decoration." },
      { date: "2026-10-21", text: "The outlanes were tuned after a simulated playtest of more than 100,000 balls, so balls last longer and drains feel fair, closer to a real machine." },
      { date: "2026-10-20", text: "Every table now has 3D-rendered playfield art, and the shot arrows and lights are glowing neon inserts that light up the art around them." },
      { date: "2026-10-20", text: "Head tracking feels much more natural: lean left and the whole table shifts right, just like leaning over a real machine." },
      { date: "2026-10-20", text: "The table lights now pulse to the music, and the controller rumbles on the beat during multiball." },
      { date: "2026-10-20", text: "A new animated splash screen, new slingshot, spinner and rollover sounds, and achievements and leaderboards are ready for launch." },
      { date: "2026-10-19", text: "New 3D-rendered cabinet and backglass art for every table, and a 90s neon confetti carpet for the arcade." },
      { date: "2026-10-19", text: "Real pinball hardware is going in across every table: posts, bumpers, slingshots, flippers, drop and stand-up targets, and smooth wire ramps." },
      { date: "2026-10-19", text: "New 16-colour LED displays, and every cabinet in the arcade now has its own lit LED panel and speakers." },
      { date: "2026-10-17", text: "New adaptive music engine is in and play-tested." },
      { date: "2026-10-16", text: "Free launch table renamed to Sunset Circuit." }
    ]
  },
  {
    id: "puzzle-paradise",
    page: "puzzle-paradise.html",
    title: "Greg the Geek's Puzzle Paradise",
    status: "live",
    statusLabel: "Available now on Amazon",
    featured: true,
    art: "book",
    covers: [
      { src: "assets/puzzle-paradise-vol1.jpg", alt: "Greg the Geek's Puzzle Paradise Volume 1 cover" },
      { src: "https://m.media-amazon.com/images/I/71MDnxRFi6L._SL800_.jpg", alt: "Greg the Geek's Puzzle Paradise Volume 2 cover" },
      { src: "https://m.media-amazon.com/images/I/71PcCL4uZRL._SL800_.jpg", alt: "Greg the Geek's Puzzle Paradise Volume 3 cover" },
      { src: "https://m.media-amazon.com/images/I/71cjVXjf78L._SL800_.jpg", alt: "Greg the Geek's Puzzle Paradise Volume 4 cover" }
    ],
    summary:
      "A growing series of puzzle books packed with crosswords, Sudoku and word searches, for puzzlers of every skill level. Volumes 1 through 4 are out now on Amazon, with more on the way.",
    features: [
      "45 puzzles in every volume: crosswords, Sudoku and word searches",
      "Large 8.5 x 11 inch paperbacks, $6.99 each",
      "Volumes 1, 2, 3 and 4 available now on Amazon",
      "Volumes 5 and 6 are on the way"
    ],
    links: [
      { label: "Get Volume 4 on Amazon", url: "https://www.amazon.com/dp/B0HNQXTJSN" },
      { label: "Get Volume 3 on Amazon", url: "https://www.amazon.com/dp/B0HNP6YDXF" },
      { label: "Get Volume 2 on Amazon", url: "https://www.amazon.com/dp/B0HNKJYQVG" },
      { label: "Get Volume 1 on Amazon", url: "https://www.amazon.com/dp/B0HN6NWBCH" }
    ],
    updates: [
      { date: "2026-10-25", text: "Volumes 3 and 4 are published and available on Amazon." },
      { date: "2026-10-16", text: "Volume 2 is published and available on Amazon." },
      { date: "2026-10", text: "Volume 1 is published and available on Amazon." }
    ]
  }
];
