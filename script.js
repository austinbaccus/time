const eras = [
  {
    name: "Cambrian",
    start: 541, end: 485,
    color: "#9bb5d4",
    description: "The Cambrian Explosion: most major animal phyla appear in a geologically short window."
  },
  {
    name: "Ordovician",
    start: 487, end: 431,
    color: "#8db9b2",
    description: "Marine life flourishes. First coral reefs appear. Massive extinction at the end."
  },
  {
    name: "Silurian",
    start: 431, end: 419,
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
    start: 201, end: 143,
    color: "#b5c99a",
    description: "The age of giant sauropod dinosaurs. First birds evolve."
  },
  {
    name: "Cretaceous",
    start: 143, end: 66,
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

const species = [
  {
    name: "Trilobites",
    start: 541, end: 252,
    color: "#8bb5c9",
    description: "Extinct marine arthropods dominant in the Paleozoic."
  },
  {
    name: "Anomalocaris",
    start: 520, end: 480,
    color: "#7eb8a8",
    description: "Cambrian apex predator up to 1m long."
  },
  {
    name: "Haikouichthys",
    start: 518, end: 505,
    color: "#b8a5d4",
    description: "One of the earliest known fish, from the Cambrian."
  },
  {
    name: "Jellyfish",
    start: 500, end: 0,
    color: "#c9b8a5",
    description: "Soft-bodied gelatinous zooplankton still thriving today."
  },
  {
    name: "Eurypterids",
    start: 470, end: 252,
    color: "#a5c9b8",
    description: "Sea scorpions, some reaching 2.5m in length."
  },
  {
    name: "Sharks",
    start: 400, end: 0,
    color: "#7eb8c9",
    description: "Cartilaginous fish surviving since the Devonian period."
  },
  {
    name: "Dunkleosteus",
    start: 393, end: 359,
    color: "#8a7eb5",
    description: "Armored placoderm predator with bone-shearing jaws."
  },
  {
    name: "Arthropleura",
    start: 348, end: 299,
    color: "#d4a08a",
    description: "Giant millipede reaching 2m in length."
  },
  {
    name: "Dimetrodon",
    start: 295, end: 272,
    color: "#c9a5b8",
    description: "Sail-backed synapsid from the Permian."
  },
  {
    name: "Gorgonopsians",
    start: 265, end: 252,
    color: "#b8c9a5",
    description: "Apex therapsid predators of the Late Permian."
  },
  {
    name: "Lystrosaurus",
    start: 252, end: 201,
    color: "#d4a06a",
    description: "One of the few genera that survived the Permian-Triassic extinction."
  },
  {
    name: "Stegosaurus",
    start: 155, end: 150,
    color: "#b07eb8",
    description: "Plate-backed dinosaur of the Late Jurassic."
  },
  {
    name: "Diplodocus",
    start: 154, end: 145,
    color: "#b5a5c9",
    description: "Long-necked sauropod up to 27m in length."
  },
  {
    name: "Apatosaurus",
    start: 152, end: 145,
    color: "#a5c9c9",
    description: "Massive long-necked dinosaur, one of the largest land animals."
  },
  {
    name: "Spinosaurus",
    start: 125, end: 93,
    color: "#a5d4b8",
    description: "Semi-aquatic dinosaur with a distinctive sail, Late Cretaceous."
  },
  {
    name: "Carnotaurus",
    start: 72, end: 69,
    color: "#c9b5a5",
    description: "Horned carnivorous dinosaur of the Late Cretaceous."
  },
  {
    name: "Ankylosaurus",
    start: 70, end: 66,
    color: "#d4c9a5",
    description: "Heavily armored tank-like dinosaur, Late Cretaceous."
  },
  {
    name: "T-Rex",
    start: 68, end: 66,
    color: "#c97e7e",
    description: "One of the largest land predators ever, Late Cretaceous."
  },
  {
    name: "Triceratops",
    start: 68, end: 66,
    color: "#7eb87e",
    description: "Three-horned ceratopsian dinosaur of the Late Cretaceous."
  },
  {
    name: "Paraceratherium",
    start: 40, end: 30,
    color: "#b8c9d4",
    description: "Largest known land mammal, a massive hornless relative of rhinos."
  },
  {
    name: "Whales",
    start: 50, end: 0,
    color: "#7eb8c9",
    description: "Fully aquatic mammals that returned to the sea."
  },
  {
    name: "Megalodon",
    start: 23, end: 3.6,
    color: "#8ab5c9",
    description: "Giant prehistoric shark, the largest ever to evolve."
  },
  {
    name: "Hominins",
    start: 7, end: 0,
    color: "#b5c9a5",
    description: "Human lineage after splitting from chimpanzees."
  },
  {
    name: "Smilodon",
    start: 2.5, end: 0.01,
    color: "#c9c9a5",
    description: "Saber-toothed cat of the Pleistocene."
  },
  {
    name: "Woolly Mammoths",
    start: 0.5, end: 0.004,
    color: "#a5b5c9",
    description: "Hairy elephants of the Ice Age."
  },
  {
    name: "Humans",
    start: 0.3, end: 0,
    color: "#c9a5c9",
    description: "Homo sapiens, modern humans."
  },
  {
    name: "Poodles",
    start: 0.015, end: 0,
    color: "#a5b8d4",
    description: "Domesticated dog breed, Holocene."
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

function buildSpecies() {
  const container = document.getElementById('species');

  species.forEach((sp, idx) => {
    const row = document.createElement('div');
    row.className = 'species-row';

    const bar = document.createElement('div');
    bar.className = 'species-bar';

    const startPercent = yearToX(sp.start);
    const endPercent = yearToX(sp.end);
    bar.style.left = startPercent + '%';
    bar.style.width = (endPercent - startPercent) + '%';
    bar.style.background = sp.color;
    bar.style.opacity = '1';
    bar._visible = true;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'species-bar-label';
    nameSpan.textContent = sp.name;
    bar.appendChild(nameSpan);

    bar.title = `${sp.name}: ${formatYear(sp.start)} - ${formatYear(sp.end)}`;

    bar.addEventListener('click', () => {
      bar._visible = !bar._visible;
      bar.style.opacity = bar._visible ? '1' : '0.3';
    });

    container.appendChild(row);
    row.appendChild(bar);
  });
}

buildTimeline();
buildSpecies();
