const eras = [
  {
    name: "Cambrian",
    start: 541, end: 485,
    color: "#9bb5d4",
    description: "The Cambrian Explosion: most major animal phyla appear in a geologically short window."
  },
  {
    name: "Ordovician",
    start: 485, end: 444,
    color: "#8db9b2",
    description: "Marine life flourishes. First coral reefs appear. Massive extinction at the end."
  },
  {
    name: "Silurian",
    start: 444, end: 419,
    color: "#a89cc8",
    description: "Life colonizes land. First vascular plants and arthropods on continents."
  },
  {
    name: "Devonian",
    start: 419, end: 359,
    color: "#b8a5c9",
    description: "The Age of Fishes. First forests and trees transform Earth's landscape."
  },
  {
    name: "Carboniferous",
    start: 359, end: 299,
    color: "#a3c49a",
    description: "Vast swamp forests bury carbon, creating the coal we burn today. Giant insects rule."
  },
  {
    name: "Permian",
    start: 299, end: 252,
    color: "#d4a898",
    description: "Continents merge into Pangea. Ends with the worst extinction in Earth's history."
  },
  {
    name: "Triassic",
    start: 252, end: 201,
    color: "#e0c896",
    description: "Life slowly recovers. First dinosaurs and first mammals appear."
  },
  {
    name: "Jurassic",
    start: 201, end: 145,
    color: "#b5c99a",
    description: "The age of giant sauropod dinosaurs. First birds evolve."
  },
  {
    name: "Cretaceous",
    start: 145, end: 66,
    color: "#e0b09a",
    description: "Flowering plants evolve. T-Rex and Triceratops rule. Ends with asteroid impact."
  },
  {
    name: "Paleogene",
    start: 66, end: 23,
    color: "#c4a882",
    description: "Mammals rapidly diversify. Whales return to the sea. Primates evolve."
  },
  {
    name: "Neogene",
    start: 23, end: 2.6,
    color: "#c8968e",
    description: "Modern ecosystems take shape. Hominins split from chimpanzees."
  },
  {
    name: "Quaternary",
    start: 2.6, end: 0,
    color: "#9aa4c4",
    description: "Ice ages cycle. Humans evolve, spread, and transform the planet."
  }
];

const totalSpan = 541;

function yearToX(year) {
  return ((541 - year) / totalSpan) * 100;
}

function formatYear(year) {
  if (year >= 1) return year + ' Ma';
  return (year * 1000).toFixed(0) + ' ya';
}

function buildTimeline() {
  const timeline = document.getElementById('timeline');

  const barWrapper = document.createElement('div');
  barWrapper.className = 'era-bar';
  barWrapper.style.width = '100%';
  barWrapper.style.height = 'clamp(36px, 4vw, 48px)';

  eras.forEach(era => {
    const seg = document.createElement('div');
    seg.className = 'era-segment';
    const wPct = (era.start - era.end) / totalSpan * 100;
    seg.style.width = wPct + '%';
    seg.style.background = era.color;
    seg.textContent = era.name;
    barWrapper.appendChild(seg);
  });

  timeline.appendChild(barWrapper);

  const axis = document.createElement('div');
  axis.className = 'time-axis';
  axis.style.width = '100%';

  const boundaries = [541];
  for (const era of eras) {
    boundaries.push(era.end);
  }
  boundaries.forEach(year => {
    const tick = document.createElement('div');
    tick.className = 'time-tick';
    const x = yearToX(year);
    tick.style.left = x + '%';
    tick.textContent = formatYear(year);
    axis.appendChild(tick);
  });

  timeline.appendChild(axis);
}

buildTimeline();
