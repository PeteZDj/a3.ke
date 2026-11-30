import { kuzaFilms } from './kuzaFilms';
import type { Film } from '../types';

// A3 Studios catalogue. Original Kenyan cinema — bold, contemporary, rooted in place.
// Posters/backdrops: /public/images/<kind>/<slug>.webp (magi, compressed) with .svg build fallback.

const studioTitles: Film[] = [
  {
    slug: 'three-men-one-politician',
    title: '3 Men & 1 Politician',
    year: 2026,
    kind: 'Film',
    status: 'Coming Soon',
    rating: '18+',
    runtime: '2h 12m',
    language: 'English · Sheng · Swahili',
    genres: ['Crime', 'Dark Comedy', 'Political Thriller'],
    logline:
      'A Vice President\'s habit, a package nobody ordered, and three ordinary men who accidentally get the country by the throat.',
    synopsis:
      'Vice President Owen Owino has a public mandate, a private habit, and an old friend named George who has just taken delivery of a parcel he never ordered. Over one accelerating week the package drags George and two friends out of a Nairobi home office and into a traphouse siege, a church, a helicopter and the machinery of a state that would far rather bury a scandal than survive one. Ferociously funny and genuinely dangerous — a satire that keeps landing real punches all the way to the impeachment hearing.',
    director: 'Pete Njagi',
    cast: ['Daudi Kimani', 'Dennis Githua', 'Jabari Mutua', 'Neema Achieng'],
    featured: true,
    accent: '#b91c1c',
    tagline: 'Sometimes the only way to bring a big man down is to make the whole country laugh at him.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Tunda Omondi' },
      { role: 'Producer', name: 'Diana Gakuya' },
      { role: 'Editor', name: 'Sanaa Kariuki' },
      { role: 'Original Score', name: 'Dennis Githua' },
    ],
    locations: ['Nairobi CBD', 'Westlands', 'Eastlands'],
    themes: ['Power', 'Accountability', 'Friendship', 'Satire'],
    trailerNote: 'Premieres 2026. First-look trailer coming soon.',
  },
  {
    slug: 'the-rift',
    title: 'The Rift',
    year: 2025,
    kind: 'Film',
    status: 'Now Streaming',
    rating: 'PG-13',
    runtime: '2h 18m',
    language: 'Swahili · English',
    genres: ['Survival', 'Drama', 'Adventure'],
    logline:
      'Two estranged brothers must cross the Great Rift Valley on foot — or lose everything they love.',
    synopsis:
      'After a failed land deal threatens their family ranch, brothers Baraka and Juma set out across the escarpment to reach the one man who can save them. What begins as a journey of necessity becomes a reckoning with the wild beauty of the valley and the fault lines running through their own blood. Shot on location across Lake Magadi and Hell\'s Gate.',
    director: 'Hopeking Muchira',
    cast: ['Jabari Mutua', 'Daudi Kimani', 'Zawadi Mwangi'],
    featured: true,
    accent: '#f59e0b',
    trailerNote: 'Official trailer premieres soon on A3.',
  },
  {
    slug: 'savannah',
    title: 'Savannah',
    year: 2024,
    kind: 'Film',
    status: 'Now Streaming',
    rating: 'PG',
    runtime: '1h 56m',
    language: 'English · Maa',
    genres: ['Adventure', 'Drama', 'Nature'],
    logline:
      'A young ranger and an orphaned elephant calf become each other\'s last hope in the Mara.',
    synopsis:
      'On the edge of the Maasai Mara, trainee ranger Imani forms an unlikely bond with a calf separated from its herd by poachers. As the dry season tightens its grip, she must outwit the syndicate hunting them and lead the calf home. A sweeping, golden-hour epic about guardianship and the wild things worth fighting for.',
    director: 'Diana Gakuya',
    cast: ['Sanaa Kariuki', 'Tunda Omondi', 'Neema Achieng'],
    featured: true,
    accent: '#d97706',
    trailerNote: 'Official trailer premieres soon on A3.',
  },
  {
    slug: 'goldenberg-the-observation',
    title: 'Goldenberg: The Observation',
    year: 2025,
    kind: 'Film',
    status: 'Now Streaming',
    rating: '16+',
    runtime: '2h 08m',
    language: 'English · Swahili',
    genres: ['Drama', 'True Crime', 'Political'],
    logline:
      'A honeymoon in the Mara becomes a front-row seat to the largest financial scandal in Kenya\'s history.',
    synopsis:
      'It is 1992. Hezekiah Lagter is thirty, newly married, and the youngest African director of a British mining conglomerate. A single fax pulls him and his wife Mumbi off their honeymoon and into a helicopter, a dinner with politicians, and a proposition involving hundreds of thousands of stone ores that do not exist. Told deliberately from the edge of the room rather than the centre of it, The Observation is a controlled, period-exact drama about how an ordinary ambitious man becomes a witness — and about David Munyakei, the bank clerk who blew the whistle and paid for it with the rest of his life.',
    director: 'Pete Njagi',
    cast: ['Jabari Mutua', 'Sanaa Kariuki', 'Daudi Kimani', 'Dennis Githua'],
    accent: '#b45309',
    tagline: 'The gold was never there.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Zawadi Mwangi' },
      { role: 'Producer', name: 'Diana Gakuya' },
      { role: 'Editor', name: 'Collins Barasa' },
      { role: 'Production Design', name: 'Lucy Wangeci' },
    ],
    locations: ['Maasai Mara', 'Nairobi CBD', 'Kisumu'],
    themes: ['Power', 'Complicity', 'Truth', 'Legacy'],
    trailerNote: 'Now streaming on A3.',
  },
  {
    slug: 'pwani',
    title: 'Pwani',
    year: 2024,
    kind: 'Film',
    status: 'Now Streaming',
    rating: '16+',
    runtime: '2h 02m',
    language: 'Swahili · English',
    genres: ['Romance', 'Drama'],
    logline:
      'On the old streets of Lamu, a chef and a sailor fall in love against the turning of the monsoon.',
    synopsis:
      'Returning to the coast to settle her late grandmother\'s spice shop, Zuhura meets Salim, a dhow captain with one season left before he leaves for good. As the kaskazi winds shift, the two must decide whether to follow the tide or build something that lasts. A luminous, sun-drenched romance steeped in Swahili culture and coastal cuisine.',
    director: 'Halima Hassan',
    cast: ['Sanaa Kariuki', 'Dennis Githua', 'Zawadi Mwangi'],
    accent: '#0891b2',
    trailerNote: 'Official trailer premieres soon on A3.',
  },
  {
    slug: 'njambi-kenyas-best-bet',
    title: "Njambi: Kenya's Best Bet",
    year: 2024,
    kind: 'Film',
    status: 'Now Streaming',
    rating: '16+',
    runtime: '1h 51m',
    language: 'English · Sheng · Swahili',
    genres: ['Drama', 'Dark Comedy'],
    logline:
      'She borrowed a hundred thousand shillings. She won it all back. Nobody told her about the interest.',
    synopsis:
      'Njambi is twenty-five, brilliant with an economics degree, and one week behind on rent every single month. Her apartment empties into the neighbouring pastor\'s flat ahead of the auctioneers; her wardrobe still has the tags on. When the men she borrowed from finally come to collect, the night ends on the floor of a downtown casino with a card in a machine and one number standing between her and freedom. A sharp, funny, quietly devastating film about a debt that is mathematically designed never to end.',
    director: 'Pete Njagi',
    cast: ['Sanaa Kariuki', 'Daudi Kimani', 'Dennis Githua'],
    accent: '#db2777',
    tagline: 'Interest, too?',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Amara Njoroge' },
      { role: 'Producer', name: 'Grace Muthoni' },
      { role: 'Editor', name: 'Mercy Wairimu' },
      { role: 'Original Score', name: 'Juma Ali' },
    ],
    locations: ['Nairobi CBD', 'Eastlands', 'Westlands'],
    themes: ['Debt', 'Ambition', 'Shame', 'Survival'],
    trailerNote: 'Now streaming on A3.',
  },
  {
    slug: 'the-doctor-b-line',
    title: 'The Doctor B-Line',
    year: 2024,
    kind: 'Film',
    status: 'Now Streaming',
    rating: '13+',
    runtime: '1h 48m',
    language: 'English · Sheng',
    genres: ['Drama', 'Campus', 'Comedy'],
    logline:
      'Three medical students steal a final exam. Only one of them is caught — and thirty years later he is the best surgeon in the country.',
    synopsis:
      'Phillip, Benard and Kamau stage a fistfight to get a man away from a printer, and walk out of a Kenyan university IT room with the medical finals in hand. One of them studies anyway. One of them does not. What happens on exam day splits three lives in three directions and takes three decades to resolve. Framed from a boardroom in the country\'s top-ranked private hospital, The Doctor B-Line is a wry, warm-hearted drama about second routes, ruined names, and what determination looks like when it is pointed at the right thing.',
    director: 'Pete Njagi',
    cast: ['Jabari Mutua', 'Daudi Kimani', 'Dennis Githua', 'Neema Achieng'],
    accent: '#0d9488',
    tagline: 'Everybody gets a first line. This is about the second one.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Kevin Otieno' },
      { role: 'Producer', name: 'David Mburu' },
      { role: 'Editor', name: 'Sanaa Kariuki' },
      { role: 'Original Score', name: 'Faith Nasimiyu' },
    ],
    locations: ['Nairobi CBD', 'Eastlands', 'Nanyuki'],
    themes: ['Ambition', 'Consequence', 'Redemption', 'Friendship'],
    trailerNote: 'Now streaming on A3.',
  },
  {
    slug: 'kanju',
    title: 'Kanju',
    year: 2026,
    kind: 'Film',
    status: 'Coming Soon',
    rating: '13+',
    runtime: '2h 09m',
    language: 'English · Sheng',
    genres: ['Sci-Fi', 'Adventure'],
    logline:
      'In a solar-powered Nairobi of 2099, a teenage hacker uncovers a secret buried in the city\'s code.',
    synopsis:
      'Kanju imagines a gleaming, Afrofuturist capital where opportunity flows like current — until a glitch reveals who really controls the grid. A dazzling, hopeful sci-fi adventure about ingenuity, community and the future Africa is building for itself.',
    director: 'Diana Gakuya',
    cast: ['Tunda Omondi', 'Sanaa Kariuki', 'Dennis Githua'],
    accent: '#06b6d4',
    trailerNote: 'Premieres 2026. First-look trailer coming soon.',
  },
  {
    slug: 'hacking-my-besha',
    title: 'Hacking My Besha',
    year: 2026,
    kind: 'Film',
    status: 'Coming Soon',
    rating: '13+',
    runtime: '1h 38m',
    language: 'Sheng · English',
    genres: ['Comedy', 'Romance'],
    logline:
      'He hacked her phone to catch her cheating. What he found was a business plan — and a lot of explaining to do.',
    synopsis:
      'Kevo has one job: don\'t be the paranoid boyfriend. He fails immediately, cloning his girlfriend Amani\'s phone off a shady Tom Mboya Street stall after one too many "just a friend" DMs. What he uncovers instead is a secret savings group, a pitch deck, and a plan to open the restaurant she never told him she wanted — because the one time she tried, he laughed. A fast, funny, thoroughly modern Nairobi comedy about snooping, trust, and getting caught doing the wrong thing for a reason that turns out to matter.',
    director: 'Tunda Omondi',
    cast: ['Daudi Kimani', 'Neema Achieng', 'Jabari Mutua'],
    accent: '#2563eb',
    tagline: 'Some things you shouldn\'t go looking for.',
    crew: [
      { role: 'Director', name: 'Tunda Omondi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Amara Njoroge' },
      { role: 'Producer', name: 'Grace Muthoni' },
      { role: 'Editor', name: 'Mercy Wairimu' },
      { role: 'Original Score', name: 'Faith Nasimiyu' },
    ],
    locations: ['Nairobi CBD', 'Westlands', 'Eastlands'],
    themes: ['Trust', 'Comedy', 'Ambition', 'Communication'],
    trailerNote: 'Premieres 2026. First-look trailer coming soon.',
  },
  {
    slug: 'the-nairobi-exchange',
    title: 'The Nairobi Exchange',
    year: 2026,
    kind: 'Film',
    status: 'In Production',
    rating: '16+',
    runtime: 'In production',
    language: 'English · Swahili',
    genres: ['Thriller', 'Political', 'Drama'],
    logline:
      'A junior analyst finds a pattern in the trades that shouldn\'t exist. Following it up the chain is the last mistake she makes at this job — or ever.',
    synopsis:
      'Wanjiku is six months into her first job at a Nairobi brokerage when she notices the same phantom counterparty clearing suspiciously well-timed trades on the exchange, night after night, always just under the threshold that would trigger a flag. She tells her manager. He tells her to drop it. She doesn\'t. A tense, contemporary corporate thriller about what it costs to keep pulling a thread in a system built by people who very much do not want it pulled.',
    director: 'Pete Njagi',
    cast: ['Sanaa Kariuki', 'Dennis Githua', 'Jabari Mutua'],
    accent: '#0f766e',
    tagline: 'The market doesn\'t lie. The people running it do.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Kevin Otieno' },
      { role: 'Producer', name: 'Achieng Otieno' },
      { role: 'Editor', name: 'Collins Barasa' },
      { role: 'Production Design', name: 'Peter Gitau' },
    ],
    locations: ['Nairobi CBD', 'Westlands'],
    themes: ['Corruption', 'Courage', 'Power', 'Truth'],
    trailerNote: 'Currently in production.',
  },
  {
    slug: 'first-kenyan-into-space',
    title: 'The First Kenyan Into Space',
    year: 2026,
    kind: 'Film',
    status: 'In Production',
    rating: '16+',
    runtime: 'In production',
    language: 'Swahili · English · Russian',
    genres: ['Sci-Fi', 'Drama', 'Thriller'],
    logline:
      'The morning his daughter was born, a Rift Valley miner found the stone. He came back twenty-eight months later.',
    synopsis:
      'Jeremy Jalango is a shift boss at a Russian-owned mine in the Rift Valley, one day from becoming a father, and a week into being the man who has spent more time near the artifact than anyone alive. When the convoy arrives, the stone is welded to his wrist and Jeremy is taken — first out of the mine, then out of the country, then out of the atmosphere entirely. A grounded, furious science-fiction drama about extraction: of minerals, of labour, of a man from his own family, and about a history nobody will ever write down.',
    director: 'Pete Njagi',
    cast: ['Daudi Kimani', 'Neema Achieng', 'Jabari Mutua'],
    accent: '#4338ca',
    tagline: 'Not that it is ever going to make the news.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Brian Kiptoo' },
      { role: 'Producer', name: 'Achieng Otieno' },
      { role: 'Editor', name: 'Collins Barasa' },
      { role: 'Production Design', name: 'Salim Bakari' },
    ],
    locations: ['Great Rift Valley', 'Naivasha', 'Nairobi CBD'],
    themes: ['Extraction', 'Family', 'Erasure', 'Endurance'],
    trailerNote: 'Currently in production.',
  },
  {
    slug: 'dj-afro-to-madagascar',
    title: 'DJ Afro: To Madagascar',
    year: 2025,
    kind: 'Series',
    status: 'Now Streaming',
    rating: '16+',
    runtime: 'Season 1 · 8 episodes',
    language: 'English · Swahili · Sheng',
    genres: ['Sci-Fi', 'Action', 'Afrofuturism'],
    logline:
      'The year is 2055. Africa is the world\'s third-largest economy — and somebody has just bought its richest woman.',
    synopsis:
      'Thirty years after the accord that merged fifty-five states into one, the United States of Africa runs on its own currency, its own gold and its own code. Lydia Dybali is raising four million shareholders for a continental technology fund. Trevor — DJ Afro — plays the biggest room in Zimbabwe and takes an autonomous cab home. Then a helicopter comes through the smoke above his set, and the two of them discover exactly who signed what, and what it costs. Season one runs from a Gutu television studio to a penthouse in the clouds to a press event in Madagascar that nobody walks away from cleanly.',
    director: 'Pete Njagi',
    cast: ['Dennis Githua', 'Zawadi Mwangi', 'Jabari Mutua', 'Halima Hassan'],
    featured: true,
    accent: '#d946ef',
    tagline: 'One continent. One currency. One very bad idea.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Tunda Omondi' },
      { role: 'Producer', name: 'Diana Gakuya' },
      { role: 'Editor', name: 'Mercy Wairimu' },
      { role: 'Production Design', name: 'Peter Gitau' },
    ],
    locations: ['Nairobi CBD', 'Mombasa', 'Naivasha'],
    themes: ['Power', 'Sovereignty', 'Ambition', 'Loyalty'],
    trailerNote: 'All 8 episodes of season one now streaming on A3.',
  },
  {
    slug: 'ngoma',
    title: 'Ngoma',
    year: 2024,
    kind: 'Documentary',
    status: 'Now Streaming',
    rating: 'PG',
    runtime: '6 episodes',
    language: 'Swahili · English',
    genres: ['Documentary', 'Music'],
    logline:
      'A pulse-pounding journey through the sounds reshaping a continent — beat by beat.',
    synopsis:
      'From benga to gengetone, Ngoma travels through studios, street corners and stadiums to map the music driving a new African generation. A vibrant docuseries about rhythm, identity and the artists turning the volume all the way up.',
    director: 'Dennis Githua',
    cast: ['Featuring artists across East Africa'],
    accent: '#ea580c',
    trailerNote: 'All 6 episodes now streaming on A3.',
  },
  {
    slug: 'the-pastors-decision',
    title: "The Pastor's Decision",
    year: 2023,
    kind: 'Film',
    status: 'Now Streaming',
    rating: '16+',
    runtime: '34 min · short film',
    language: 'English · Swahili',
    genres: ['Drama', 'Short Film'],
    logline:
      'He heard exactly what the kids were planning for New Year\'s Eve. He decided it was not his place to say anything.',
    synopsis:
      'Pastor Paul finishes his last sermon of the year and overhears five teenagers in the front pews making plans. He starts to speak. He does not. On the walk home he runs into his brother-in-law — a dealer, and the one supplying them — and says nothing there either. A tight, unsparing short film about the small silences that only become decisions in hindsight, and the morning after that will not let a man put them down.',
    director: 'Pete Njagi',
    cast: ['Dennis Githua', 'Halima Hassan', 'Daudi Kimani'],
    accent: '#7e22ce',
    tagline: 'Nothing good makes the news.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Director of Photography', name: 'Amara Njoroge' },
      { role: 'Producer', name: 'Grace Muthoni' },
      { role: 'Editor', name: 'Neema Achieng' },
      { role: 'Sound Design', name: 'Joseph Kariuki' },
    ],
    locations: ['Eastlands', 'Nairobi CBD'],
    themes: ['Responsibility', 'Silence', 'Faith', 'Guilt'],
    trailerNote: 'Now streaming on A3.',
  },

  // Commercial & branded video
  {
    slug: 'safaricom-5g-launch', title: 'Safaricom 5G — City Pulse', year: 2025, kind: 'Commercial',
    status: 'Now Streaming', rating: 'All ages', runtime: '60s · 90s · 30s cuts', language: 'English · Swahili',
    genres: ['Brand Film', 'Tech', 'Launch'],
    logline: 'A kinetic launch film for Kenya’s widest 5G rollout — neon streets, real Nairobi.',
    synopsis: 'Multi-format campaign: 60s hero, 90s extended and social cutdowns. Drone sweeps, handheld street energy and product hero shots across Westlands and the Industrial Area.',
    director: 'Pete Njagi', cast: ['Brand talent · A3 crew'], accent: '#16a34a', trailerNote: 'Client reel excerpt.',
  },
  {
    slug: 'equity-bank-sme', title: 'Equity Bank — Built Here', year: 2024, kind: 'Commercial',
    status: 'Now Streaming', rating: 'All ages', runtime: '2m 15s', language: 'English · Swahili',
    genres: ['Corporate', 'Documentary-style'],
    logline: 'Real SME founders. One bank. A film about building from the ground up.',
    synopsis: 'Documentary-style brand film following three Kenyan entrepreneurs from workshop to storefront.',
    director: 'Hopeking Muchira', cast: ['Kenyan SME founders'], accent: '#b91c1c', trailerNote: 'Client reel excerpt.',
  },
  {
    slug: 'tusker-music-festival', title: 'Tusker — Festival Anthem', year: 2024, kind: 'Commercial',
    status: 'Now Streaming', rating: 'All ages', runtime: '45s', language: 'English · Sheng',
    genres: ['Music Video', 'Live Event'],
    logline: 'Crowd, colour, bass — a festival spot cut in under 48 hours from live footage.',
    synopsis: 'Same-day ingest, overnight edit, delivery before sunrise for a major beer-brand festival spot.',
    director: 'Tunda Omondi', cast: ['Festival performers'], accent: '#ca8a04', trailerNote: 'Client reel excerpt.',
  },
  {
    slug: 'unicef-education-campaign', title: 'UNICEF — Every Child Learns', year: 2023, kind: 'Commercial',
    status: 'Now Streaming', rating: 'All ages', runtime: '90s · social suite', language: 'English · Swahili',
    genres: ['NGO', 'Social impact'],
    logline: 'A multi-language PSA suite for regional broadcast.',
    synopsis: 'Hero film plus 30s/15s cutdowns, vertical social edits and stills. Shot in Nairobi, Mombasa and Kisumu.',
    director: 'Dennis Githua', cast: ['Educators · community leaders'], accent: '#0284c7', trailerNote: 'Client reel excerpt.',
  },

  // Sport coverage
  {
    slug: 'kenya-rugby-safari-sevens', title: 'Safari Sevens — Full Coverage', year: 2025, kind: 'Sport',
    status: 'Now Streaming', rating: 'All ages', runtime: 'Matchday broadcast package', language: 'English',
    genres: ['Rugby', 'HSBC Sevens', 'Broadcast'],
    logline: 'Multi-cam match coverage and post-match interviews for Kenya’s home Sevens.',
    synopsis: 'Six-camera match coverage, slo-mo replays, tunnel cams and a 12-minute tournament recap.',
    director: 'Tunda Omondi', cast: ['Kenya Sevens'], featured: true, accent: '#dc2626', trailerNote: 'Broadcast reel excerpt.',
  },
  {
    slug: 'gor-mahia-kpl-highlights', title: 'Gor Mahia — Season Highlights', year: 2024, kind: 'Sport',
    status: 'Now Streaming', rating: 'All ages', runtime: '22m season film', language: 'Swahili · English',
    genres: ['Football', 'KPL', 'Highlights'],
    logline: 'A season-long football film — goals, derbies and locker-room moments.',
    synopsis: 'Embedded with Gor Mahia for a full KPL season: highlights, tunnel access and a narrated season review.',
    director: 'Hopeking Muchira', cast: ['Gor Mahia FC'], accent: '#15803d', trailerNote: 'Club reel excerpt.',
  },
  {
    slug: 'kasarani-athletics-champs', title: 'Kasarani — National Athletics', year: 2025, kind: 'Sport',
    status: 'Now Streaming', rating: 'All ages', runtime: 'Live + 8m recap', language: 'English',
    genres: ['Athletics', 'Track & Field', 'Live'],
    logline: 'Track-side 4K, finish-line super-slo and same-day highlight packages.',
    synopsis: 'End-to-end athletics coverage at Kasarani with athlete interviews and same-night highlights.',
    director: 'Diana Gakuya', cast: ['National athletics team'], accent: '#7c3aed', trailerNote: 'Broadcast reel excerpt.',
  },
  {
    slug: 'junior-hoops-nairobi', title: 'Junior Hoops — Nairobi League', year: 2024, kind: 'Sport',
    status: 'Now Streaming', rating: 'All ages', runtime: '10-episode series', language: 'English · Sheng',
    genres: ['Basketball', 'Youth', 'Series'],
    logline: 'A youth basketball league filmed like a docuseries.',
    synopsis: 'Ten short episodes following neighbourhood teams through a Nairobi junior league.',
    director: 'Sanaa Kariuki', cast: ['Junior league athletes'], accent: '#f97316', trailerNote: 'Series trailer on request.',
  },
  {
    slug: 'boxing-night-kenya', title: 'Fight Night Kenya — Main Card', year: 2025, kind: 'Sport',
    status: 'Coming Soon', rating: '16+', runtime: 'PPV broadcast package', language: 'English',
    genres: ['Boxing', 'Combat', 'Live'],
    logline: 'Ring cams, corner audio and walkout films for a Nairobi arena boxing card.',
    synopsis: 'Full fight-night production: walkout films, five-camera ring coverage and post-fight interviews.',
    director: 'Pete Njagi', cast: ['Kenyan boxing roster'], accent: '#991b1b', trailerNote: 'Premieres on the next fight card.',
  },

  // A3 AI Originals — generative / AI-animated shorts made in the A3 AI Lab
  {
    slug: 'neon-savannah', title: 'Neon Savannah', year: 2025, kind: 'Film', ai: true,
    status: 'Now Streaming', rating: 'PG', runtime: '14 min', language: 'Swahili · English',
    genres: ['Animation', 'Afrofuturism', 'Adventure'],
    logline: 'A lone herder crosses a bioluminescent savannah guarded by a spirit lion of light.',
    synopsis: 'A3\'s first fully AI-animated short. In a savannah lit from within, a young herder follows a spirit lion made of light toward a promise left by the ancestors. Every frame was generated, art-directed and finished in the A3 AI Lab — a proof of what Kenyan storytelling can do with new tools.',
    director: 'Diana Gakuya', cast: ['Generative ensemble'], accent: '#22d3ee', trailerNote: 'An A3 AI Original — first look.',
  },
  {
    slug: 'digital-ancestors', title: 'Digital Ancestors', year: 2025, kind: 'Film', ai: true,
    status: 'Now Streaming', rating: 'PG', runtime: '17 min', language: 'English · Luo',
    genres: ['Animation', 'Documentary', 'Afrofuturism'],
    logline: 'A young archivist meets the holographic elders keeping a people\'s memory alive.',
    synopsis: 'An AI-generated speculative documentary. In a near-future Kisumu, a memory archivist converses with luminous holograms of elders — and learns that remembering is its own act of resistance. Made end-to-end in the A3 AI Lab.',
    director: 'Dennis Githua', cast: ['Generative ensemble'], accent: '#38bdf8', trailerNote: 'An A3 AI Original — first look.',
  },
  {
    slug: 'mombasa-2140', title: 'Mombasa 2140', year: 2025, kind: 'Film', ai: true,
    status: 'Now Streaming', rating: 'PG-13', runtime: '20 min', language: 'Swahili · English',
    genres: ['Animation', 'Sci-Fi', 'Adventure'],
    logline: 'In a floating coastal megacity, a dhow pilot smuggles hope past the tide barons.',
    synopsis: 'A sweeping AI-animated sci-fi set in a Mombasa of dhow-shaped towers rising from a risen sea. A young pilot runs one last cargo — and finds the future is worth fighting for. Generated and graded in the A3 AI Lab.',
    director: 'Hopeking Muchira', cast: ['Generative ensemble'], accent: '#f59e0b', trailerNote: 'An A3 AI Original — first look.',
  },
  {
    slug: 'dreamscapes', title: 'Dreamscapes', year: 2026, kind: 'Film', ai: true,
    status: 'Coming Soon', rating: 'PG', runtime: '12 min', language: 'No dialogue',
    genres: ['Animation', 'Art Film', 'Fantasy'],
    logline: 'A sleeping child drifts through a Nairobi that dissolves into birds and gold.',
    synopsis: 'A wordless, painterly AI art-film — a child\'s dream where the city breathes, dissolves into flocks of birds and reassembles in gold light. An experiment in pure generative imagery from the A3 AI Lab.',
    director: 'Sanaa Kariuki', cast: ['Generative ensemble'], accent: '#e0a54b', trailerNote: 'An A3 AI Original — premieres 2026.',
  },
  {
    slug: 'the-signal', title: 'The Signal', year: 2025, kind: 'Film', ai: true,
    status: 'Now Streaming', rating: '13+', runtime: '16 min', language: 'Sheng · English',
    genres: ['Animation', 'Sci-Fi', 'Thriller'],
    logline: 'A rooftop hacker catches a transmission that could rewrite the city\'s code.',
    synopsis: 'A moody AI-animated thriller. On a rain-soaked Nairobi rooftop, a hacker intercepts a beam of light rising from the skyline — a signal that isn\'t supposed to exist. Made in the A3 AI Lab.',
    director: 'Pete Njagi', cast: ['Generative ensemble'], accent: '#2dd4bf', trailerNote: 'An A3 AI Original — first look.',
  },
  {
    slug: 'spirit-machine', title: 'Spirit Machine', year: 2026, kind: 'Film', ai: true,
    status: 'Coming Soon', rating: 'PG-13', runtime: '19 min', language: 'Swahili · English',
    genres: ['Animation', 'Fantasy', 'Adventure'],
    logline: 'A guardian woven from brass and prayer awakens to protect a sacred forest.',
    synopsis: 'An AI-animated myth for the machine age: a guardian built from brass, wood and African pattern stirs to life to defend a glowing sacred forest from those who would drain it. Generated in the A3 AI Lab.',
    director: 'Tunda Omondi', cast: ['Generative ensemble'], accent: '#eab308', trailerNote: 'An A3 AI Original — premieres 2026.',
  },

  // A3 Animation Originals — hand-crafted 2D/3D/CG animated features from the studio
  {
    slug: 'dj24-war-of-sound', title: 'DJ24: War of Sound', year: 2025, kind: 'Film', animation: true,
    status: 'Now Streaming', rating: 'PG', runtime: '1h 38m', language: 'English · Sheng',
    genres: ['Animation', 'Musical', 'Adventure'],
    logline: 'When the city\u2019s music is stolen, a young DJ must rebuild the beat and win the War of Sound.',
    synopsis: 'In a Nairobi built from speakers and light, twelve-year-old Deejay discovers that the city\u2019s music is being silenced note by note. Armed with an old turntable and a fearless crew, he sets out to rebuild the rhythm of his home \u2014 and finds that the loudest sound of all is a city that refuses to go quiet. A vibrant animated musical about family, courage and finding your own beat.',
    director: 'Pete Njagi', cast: ['Voice ensemble'], accent: '#6366f1', trailerNote: 'An A3 Animation Original — first look.',
  },
  {
    slug: 'factor-c', title: 'Factor C', year: 2025, kind: 'Film', animation: true,
    status: 'Now Streaming', rating: 'PG-13', runtime: '1h 42m', language: 'English \u00b7 Swahili \u00b7 Maa',
    genres: ['Animation', 'Action', 'Fantasy'],
    logline: 'A scarred Maasai warrior walks a boy who is not quite human into a walled city that hunts his kind.',
    synopsis: 'Fifty years ago a woman turned into something else and burned a village down with her child still calling for her. In the present, Leboo \u2014 six-foot-three, dreadlocked with white beads at the front, a red-yellow-black shuka worn like a cloak over a body of hidden scars \u2014 brings eleven-year-old Rex Rodak through the gates of Runga City with one instruction: blend in, draw no attention. The instruction lasts about as long as the walk to the market square. A muscular, beautifully drawn animated action-fantasy about what people become, who gets to decide it, and the man who chose to stand between a boy and the answer.',
    director: 'Pete Njagi', cast: ['Voice ensemble'], accent: '#22d3ee',
    tagline: 'We blend in. We don\u2019t draw attention to ourselves.',
    crew: [
      { role: 'Director', name: 'Pete Njagi' },
      { role: 'Screenplay', name: 'Pete Njagi' },
      { role: 'Animation Director', name: 'Diana Gakuya' },
      { role: 'Producer', name: 'David Mburu' },
      { role: 'Editor', name: 'Collins Barasa' },
      { role: 'Original Score', name: 'Dennis Githua' },
    ],
    themes: ['Identity', 'Protection', 'Prejudice', 'Belonging'],
    trailerNote: 'An A3 Animation Original \u2014 first look.',
  },
  {
    slug: 'billionaire-x', title: 'Billionaire X', year: 2025, kind: 'Film', animation: true,
    status: 'Now Streaming', rating: 'PG', runtime: '1h 45m', language: 'English · Sheng',
    genres: ['Animation', 'Comedy', 'Adventure'],
    logline: 'A broke market kid stumbles into a fortune \u2014 and the wildest, funniest day of his life.',
    synopsis: 'Ex hustles sodas at the busiest market in the city, dreaming big and owning nothing. Then one lost briefcase turns his ordinary morning into a laugh-out-loud chase across town, where he learns that being a real \u201cbillionaire\u201d has nothing to do with money. A fast, funny, big-hearted animated comedy for the whole family.',
    director: 'Hopeking Muchira', cast: ['Voice ensemble'], accent: '#f59e0b', trailerNote: 'An A3 Animation Original — first look.',
  },
  {
    slug: 'planet-infinite', title: 'Planet Infinite', year: 2026, kind: 'Film', animation: true,
    status: 'Coming Soon', rating: 'PG', runtime: '1h 40m', language: 'English',
    genres: ['Animation', 'Sci-Fi', 'Family'],
    logline: 'Two young explorers leap between endless worlds to find their way home.',
    synopsis: 'When a backyard experiment flings siblings Zola and Juma through a doorway to Planet Infinite \u2014 a universe of endless, ever-changing worlds \u2014 they must work together, world by world, to find the way back. A dazzling animated space adventure about wonder, siblinghood and the pull of home.',
    director: 'Sanaa Kariuki', cast: ['Voice ensemble'], accent: '#a78bfa', trailerNote: 'An A3 Animation Original — premieres 2026.',
  },
  {
    slug: 'chai-and-the-comet', title: 'Chai & the Comet', year: 2026, kind: 'Film', animation: true,
    status: 'Coming Soon', rating: 'G', runtime: '1h 30m', language: 'No dialogue · Score',
    genres: ['Animation', 'Fantasy', 'Family'],
    logline: 'A highland girl befriends a fallen comet and races to return it to the sky.',
    synopsis: 'High in the misty tea farms, a lonely girl named Chai finds a comet that has tumbled to earth \u2014 warm, glowing and very far from home. Together they journey across a hushed, painterly Kenya to send it back to the stars, and Chai learns that goodbyes can be the most beautiful part of a friendship. A wordless, tender animated fable told through image and score.',
    director: 'Sanaa Kariuki', cast: ['Voice ensemble'], accent: '#fb7185', trailerNote: 'An A3 Animation Original — premieres 2026.',
  },
  {
    slug: 'the-last-baobab', title: 'The Last Baobab', year: 2025, kind: 'Film', animation: true,
    status: 'Now Streaming', rating: 'G', runtime: '1h 34m', language: 'English · Swahili',
    genres: ['Animation', 'Adventure', 'Nature'],
    logline: 'The animals of the savannah unite to protect the oldest tree in the world.',
    synopsis: 'When the ancient baobab that shelters every creature on the plain begins to fade, an unlikely band of animals \u2014 led by a very small, very brave meerkat \u2014 sets out to save it. Across a golden-hour Serengeti, they discover that even the mightiest tree grows from the smallest act of courage. A sweeping, heartwarming animated adventure about home and the wild things worth protecting.',
    director: 'Tunda Omondi', cast: ['Voice ensemble'], accent: '#84cc16', trailerNote: 'An A3 Animation Original — first look.',
  },

  // A3 Anime — episodic animated series (shown in Series & Docs and Animation)
  {
    slug: 'billionaire-x-the-series', title: 'Billionaire X: The Series', year: 2026, kind: 'Series', animation: true,
    status: 'Now Streaming', rating: 'PG', runtime: '8-episode series', language: 'English · Sheng',
    genres: ['Anime', 'Comedy', 'Adventure'],
    logline: 'The hit animated comedy returns as a series — one broke market kid, a whole city of trouble.',
    synopsis: 'Fresh off the wildest day of his life, Ex is back — and now the whole city knows his name. Across eight fast, funny episodes, our favourite market hustler juggles new schemes, old friends and the growing legend of \u201cBillionaire X\u201d, learning again and again that real riches have nothing to do with money. A big-hearted anime comedy series for the whole family.',
    director: 'Hopeking Muchira', cast: ['Voice ensemble'], accent: '#f59e0b', trailerNote: 'An A3 Anime Original — new episodes monthly.',
  },
  {
    slug: 'neon-ronin', title: 'Neon Ronin', year: 2026, kind: 'Series', animation: true,
    status: 'Now Streaming', rating: '13+', runtime: '12-episode series', language: 'Swahili · English',
    genres: ['Anime', 'Action', 'Sci-Fi'],
    logline: 'A masterless swordswoman guards a rain-soaked Nairobi where memories are currency.',
    synopsis: 'In a neon megacity built on stolen memory, a wandering ronin sells her blade to those the system forgot. Twelve stylish, hard-edged episodes trade in honour, revenge and the price of remembering — A3\u2019s first action anime, drawn in the studio\u2019s signature Afro-cyberpunk style.',
    director: 'Diana Gakuya', cast: ['Voice ensemble'], accent: '#7c3aed', trailerNote: 'An A3 Anime Original — season one streaming.',
  },
  {
    slug: 'savannah-guardians', title: 'Savannah Guardians', year: 2026, kind: 'Series', animation: true,
    status: 'Coming Soon', rating: 'PG', runtime: '10-episode series', language: 'English · Swahili',
    genres: ['Anime', 'Adventure', 'Fantasy'],
    logline: 'Five kids and their spirit-animal partners defend the last wild places of the plains.',
    synopsis: 'When the ancient balance of the savannah begins to break, five young guardians awaken bonds with towering spirit animals \u2014 lion, elephant, crane, pangolin and cheetah. Ten sweeping episodes of teamwork, courage and wonder, drawn as a warm, cinematic anime for family audiences everywhere.',
    director: 'Tunda Omondi', cast: ['Voice ensemble'], accent: '#16a34a', trailerNote: 'An A3 Anime Original — premieres 2026.',
  },
];

