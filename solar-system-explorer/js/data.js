// Kid-friendly Solar System, Comets, Black Hole, Nebula, Constellations & Surface Landing Data
window.SPACE_DATA = [
  {
    id: "sun", name: "The Sun", category: "Yellow Dwarf Star", emoji: "☀️", radarColor: "#ffcc00",
    radius: 26, orbitRadius: 0, orbitSpeed: 0, rotationSpeed: 0.008, tilt: 0.12, textureType: "sun", isStar: true, quickJump: true,
    description: "The Sun is a giant, glowing ball of super-hot gas at the center of our Solar System, erupting with fiery solar flares!",
    facts: { "Size": "109x wider than Earth", "Temperature": "5,500 °C (surface)", "Age": "4.6 billion years", "Feature": "Fiery Solar Flares" },
    didYouKnow: ["More than 1 million Earths could fit inside the Sun!", "Solar flares are giant bursts of energy leaping out from the Sun's surface!", "Sunlight takes about 8 minutes to reach Earth."],
    quiz: { q: "How many Earths could fit inside the Sun?", opts: ["About 100", "Over 1 million!", "About 5,000"], ans: 1 }
  },
  {
    id: "mercury", name: "Mercury", category: "Rocky Planet", emoji: "🪨", radarColor: "#b5afa8",
    radius: 3.4, orbitRadius: 56, orbitSpeed: 0.0042, rotationSpeed: 0.012, tilt: 0.03, textureType: "mercury", quickJump: true,
    surface: { ground: 0x8b857e, rock: 0x5c5752, sky: 0x05060f, gravity: 0.38, label: "Gravity: 0.38g — Super Bouncy!" },
    description: "Mercury is the smallest planet and the closest one to the Sun. It zooms around the Sun faster than any other planet!",
    facts: { "Distance from Sun": "58 million km", "Year Length": "88 Earth days", "Temperature": "-180 °C to 430 °C", "Moons": "0" },
    didYouKnow: ["Even though Mercury is closest to the Sun, Venus is actually hotter!", "Mercury's surface is covered in craters, just like Earth's Moon."],
    quiz: { q: "How many moons does Mercury have?", opts: ["Zero", "Two", "Five"], ans: 0 }
  },
  {
    id: "venus", name: "Venus", category: "Rocky Planet", emoji: "💛", radarColor: "#f4a261",
    radius: 5.5, orbitRadius: 84, orbitSpeed: 0.0031, rotationSpeed: -0.008, tilt: 3.09, textureType: "venus", quickJump: true,
    surface: { ground: 0xd98a3c, rock: 0x9e5418, sky: 0x7c4a12, gravity: 0.9, label: "Gravity: 0.90g — Thick Golden Sky!" },
    description: "Venus is wrapped in thick, swirly clouds that trap heat like a giant blanket, making it the hottest planet in our Solar System.",
    facts: { "Distance from Sun": "108 million km", "Year Length": "225 Earth days", "Temperature": "465 °C", "Spin": "Backward (Retrograde)" },
    didYouKnow: ["Venus spins backward compared to almost every other planet!", "A day on Venus is actually longer than its entire year."],
    quiz: { q: "Which planet is the hottest in our Solar System?", opts: ["Mercury", "Venus", "Mars"], ans: 1 }
  },
  {
    id: "earth", name: "Earth", category: "Rocky Planet", emoji: "🌍", radarColor: "#38bdf8",
    radius: 6.2, orbitRadius: 120, orbitSpeed: 0.0024, rotationSpeed: 0.022, tilt: 0.41, textureType: "earth", quickJump: true,
    surface: { ground: 0x22c55e, rock: 0x64748b, sky: 0x38bdf8, gravity: 1.0, label: "Gravity: 1.0g — Home Sweet Home!" },
    description: "Earth is our home! It is the only known planet with liquid oceans, breathable air, fluffy clouds, and millions of living creatures.",
    facts: { "Distance from Sun": "150 million km", "Year Length": "365.25 days", "Temperature": "15 °C (average)", "Moons": "1 (The Moon)" },
    didYouKnow: ["About 71% of Earth's surface is covered in water!", "Earth spins once on its axis every 24 hours, giving us day and night."],
    quiz: { q: "How much of Earth's surface is covered by water?", opts: ["About 25%", "About 71%", "About 95%"], ans: 1 }
  },
  {
    id: "moon", name: "The Moon", category: "Natural Satellite", emoji: "🌙", radarColor: "#e2e8f0",
    radius: 1.8, parentId: "earth", orbitRadius: 15, orbitSpeed: 0.022, rotationSpeed: 0.015, tilt: 0.11, textureType: "moon", quickJump: true,
    surface: { ground: 0xb8bcc4, rock: 0x737882, sky: 0x02030a, gravity: 0.16, label: "Gravity: 0.16g — Giant Moon Leaps!" },
    description: "The Moon is Earth's loyal space neighbor. Its gravity pulls on Earth's oceans to create high and low tides every day!",
    facts: { "Distance from Earth": "384,400 km", "Orbit Time": "27.3 Earth days", "Temperature": "-173 °C to 127 °C", "Gravity": "1/6th of Earth's" },
    didYouKnow: ["Astronaut footprints on the Moon can stay there for millions of years because there is no wind!", "Twelve astronauts have walked on the Moon so far."],
    quiz: { q: "Why do astronaut footprints stay on the Moon for millions of years?", opts: ["Glue on their boots", "There is no wind or rain", "The Moon is frozen solid"], ans: 1 }
  },
  {
    id: "iss", name: "International Space Station (ISS)", category: "Space Laboratory", emoji: "🛰️", radarColor: "#ffffff",
    radius: 1.1, parentId: "earth", orbitRadius: 9.5, orbitSpeed: 0.055, rotationSpeed: 0.015, tilt: 0.2, textureType: "iss", isISS: true, quickJump: true,
    description: "The ISS is a giant science lab floating in space where astronauts from around the world live, float in zero gravity, and do cool experiments!",
    facts: { "Height above Earth": "408 km", "Speed": "27,600 km/h", "Orbits per Day": "16 sunrises!", "Size": "Like a football field" },
    didYouKnow: ["Astronauts on the ISS see 16 sunrises and 16 sunsets every single day!", "It zooms around Earth once every 90 minutes."],
    quiz: { q: "How many sunrises do astronauts on the ISS see each day?", opts: ["1 sunrise", "4 sunrises", "16 sunrises!"], ans: 2 }
  },
  {
    id: "mars", name: "Mars", category: "Rocky Planet", emoji: "🔴", radarColor: "#ef4444",
    radius: 4.5, orbitRadius: 162, orbitSpeed: 0.0019, rotationSpeed: 0.021, tilt: 0.44, textureType: "mars", quickJump: true,
    surface: { ground: 0xc1440e, rock: 0x7c2d12, sky: 0x8c3b20, gravity: 0.38, label: "Gravity: 0.38g — Red Planet Explorer!" },
    description: "Mars is called the Red Planet because its rusty iron dust makes the whole world look reddish-orange. Robot rovers are exploring it right now!",
    facts: { "Distance from Sun": "228 million km", "Year Length": "687 Earth days", "Temperature": "-63 °C (average)", "Moons": "2 (Phobos & Deimos)" },
    didYouKnow: ["Mars has the tallest volcano in the Solar System—Olympus Mons, 3x taller than Mount Everest!", "Sunsets on Mars look blue instead of orange."],
    quiz: { q: "What color are sunsets on Mars?", opts: ["Bright green", "Blue!", "Purple"], ans: 1 }
  },
  {
    id: "asteroid_belt", name: "Main Asteroid Belt", category: "Glowing Asteroid Belt", emoji: "☄️", radarColor: "#fbbf24",
    radius: 5.0, orbitRadius: 208, orbitSpeed: 0.0013, rotationSpeed: 0.025, tilt: 0.2, textureType: "ceres", quickJump: false,
    description: "Between Mars and Jupiter lies a huge glowing ring of millions of space rocks and mineral-rich asteroids!",
    facts: { "Location": "Between Mars & Jupiter", "Largest Object": "Dwarf Planet Ceres", "Number of Rocks": "Millions!", "Temperature": "-73 °C" },
    didYouKnow: ["Even though there are millions of asteroids, they are super far apart—a spaceship can fly right through safely!"],
    quiz: { q: "Which two planets is the Main Asteroid Belt between?", opts: ["Earth & Mars", "Mars & Jupiter", "Saturn & Uranus"], ans: 1 }
  },
  {
    id: "jupiter", name: "Jupiter", category: "Gas Giant", emoji: "🟠", radarColor: "#fb923c",
    radius: 15.5, orbitRadius: 265, orbitSpeed: 0.0011, rotationSpeed: 0.045, tilt: 0.05, textureType: "jupiter", quickJump: true,
    surface: { ground: 0xc87d55, rock: 0x9c5a3c, sky: 0x78350f, gravity: 2.4, label: "Cloud Probe Mode — Super Heavy 2.4g!", isGas: true },
    description: "Jupiter is the king of the planets—bigger than all the other planets put together! It spins super fast and has a giant storm.",
    facts: { "Distance from Sun": "778 million km", "Day Length": "Under 10 hours!", "Temperature": "-110 °C", "Moons": "95 known moons" },
    didYouKnow: ["Jupiter's Great Red Spot is a giant hurricane bigger than Earth that has been spinning for over 300 years!", "Jupiter spins faster than any other planet."],
    quiz: { q: "What is Jupiter's famous Great Red Spot?", opts: ["A giant volcano", "A giant spinning storm", "A red ocean"], ans: 1 }
  },
  {
    id: "saturn", name: "Saturn", category: "Gas Giant", emoji: "🪐", radarColor: "#fde047",
    radius: 13.0, orbitRadius: 345, orbitSpeed: 0.00085, rotationSpeed: 0.04, tilt: 0.47, textureType: "saturn", hasRings: true, ringInner: 16.5, ringOuter: 29.5, quickJump: true,
    surface: { ground: 0xd9b36c, rock: 0xa68342, sky: 0x5c461c, gravity: 1.07, label: "Cloud Probe Mode — Rings in the Sky!", isGas: true },
    description: "Saturn is famous for its dazzling, wide rings made of billions of chunks of sparkling ice and rock!",
    facts: { "Distance from Sun": "1.4 billion km", "Year Length": "29.5 Earth years", "Temperature": "-140 °C", "Moons": "146 known moons" },
    didYouKnow: ["Saturn is so light for its size that if you had a giant bathtub, Saturn would float in water!"],
    quiz: { q: "What are Saturn's rings mostly made of?", opts: ["Gold dust", "Chunks of ice and rock", "Cotton candy"], ans: 1 }
  },
  {
    id: "uranus", name: "Uranus", category: "Ice Giant", emoji: "🩵", radarColor: "#67e8f9",
    radius: 9.2, orbitRadius: 425, orbitSpeed: 0.00062, rotationSpeed: -0.028, tilt: 1.71, textureType: "uranus", hasRings: true, ringInner: 12.2, ringOuter: 15.8, quickJump: true,
    surface: { ground: 0x48bfe3, rock: 0x2a8fb3, sky: 0x164e63, gravity: 0.89, label: "Ice Cloud Probe — Chilly Cyan World!", isGas: true },
    description: "Uranus is a chilly, pale-blue ice giant that rolls around the Sun tipped completely on its side!",
    facts: { "Distance from Sun": "2.9 billion km", "Year Length": "84 Earth years", "Temperature": "-195 °C", "Moons": "28 known moons" },
    didYouKnow: ["Uranus is tilted 98 degrees, so it rolls around the Sun like a bowling ball!"],
    quiz: { q: "What makes Uranus so unusual as it orbits the Sun?", opts: ["It is square", "It rolls on its side!", "It has no gravity"], ans: 1 }
  },
  {
    id: "neptune", name: "Neptune", category: "Ice Giant", emoji: "🔵", radarColor: "#3b82f6",
    radius: 9.0, orbitRadius: 500, orbitSpeed: 0.00048, rotationSpeed: 0.03, tilt: 0.49, textureType: "neptune", quickJump: true,
    surface: { ground: 0x1d4ed8, rock: 0x1e3a8a, sky: 0x0f172a, gravity: 1.14, label: "Ice Cloud Probe — Supersonic Winds!", isGas: true },
    description: "Neptune is a deep, royal-blue ice giant famous for the fastest supersonic winds in the Solar System!",
    facts: { "Distance from Sun": "4.5 billion km", "Year Length": "165 Earth years", "Temperature": "-200 °C", "Moons": "16 known moons" },
    didYouKnow: ["Winds on Neptune can blow at 2,100 km/h—faster than a fighter jet!", "Deep inside Neptune, it might actually rain tiny diamonds!"],
    quiz: { q: "What do scientists think might rain deep inside Neptune?", opts: ["Chocolate", "Tiny diamonds!", "Frogs"], ans: 1 }
  },
  {
    id: "pluto", name: "Pluto", category: "Dwarf Planet", emoji: "🤍", radarColor: "#e2e8f0",
    radius: 3.0, orbitRadius: 575, orbitSpeed: 0.00035, rotationSpeed: 0.012, tilt: 2.1, textureType: "pluto", quickJump: true,
    surface: { ground: 0xc2aa96, rock: 0x7d6552, sky: 0x02030a, gravity: 0.06, label: "Gravity: 0.06g — Ultra-High Space Jumps!" },
    description: "Pluto is a frosty dwarf planet in the Kuiper Belt with mountains of solid water ice and a giant heart-shaped glacier!",
    facts: { "Distance from Sun": "5.9 billion km", "Year Length": "248 Earth years", "Temperature": "-230 °C", "Moons": "5 (biggest is Charon)" },
    didYouKnow: ["Pluto has a giant bright heart shape on it called Tombaugh Regio!", "Pluto is smaller than Earth's Moon."],
    quiz: { q: "What famous shape is on Pluto's icy surface?", opts: ["A star", "A giant heart!", "A smiley face"], ans: 1 }
  },
  {
    id: "halleys_comet", name: "Halley's Comet", category: "Icy Comet", emoji: "☄️", radarColor: "#67e8f9",
    radius: 2.6, isComet: true, orbitRadius: 240, orbitSpeed: 0.0032, rotationSpeed: 0.03, quickJump: true,
    description: "Halley's Comet is a giant glowing snowball of ice and dust! As it zooms near the Sun, heat melts its ice into a dazzling tail millions of kilometers long!",
    facts: { "Returns Every": "76 Earth years", "Next Visit": "Year 2061", "Made Of": "Ice, rock & space dust", "Tail Direction": "Always away from Sun" },
    didYouKnow: ["A comet's tail ALWAYS points away from the Sun because the solar wind blows it back!", "People have been watching Halley's Comet for over 2,000 years."],
    quiz: { q: "Which way does a comet's glowing tail always point?", opts: ["Straight down", "Away from the Sun!", "Toward Earth"], ans: 1 }
  },
  {
    id: "orion_nebula", name: "Orion Nebula", category: "Star-Forming Nebula", emoji: "🌫️",
    radius: 42, isNebula: true, fixedPos: [-580, 290, -780], rotationSpeed: 0.001, quickJump: false,
    description: "A nebula is a gigantic, colorful cloud of glowing space gas and dust where thousands of brand-new baby stars are being born!",
    facts: { "Distance": "1,344 light-years", "Width": "24 light-years across", "Nickname": "Stellar Nursery", "Visible?": "Yes, with your eyes!" },
    didYouKnow: ["Our own Sun was born inside a giant nebula just like this 4.6 billion years ago!"],
    quiz: { q: "What happens inside a nebula?", opts: ["Brand-new stars are born!", "Planets freeze", "Aliens park rockets"], ans: 0 }
  },
  {
    id: "black_hole", name: "Sagittarius A* (Black Hole)", category: "Supermassive Black Hole", emoji: "🕳️",
    radius: 22, isBlackHole: true, fixedPos: [480, 210, -1020], rotationSpeed: 0.02, quickJump: true,
    description: "A black hole is a place in space where gravity is so super strong that not even light can escape! Glowing hot gas swirls around its edge like a cosmic whirlpool.",
    facts: { "Location": "Center of Milky Way", "Mass": "4 million Suns!", "Escape Speed": "Faster than light", "Glow Ring": "Accretion Disk" },
    didYouKnow: ["Black holes don't actually suck up everything like a vacuum—you only fall in if you get super close!", "Time actually slows down near a black hole!"],
    quiz: { q: "Why is a black hole completely black in the middle?", opts: ["It is painted black", "Not even light can escape its gravity!", "It has no stars nearby"], ans: 1 }
  },
  {
    id: "milky_way", name: "Milky Way Galaxy", category: "Spiral Galaxy", emoji: "🌌",
    radius: 36, fixedPos: [0, 260, -1250], rotationSpeed: 0.001, tilt: 0.3, textureType: "galaxy", isGalaxy: true, quickJump: true,
    description: "The Milky Way is our giant home galaxy—a spinning cosmic pinwheel made of over 100 billion stars, glowing nebulae, and countless planets!",
    facts: { "Width": "105,700 light-years", "Stars": "100 to 400 billion", "Shape": "Barred Spiral Galaxy", "Age": "13.6 billion years" },
    didYouKnow: ["Our Solar System takes about 230 million years to complete just ONE lap around the Milky Way!"],
    quiz: { q: "About how many stars are in the Milky Way Galaxy?", opts: ["1,000 stars", "1 million stars", "Over 100 billion stars!"], ans: 2 }
  },
  // --- Constellations ---
  {
    id: "const_big_dipper", name: "Big Dipper (Ursa Major)", category: "Constellation", emoji: "🐻",
    radius: 60, isConstellation: true, quickJump: true, fixedPos: [0, 520, -900],
    stars: [[-95,20,0],[-55,25,0],[-20,12,0],[15,-5,0],[25,-45,0],[80,-40,0],[85,5,0]],
    edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],
    description: "The Big Dipper is one of the easiest star patterns to spot in the northern sky! It looks like a giant soup ladle and is part of Ursa Major, the Great Bear.",
    facts: { "Bright Stars": "7 main stars", "Best Seen": "Northern Hemisphere", "Nickname": "Great Bear", "Famous Trick": "Points to North Star!" },
    didYouKnow: ["Follow the two stars at the front of the Big Dipper's bowl to point straight to Polaris, the North Star!"],
    quiz: { q: "Which famous star does the Big Dipper help you find?", opts: ["The North Star (Polaris)", "The Sun", "Mars"], ans: 0 }
  },
  {
    id: "const_orion", name: "Orion (The Hunter)", category: "Constellation", emoji: "🏹",
    radius: 65, isConstellation: true, quickJump: true, fixedPos: [880, 260, 420],
    stars: [[-45,85,0],[45,75,0],[-22,5,0],[0,0,0],[22,-5,0],[-50,-80,0],[50,-85,0]],
    edges: [[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]],
    description: "Orion is a famous giant hunter in the winter night sky! Spot him right away by the three bright stars lined up in a row that form Orion's Belt.",
    facts: { "Brightest Stars": "Rigel & Betelgeuse", "Famous Feature": "3-Star Belt", "Best Seen": "Winter nights", "Hidden Gem": "Orion Nebula" },
    didYouKnow: ["Betelgeuse is a red supergiant star so huge it would swallow Mars if it replaced our Sun!"],
    quiz: { q: "How many bright stars make up Orion's famous Belt?", opts: ["Two", "Three", "Seven"], ans: 1 }
  },
  {
    id: "const_cassiopeia", name: "Cassiopeia (The Queen)", category: "Constellation", emoji: "👑",
    radius: 55, isConstellation: true, quickJump: false, fixedPos: [-850, 440, 250],
    stars: [[-80,35,0],[-40,-25,0],[0,15,0],[45,-30,0],[85,30,0]],
    edges: [[0,1],[1,2],[2,3],[3,4]],
    description: "Cassiopeia looks like a giant sparkling letter 'W' (or 'M') in the sky! In ancient stories, she was a proud queen sitting on her starry throne.",
    facts: { "Bright Stars": "5 main stars", "Shape": "Giant 'W' or 'M'", "Best Seen": "All year (North)", "Location": "Inside Milky Way" },
    didYouKnow: ["Cassiopeia sits right on the opposite side of the North Star from the Big Dipper!"],
    quiz: { q: "What letter of the alphabet does Cassiopeia look like?", opts: ["Letter O", "Letter W (or M)", "Letter Z"], ans: 1 }
  }
];