export const films = [...kuzaFilms, ...studioTitles.filter(f => f.kind !== 'Film' || f.ai || f.animation)];

export const getFilm = (slug: string): Film | undefined =>
  films.find((f) => f.slug === slug) ?? studioTitles.find((f) => f.slug === slug);

export const featuredFilms = (): Film[] => films.filter((f) => f.featured);

/** A3 AI Originals (generative). */
export const aiFilms = (): Film[] => films.filter((f) => f.ai);

/** A3 Animation Originals (2D/3D/CG animated films). */
export const animatedFilms = (): Film[] => films.filter((f) => f.animation);

/** Everything in the standard catalogue — excludes AI + Animation Originals (dedicated pages). */
export const standardFilms = (): Film[] => films.filter((f) => !f.ai && !f.animation);

// Standard catalogue selectors exclude AI + Animation Originals (they have dedicated pages).
export const byStatus = (status: Film['status']): Film[] =>
  films.filter((f) => f.status === status && !f.ai && !f.animation);

export const byKind = (kind: Film['kind']): Film[] =>
  films.filter((f) => f.kind === kind && !f.ai && !f.animation);

const filmGroup = (f: Film): 'ai' | 'animation' | 'standard' =>
  f.ai ? 'ai' : f.animation ? 'animation' : 'standard';

export const relatedFilms = (film: Film, count = 6): Film[] => {
  const scored = films
    .filter((f) => f.slug !== film.slug && filmGroup(f) === filmGroup(film))
    .map((f) => ({
      f,
      score: f.genres.filter((g) => film.genres.includes(g)).length,
    }))
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map((s) => s.f);
};

export const allGenres = (): string[] =>
  Array.from(new Set(films.filter((f) => !f.ai).flatMap((f) => f.genres))).sort();
