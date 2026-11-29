"use strict";

const QUESTIONS = [
  {
    category: "Adventure",
    text: "Where would you most like to explore?",
    answers: [
      { icon: "🌲", text: "A hidden forest", tags: { type:"Grass", habitat:"forest", mood:"gentle", body:"quadruped", theme:"lantern" } },
      { icon: "🌊", text: "A bright coral reef", tags: { type:"Water", habitat:"ocean", mood:"curious", body:"streamlined", theme:"shell" } },
      { icon: "⛰️", text: "A windy mountain", tags: { type:"Fighting", habitat:"mountain", mood:"brave", body:"sturdy", theme:"crystal" } },
      { icon: "🌋", text: "An active volcano", tags: { type:"Fire", habitat:"volcano", mood:"bold", body:"biped", theme:"forge" } }
    ]
  },
  {
    category: "Personality",
    text: "Your team needs help. What do you do first?",
    answers: [
      { icon:"🛡️", text:"Protect everyone", tags:{ mood:"protective", battle:"defense", feature:"shield" } },
      { icon:"🧠", text:"Make a clever plan", tags:{ type:"Psychic", mood:"thoughtful", battle:"control", feature:"runes" } },
      { icon:"⚡", text:"Act quickly", tags:{ type:"Lightning", mood:"energetic", battle:"speed", feature:"coil" } },
      { icon:"🤝", text:"Encourage the group", tags:{ type:"Fairy", mood:"friendly", battle:"support", feature:"ribbon" } }
    ]
  },
  {
    category: "Companion",
    text: "How would you like to move?",
    answers: [
      { icon:"🐾", text:"Quick steps and sharp turns", tags:{ body:"quadruped", movement:"dash", silhouette:"ears" } },
      { icon:"🪽", text:"Gliding above everything", tags:{ body:"winged", movement:"glide", silhouette:"wings" } },
      { icon:"🌀", text:"Rolling and bouncing", tags:{ body:"round", movement:"roll", silhouette:"orb" } },
      { icon:"〰️", text:"Slipping through small spaces", tags:{ body:"serpentine", movement:"slither", silhouette:"tail" } }
    ]
  },
  {
    category: "Mystery",
    text: "You discover a strange object. Which one do you keep?",
    answers: [
      { icon:"🧭", text:"A compass that spins on its own", tags:{ theme:"compass", type:"Psychic", feature:"needle" } },
      { icon:"🔔", text:"A tiny silver bell", tags:{ theme:"bell", type:"Metal", feature:"chime" } },
      { icon:"🖌️", text:"A paintbrush glowing with color", tags:{ theme:"paint", type:"Fairy", feature:"brush" } },
      { icon:"🔧", text:"A tool that repairs anything", tags:{ theme:"tool", type:"Metal", feature:"gear" } }
    ]
  },
  {
    category: "Energy",
    text: "Which sound gives you the most energy?",
    answers: [
      { icon:"🌧️", text:"Rain on a window", tags:{ type:"Water", texture:"mist", feature:"droplets" } },
      { icon:"🔥", text:"A crackling campfire", tags:{ type:"Fire", texture:"ember", feature:"flame" } },
      { icon:"⚙️", text:"A machine starting", tags:{ type:"Metal", texture:"metal", feature:"piston" } },
      { icon:"🍃", text:"Wind through leaves", tags:{ type:"Grass", texture:"leaf", feature:"sail" } }
    ]
  },
  {
    category: "Challenge",
    text: "Which challenge sounds the most fun?",
    answers: [
      { icon:"🧩", text:"Solving a difficult puzzle", tags:{ mood:"clever", battle:"control", stat:"skill" } },
      { icon:"🏁", text:"Winning a close race", tags:{ mood:"competitive", battle:"speed", stat:"speed" } },
      { icon:"🏗️", text:"Building something useful", tags:{ mood:"helpful", battle:"defense", stat:"guard" } },
      { icon:"🗺️", text:"Finding a secret place", tags:{ mood:"curious", battle:"trick", stat:"luck" } }
    ]
  },
  {
    category: "Style",
    text: "What would you make a magic badge from?",
    answers: [
      { icon:"💎", text:"Clear crystal", tags:{ texture:"crystal", type:"Fighting", feature:"prism" } },
      { icon:"🌿", text:"Living vines", tags:{ texture:"vine", type:"Grass", feature:"sprout" } },
      { icon:"☁️", text:"Soft cloud", tags:{ texture:"cloud", type:"Grass", feature:"puff" } },
      { icon:"🧲", text:"Magnetic metal", tags:{ texture:"metal", type:"Lightning", feature:"magnet" } }
    ]
  },
  {
    category: "Teamwork",
    text: "How would you help on an adventure?",
    answers: [
      { icon:"🔦", text:"Guide", tags:{ mood:"reliable", theme:"lantern", battle:"support" } },
      { icon:"🔭", text:"Lookout", tags:{ mood:"watchful", theme:"telescope", battle:"control" } },
      { icon:"🧰", text:"Fixer", tags:{ mood:"helpful", theme:"tool", battle:"defense" } },
      { icon:"🎺", text:"Cheerleader", tags:{ mood:"friendly", theme:"music", battle:"support" } }
    ]
  },
  {
    category: "Weather",
    text: "Which weather would make a great training day?",
    answers: [
      { icon:"☀️", text:"Bright sunshine", tags:{ type:"Fire", palette:"sun", feature:"halo" } },
      { icon:"⛈️", text:"A thunderstorm", tags:{ type:"Lightning", palette:"storm", feature:"bolt" } },
      { icon:"❄️", text:"Fresh snow", tags:{ type:"Water", palette:"frost", feature:"icicle" } },
      { icon:"🌙", text:"A clear moonlit night", tags:{ type:"Darkness", palette:"night", feature:"crescent" } }
    ]
  },
  {
    category: "Instinct",
    text: "A path splits in four directions. Which sign do you follow?",
    answers: [
      { icon:"⭐", text:"A trail of stars", tags:{ theme:"stars", type:"Psychic", feature:"orbit" } },
      { icon:"👣", text:"Tiny footprints", tags:{ body:"quadruped", mood:"curious", feature:"paws" } },
      { icon:"🌸", text:"Floating petals", tags:{ type:"Grass", theme:"flower", feature:"petals" } },
      { icon:"🔩", text:"A line of metal bolts", tags:{ type:"Metal", theme:"machine", feature:"bolts" } }
    ]
  },
  {
    category: "Battle",
    text: "How should a partner Pokémon win a battle?",
    answers: [
      { icon:"💥", text:"One powerful move", tags:{ battle:"power", stat:"power", mood:"bold" } },
      { icon:"💨", text:"Speed and surprise", tags:{ battle:"speed", stat:"speed", mood:"playful" } },
      { icon:"🧱", text:"Stay strong and outlast the opponent", tags:{ battle:"defense", stat:"guard", mood:"patient" } },
      { icon:"✨", text:"Use clever effects", tags:{ battle:"control", stat:"skill", mood:"clever" } }
    ]
  },
  {
    category: "Bond",
    text: "What makes a great partner?",
    answers: [
      { icon:"❤️", text:"Staying true to friends", tags:{ mood:"loyal", feature:"heart" } },
      { icon:"😄", text:"A sense of humor", tags:{ mood:"playful", feature:"grin" } },
      { icon:"🌟", text:"Confidence", tags:{ mood:"proud", feature:"crest" } },
      { icon:"🕊️", text:"Staying calm", tags:{ mood:"calm", feature:"feather" } }
    ]
  }
];

QUESTIONS.push(...[{"category": "Adventure", "text": "If you discovered a secret doorway, where would you hope it leads?", "answers": [{"text": "A forest filled with enormous trees", "tags": {"environment": "woodland"}}, {"text": "A mysterious underwater kingdom", "tags": {"environment": "aquatic"}}, {"text": "A futuristic city full of inventions", "tags": {"environment": "urban"}}, {"text": "A world high above the clouds", "tags": {"environment": "atmospheric"}}]}, {"category": "Atmosphere", "text": "When would you most enjoy going on an adventure?", "answers": [{"text": "Early in the morning", "tags": {"atmosphere": "dawn"}}, {"text": "On a bright sunny afternoon", "tags": {"atmosphere": "day"}}, {"text": "During a wild thunderstorm", "tags": {"atmosphere": "storm"}}, {"text": "At night under the stars", "tags": {"atmosphere": "night"}}]}, {"category": "Discovery", "text": "Which extraordinary discovery would excite you most?", "answers": [{"text": "A machine that comes to life", "tags": {"origin": "machine"}}, {"text": "A plant with magical powers", "tags": {"origin": "plant"}}, {"text": "A creature nobody has ever seen", "tags": {"origin": "animal"}}, {"text": "A mysterious object with hidden energy", "tags": {"origin": "object"}}]}, {"category": "Partner", "text": "What would you want your adventure partner to be especially good at?", "answers": [{"text": "Protecting others from danger", "tags": {"mood": "protective"}}, {"text": "Exploring new places", "tags": {"mood": "curious"}}, {"text": "Solving problems in clever ways", "tags": {"mood": "clever"}}, {"text": "Surprising everyone with unexpected powers", "tags": {"mood": "playful"}}]}]);
const TYPE_DATA = {
Fire:{color:'#e64a35',icon:'🔥',weak:'Water',resist:'Grass'}, Water:{color:'#2f80ed',icon:'💧',weak:'Lightning',resist:'Fire'}, Grass:{color:'#43a047',icon:'🍃',weak:'Fire',resist:'Water'}, Lightning:{color:'#f2c94c',icon:'⚡',weak:'Fighting',resist:'Metal'}, Psychic:{color:'#a855d8',icon:'✦',weak:'Darkness',resist:'Fighting'}, Fighting:{color:'#a87842',icon:'◆',weak:'Psychic',resist:'Lightning'}, Metal:{color:'#708090',icon:'⚙',weak:'Fire',resist:'Psychic'}, Fairy:{color:'#ec73b7',icon:'★',weak:'Metal',resist:'Darkness'}, Darkness:{color:'#4d4562',icon:'☾',weak:'Fairy',resist:'Psychic'} };
const NAME_PARTS={Fire:['Flare','Ember','Cinder','Pyro','Scorch','Sol','Ash'],Water:['Aqua','Rill','Mar','Tide','Frost','Rime','Neri'],Grass:['Moss','Vine','Sprig','Fern','Bloom','Bram','Thorn'],Lightning:['Volt','Spark','Zapp','Amp','Jolt','Tesla','Arc'],Psychic:['Aura','Psi','Mira','Nova','Rune','Vesper','Luma'],Fighting:['Flint','Crag','Quartz','Stone','Geo','Terra','Boulder'],Metal:['Gear','Chrome','Rivet','Forge','Tin','Alloy','Ferr'],Fairy:['Glim','Pix','Lumi','Fae','Charm','Opal','Wisp'],Darkness:['Nox','Shade','Dusk','Umbra','Night','Nyx','Ebon']};
const BODY_ENDINGS = {
  quadruped:["pup","lynx","trot","cub","vix"], winged:["wing","owl","finch","kite","plume"],
  round:["orb","umble","pod","puff","roll"], serpentine:["coil","wyrm","slink","eel","vine"],
  streamlined:["fin","ray","swift","dart","seal"], sturdy:["tusk","back","horn","ram","clod"],
  biped:["kin","mon","rook","ling","stride"]
};

const BODY_ARCHETYPES = {
  sleekQuadruped:{label:"sleek four-legged runner", endings:["vex","dash","lyn","trot","swift"], avoid:"round mouse-like body, oversized circular head, generic pet proportions"},
  heavyQuadruped:{label:"massive low-slung four-legged creature", endings:["back","tusk","ram","bulk","stone"], avoid:"tiny legs, mouse-like ears, delicate pet proportions"},
  avian:{label:"birdlike creature with a strong wing silhouette", endings:["wing","beak","plume","kite","hawk"], avoid:"four-legged mammal body, mouse-like face"},
  serpentine:{label:"long limbless serpentine creature", endings:["coil","eel","slink","wyrm","ribbon"], avoid:"legs, round mammal body, cat or mouse silhouette"},
  smallBiped:{label:"compact two-legged creature with active arms", endings:["kin","imp","hop","rook","ling"], avoid:"four-legged pet body, mouse-like silhouette"},
  tallBiped:{label:"tall upright two-legged creature", endings:["stride","spire","rook","guard","stilt"], avoid:"round pet body, short mouse-like legs"},
  floating:{label:"legless floating creature", endings:["orb","wisp","halo","drift","float"], avoid:"legs, paws, mouse-like body"},
  aquaticRay:{label:"wide flattened aquatic glider", endings:["ray","fin","glide","skate","tide"], avoid:"mammal legs, cat or mouse face"},
  insectoid:{label:"six-legged segmented insect-like creature", endings:["mite","scarab","wing","tick","hex"], avoid:"four-legged mammal anatomy, mouse-like ears"},
  crustacean:{label:"broad shelled creature with claws and many legs", endings:["claw","crab","shell","snap","pinch"], avoid:"mammal body, paws, mouse-like head"},
  amorphous:{label:"soft asymmetrical blob-like creature with tendrils", endings:["morph","ooze","glob","melt","blob"], avoid:"standard animal anatomy, four matching legs"},
  armoredReptile:{label:"long armored reptilian creature", endings:["scale","back","gator","drake","skink"], avoid:"furry mammal proportions, mouse-like ears"},
  plantForm:{label:"plant-bodied creature built from stems, roots, and leaves", endings:["sprout","root","bloom","fern","bud"], avoid:"ordinary mammal body, mouse-like ears"},
  mechanical:{label:"constructed mechanical creature with visible joints", endings:["gear","bot","rivet","link","drive"], avoid:"soft mammal anatomy, mouse-like silhouette"},
  rockCluster:{label:"living cluster of uneven stones or crystals", endings:["crag","shard","clast","quartz","rock"], avoid:"smooth round pet body, mouse-like ears"},
  longLegged:{label:"small-bodied creature on unusually long narrow legs", endings:["stilt","step","stride","reed","skip"], avoid:"short stubby pet legs, mouse-like proportions"}
};

const BODY_POOLS = {
  quadruped:["sleekQuadruped","heavyQuadruped","longLegged","armoredReptile"],
  winged:["avian","floating","aquaticRay","insectoid"],
  round:["floating","amorphous","rockCluster","crustacean"],
  serpentine:["serpentine","armoredReptile","aquaticRay","amorphous"],
  streamlined:["aquaticRay","serpentine","sleekQuadruped","longLegged"],
  sturdy:["heavyQuadruped","rockCluster","armoredReptile","crustacean"],
  biped:["smallBiped","tallBiped","mechanical","plantForm"]
};

const THEMES = {
  lantern:{noun:"Beacon", feature:"a glowing lantern tail", verb:"guides lost Trainers"},
  shell:{noun:"Shell", feature:"a polished spiral shell", verb:"stores echoes of the sea"},
  crystal:{noun:"Prism", feature:"crystal plates that catch the light", verb:"bends light into protective patterns"},
  forge:{noun:"Forge", feature:"a furnace-like crest", verb:"heats stones until they hum"},
  compass:{noun:"Compass", feature:"a floating compass needle", verb:"always points toward someone who needs help"},
  bell:{noun:"Chime", feature:"small bell-shaped horns", verb:"rings softly before danger appears"},
  paint:{noun:"Color", feature:"a brush-shaped tail", verb:"paints glowing paths in the air"},
  tool:{noun:"Gear", feature:"tool-shaped claws", verb:"repairs broken objects while others sleep"},
  telescope:{noun:"Scope", feature:"a telescope-like eye marking", verb:"spots distant movement before anyone else"},
  music:{noun:"Melody", feature:"ridges that play musical notes", verb:"changes its tune to match its Trainer's mood"},
  stars:{noun:"Orbit", feature:"tiny stars that circle its body", verb:"collects starlight for nighttime battles"},
  flower:{noun:"Bloom", feature:"a flower crown that opens with confidence", verb:"spreads calming pollen around nervous Pokémon"},
  machine:{noun:"Bolt", feature:"clicking bolt joints", verb:"builds up power with every step"}
};

const UI = {
  welcome: document.getElementById("welcomeScreen"), quiz: document.getElementById("quizScreen"),
  loading: document.getElementById("loadingScreen"), result: document.getElementById("resultScreen"),
  trainerName: document.getElementById("trainerName"), welcomeError: document.getElementById("welcomeError"),
  questionCount: document.getElementById("questionCount"), progressBar: document.getElementById("progressBar"),
  questionCategory: document.getElementById("questionCategory"), questionText: document.getElementById("questionText"),
  answerGrid: document.getElementById("answerGrid")
};

let state = { index:0, trainer:"", answers:[], scores:{} };

function showScreen(screen) {
  [UI.welcome, UI.quiz, UI.loading, UI.result].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
}

function resetScores() {
  state = { index:0, trainer: state.trainer || "", answers:[], scores:{} };
}

function addScore(key, value) {
  if (!value) return;
  if (!state.scores[key]) state.scores[key] = {};
  state.scores[key][value] = (state.scores[key][value] || 0) + 1;
}

function chooseTop(key, fallback) {
  const entries = Object.entries(state.scores[key] || {});
  if (!entries.length) return fallback;
  const max = Math.max(...entries.map(([,v]) => v));
  const top = entries.filter(([,v]) => v === max).map(([k]) => k);
  return top[Math.floor(Math.random()*top.length)];
}

function renderQuestion() {
  const q = QUESTIONS[state.index];
  UI.questionCount.textContent = `Question ${state.index + 1} of ${QUESTIONS.length}`;
  UI.progressBar.style.width = `${(state.index / QUESTIONS.length) * 100}%`;
  UI.questionCategory.textContent = q.category.toUpperCase();
  UI.questionText.textContent = q.text;
  UI.answerGrid.innerHTML = "";
  q.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerHTML = `<span>${answer.text}</span>`;
    btn.addEventListener("click", () => selectAnswer(answer));
    UI.answerGrid.appendChild(btn);
  });
}

function selectAnswer(answer) {
  state.answers.push(answer);
  Object.entries(answer.tags).forEach(([key,value]) => addScore(key,value));
  state.index += 1;
  if (state.index < QUESTIONS.length) renderQuestion();
  else finishQuiz();
}

function startQuiz() {
  const name = UI.trainerName.value.trim();
  if (!name) { UI.welcomeError.textContent = "Please enter a Trainer name."; UI.trainerName.focus(); return; }
  UI.welcomeError.textContent = "";
  state.trainer = name;
  resetScores();
  showScreen(UI.quiz);
  renderQuestion();
}

function finishQuiz() {
  showScreen(UI.loading);
  const messages = ["Reading your Trainer choices...", "Combining unusual traits...", "Searching for the perfect partner...", "Preparing your card..."];
  let i = 0;
  const el = document.getElementById("loadingMessage");
  const timer = setInterval(() => { i = (i+1)%messages.length; el.textContent = messages[i]; }, 550);
  setTimeout(() => { clearInterval(timer); const pokemon = generatePokemon(); renderResult(pokemon); showScreen(UI.result); }, 2100);
}

function randomFrom(arr) { return arr[Math.floor(Math.random()*arr.length)]; }
function hashString(str) { let h = 2166136261; for (let i=0;i<str.length;i++) { h ^= str.charCodeAt(i); h = Math.imul(h,16777619); } return h >>> 0; }

function seededPick(arr, seed, shift = 0) {
  return arr[((seed >>> shift) % arr.length + arr.length) % arr.length];
}

function chooseArchitecture(bodyInfluence, themeKey, type, seed) {
  let pool = [...(BODY_POOLS[bodyInfluence] || BODY_POOLS.quadruped)];
  const themeBoosts = {
    tool:["mechanical","smallBiped"], machine:["mechanical","insectoid"], crystal:["rockCluster","armoredReptile"],
    shell:["crustacean","aquaticRay"], flower:["plantForm","longLegged"], stars:["floating","serpentine"],
    music:["avian","tallBiped"], compass:["floating","longLegged"], lantern:["serpentine","plantForm"],
    forge:["heavyQuadruped","mechanical"], bell:["avian","smallBiped"], telescope:["tallBiped","insectoid"],
    paint:["amorphous","smallBiped"]
  };
  const typeBoosts = {
    Water:["aquaticRay","serpentine","crustacean"], Grass:["avian","floating"], Fighting:["rockCluster","heavyQuadruped"],
    Metal:["mechanical","insectoid"], Grass:["plantForm","longLegged"], Psychic:["floating","amorphous"], Water:["rockCluster","avian"]
  };
  pool.push(...(themeBoosts[themeKey] || []), ...(typeBoosts[type] || []));
  // A deliberate surprise slot prevents the same quiz body vote from always producing the same silhouette.
  if ((seed % 5) === 0) pool.push(...Object.keys(BODY_ARCHETYPES));
  return seededPick(pool, seed, 5);
}

function makeAppearance(p) {
  const arch = BODY_ARCHETYPES[p.architecture];
  const surfaceMap = {
    crystal:"translucent crystal and rough mineral plates", vine:"living vines, leaves, and fibrous bark",
    cloud:"soft cloud-like vapor with denser colored edges", metal:"brushed metal with visible seams and joints",
    mist:"smooth semi-translucent skin beaded with mist", ember:"charred stone-like skin with glowing ember cracks",
    leaf:"layered leaf-like surfaces", soft:"matte creature skin with contrasting markings"
  };
  const movementMap = {
    sleekQuadruped:"fast bounding runs with sudden direction changes", heavyQuadruped:"slow, heavy stomps that make the ground tremble",
    avian:"short powerful flights and dramatic glides", serpentine:"smooth coiling and side-to-side slithering",
    smallBiped:"quick hops and nimble hand movements", tallBiped:"long deliberate strides",
    floating:"silent hovering with gentle rotations", aquaticRay:"broad fin-like undulations as though swimming through air or water",
    insectoid:"rapid six-legged skittering and brief jumps", crustacean:"sideways scuttling with sudden claw snaps",
    amorphous:"oozing, stretching, and reforming its body", armoredReptile:"low crawling movement with a sweeping tail",
    plantForm:"root-like steps with leaf or vine motions", mechanical:"precise clicking steps driven by visible joints",
    rockCluster:"uneven rolling and heavy stone-on-stone steps", longLegged:"springy high steps and long balancing strides"
  };
  const scaleMap = {heavyQuadruped:"large and broad", tallBiped:"tall and narrow", serpentine:"long-bodied", aquaticRay:"wide and flat", rockCluster:"dense and heavy", floating:"small to medium and weightless-looking", longLegged:"tall despite a small body", crustacean:"wide and low", default:"medium-sized"};
  const faceMap = {
    avian:"small focused eyes and a short beak-like mouth", insectoid:"large faceted eyes with tiny mouthparts", crustacean:"eyes set on short raised stalks",
    amorphous:"an off-center simple face that moves slightly as the body shifts", rockCluster:"a face naturally formed between uneven stones",
    mechanical:"bright lens-like eyes set into a constructed head", plantForm:"a small face nestled among leaves or petals",
    serpentine:"narrow eyes on a distinct wedge-shaped head", aquaticRay:"eyes positioned high on its flattened head", tallBiped:"a narrow expressive face",
    longLegged:"a small alert face on a compact head", default:"expressive eyes with a clearly non-human creature face"
  };
  const special = THEMES[p.themeKey];
  const description = `${p.name} has a ${arch.label}. Its silhouette should be immediately recognizable and unlike a generic pet. Its body surface is made of ${surfaceMap[p.texture] || surfaceMap.soft}. The defining feature is ${special.feature}. It has ${faceMap[p.architecture] || faceMap.default}. It moves with ${movementMap[p.architecture]}. The design should communicate a ${p.mood} personality while still feeling like an original ${p.primaryType}-type Pokémon. Keep the design focused on one strong silhouette and the ${special.noun.toLowerCase()} idea rather than piling on extra features.`;
  return {
    description,
    body: arch.label,
    surface: surfaceMap[p.texture] || surfaceMap.soft,
    signature: special.feature,
    movement: movementMap[p.architecture],
    expression: `${p.mood}; readable from the pose and face`,
    scale: scaleMap[p.architecture] || scaleMap.default,
    avoid: arch.avoid
  };
}

function chooseEnergy(){
 const keys=Object.keys(TYPE_DATA), votes=state.scores.type||{};
 const weights=keys.map(k=>{const expected=QUESTIONS.reduce((n,q)=>n+q.answers.filter(a=>a.tags.type===k).length/4,0); return 0.18+Math.pow((votes[k]||0)/(expected||1),1.15);});
 let r=Math.random()*weights.reduce((a,b)=>a+b,0); for(let i=0;i<keys.length;i++){r-=weights[i];if(r<=0)return keys[i];}return keys.at(-1);
}
function generatePokemon() {
  const primaryType = chooseEnergy();
  const bodyInfluence = chooseTop("body", "quadruped");
  const themeKey = chooseTop("theme", randomFrom(Object.keys(THEMES)));
  const mood = chooseTop("mood", "curious");
  const battle = chooseTop("battle", "power");
  const texture = chooseTop("texture", primaryType === "Metal" ? "metal" : "soft");
  const feature = chooseTop("feature", "crest");
  const theme = THEMES[themeKey] || THEMES.lantern;
  const seed = hashString(state.trainer + JSON.stringify(state.answers.map(a => a.text)));
  const architecture = chooseArchitecture(bodyInfluence, themeKey, primaryType, seed);
  const prefix = NAME_PARTS[primaryType][seed % NAME_PARTS[primaryType].length];
  const endings = BODY_ARCHETYPES[architecture].endings;
  let suffix = endings[(seed >>> 3) % endings.length];
  let name = (prefix + suffix).replace(/([a-z])\1{2,}/gi, "$1$1");
  name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

  const hpBase = battle === "defense" ? 120 : battle === "speed" ? 90 : battle === "control" ? 100 : 110;
  const hp = hpBase + ((seed % 3) * 10);
  const rarity = "★★★ Rare";
  const category = `${theme.noun} Pokémon`;
  const sizes = {serpentine:"5'04\" • 48 lbs.", aquaticRay:"4'08\" • 34 lbs.", heavyQuadruped:"4'01\" • 176 lbs.", tallBiped:"5'09\" • 71 lbs.", rockCluster:"3'04\" • 214 lbs.", floating:"2'05\" • 9 lbs.", longLegged:"4'11\" • 42 lbs.", crustacean:"3'06\" • 83 lbs."};
  const size = sizes[architecture] || "3'02\" • 39 lbs.";
  const abilityName = makeAbilityName(mood, themeKey);
  const abilityText = makeAbilityText(mood, theme);
  const moves = makeMoves(primaryType, battle, themeKey, seed);
  const dex = `${name} is a ${mood} Pokémon with ${theme.feature}. It ${theme.verb}, and it forms especially strong bonds with Trainers who value ${mood === "playful" ? "laughter" : mood}.`;
  const pokemon = { name, primaryType, body:bodyInfluence, architecture, themeKey, mood, battle, texture, feature, hp, rarity, category, size, abilityName, abilityText, moves, dex, seed };
  pokemon.appearance = speciesDesign(pokemon);
  const potential=state.answers.reduce((n,a,i)=>n+(QUESTIONS[i].answers.indexOf(a)===i%4?1:0),0);
  pokemon.ex=Math.random() < (0.16+0.01*potential);
  pokemon.finish=pokemon.ex?'Prismatic silver foil with celestial rainbow reflections':'Gold holographic foil with rainbow reflections';
  if(pokemon.ex){pokemon.name+=' ex';pokemon.hp=Math.min(220,pokemon.hp+70);pokemon.rarity='Special ex';pokemon.moves[0].damage+=20;pokemon.moves[1].damage+=50;pokemon.moves[1].cost=3;}
  pokemon.abilityText=variedAbility(pokemon);
  pokemon.dex=storyText(pokemon);
  pokemon.appearance.description=pokemon.appearance.description.replace(/^.*? is a /,pokemon.name+' is a ');

  return pokemon;
}

function makeAbilityName(mood, theme) {
  const moodWords = { protective:"Guardian", clever:"Bright", thoughtful:"Mindful", energetic:"Quick", friendly:"Kind", curious:"Seeking", brave:"Bold", calm:"Quiet", loyal:"True", playful:"Merry", proud:"Noble", helpful:"Mending", patient:"Steady", reliable:"Guiding", watchful:"Farseeing", competitive:"Rising" };
  const themeWords = { lantern:"Glow", compass:"Direction", bell:"Chime", paint:"Color", tool:"Craft", crystal:"Prism", forge:"Heat", shell:"Echo", telescope:"Sight", music:"Song", stars:"Orbit", flower:"Bloom", machine:"Charge" };
  return `${moodWords[mood] || "Hidden"} ${themeWords[theme] || "Power"}`;
}

function makeAbilityText(mood, theme) {
  const effects = {
    protective:"Once during your turn, reduce the next damage done to this Pokémon by 20.",
    clever:"Once during your turn, look at the top two cards of your deck and put them back in any order.",
    energetic:"The first attack this Pokémon uses costs one less Energy.",
    friendly:"When this Pokémon enters play, heal 20 damage from one of your Pokémon.",
    curious:"After this Pokémon attacks, you may draw a card.",
    calm:"This Pokémon cannot be Confused.",
    loyal:"If this Pokémon has 40 HP or less, its attacks do 20 more damage.",
    playful:"Once during your turn, you may switch this Pokémon with one on your Bench.",
    helpful:"When you attach an Energy to this Pokémon, heal 10 damage from it.",
    brave:"This Pokémon's attacks are not affected by Resistance."
  };
  return effects[mood] || `Its unusual ${theme.noun.toLowerCase()} power gives it an advantage when protecting its Trainer.`;
}

function makeMoves(type, battle, themeKey, seed) {
  const typeMove={Fire:['Blazing Arc','Ember Burst'],Water:['Tidal Dash','Bubble Break','Glacier Slide','Frost Flick'],Grass:['Vine Sweep','Leaf Pulse','Gale Slice'],Lightning:['Voltage Rush','Static Snap'],Psychic:['Mind Ripple','Aura Bend'],Fighting:['Quartz Crash','Stone Pulse'],Metal:['Gear Grind','Chrome Strike'],Fairy:['Gleam Pop','Charm Spiral'],Darkness:['Night Pounce','Shadow Wink']};
  const themeMove = { lantern:"Beacon Flash", compass:"True North", bell:"Resonant Chime", paint:"Color Splash", tool:"Rapid Repair", crystal:"Prism Burst", forge:"Forge Stomp", shell:"Echo Shell", telescope:"Far Sight", music:"Victory Chorus", stars:"Orbit Toss", flower:"Petal Guard", machine:"Overclock" };
  const first = randomFrom(typeMove[type]);
  const second = themeMove[themeKey] || "Partner Pulse";
  const damageA = battle === "speed" ? 40 : battle === "control" ? 30 : 50;
  const damageB = battle === "power" ? 100 : battle === "defense" ? 80 : 70;
  return [
    { name:first, damage:damageA + (seed%2)*10, cost:1, text:battle === "speed" ? "You may switch this Pokémon with one on your Bench." : "A reliable attack powered by its natural type." },
    { name:second, damage:damageB, cost:2, text: battle === "control" ? "Flip a coin. If heads, the opponent's Active Pokémon is Confused." : battle === "defense" ? "During your opponent's next turn, this Pokémon takes 20 less damage." : "Its signature feature releases a concentrated burst of power." }
  ];
}

function renderResult(p) {
  const type = TYPE_DATA[p.primaryType];
  document.getElementById("pokemonName").textContent = p.name;
  document.getElementById("exReveal").hidden=!p.ex;
  document.getElementById("prizeRule").textContent=p.ex?'Pokémon ex rule: When this Pokémon is Knocked Out, your opponent takes 2 Prize cards.':'';
  document.getElementById("resultSummary").textContent = `${p.name} is your ${p.primaryType}-type partner! It is ${p.mood} and ${THEMES[p.themeKey].verb}.`;
  document.getElementById("bondText").textContent = `Your choice of “${state.answers[11].text}” helped shape your bond. Together, you can explore new places and face challenges.`;
  document.getElementById("talentText").textContent = `${p.name} ${THEMES[p.themeKey].verb}.`;
  document.getElementById("cardName").textContent = p.name;
  document.getElementById("hpValue").textContent = p.hp;
  document.getElementById("typeIcon").textContent = type.icon;
  document.getElementById("categoryText").textContent = `${p.primaryType} • ${p.category}`;
  document.getElementById("sizeText").textContent = p.size;
  document.getElementById("abilityName").textContent = p.abilityName;
  document.getElementById("abilityText").textContent = p.abilityText;
  document.getElementById("weaknessText").textContent = type.weak;
  document.getElementById("resistanceText").textContent = type.resist;
  document.getElementById("retreatText").textContent = p.battle === "speed" ? "●" : p.battle === "defense" ? "●●●" : "●●";
  document.getElementById("dexText").textContent = p.dex;
  document.getElementById("trainerText").textContent = `Trainer: ${state.trainer}`;
  document.getElementById("cardNumber").textContent = `#${String((p.seed % 899)+1).padStart(3,"0")}`;
  document.getElementById("rarityText").textContent = p.rarity;
  document.getElementById("appearanceDescription").textContent = p.appearance.description;
  document.getElementById("appearanceDetails").innerHTML = [
    ["Body shape", p.appearance.body], ["Surface", p.appearance.surface], ["Signature feature", p.appearance.signature],
    ["Face", p.appearance.face], ["Colors", p.appearance.palette], ["Habitat", p.appearance.habitat], ["Movement", p.appearance.movement], ["Expression", p.appearance.expression], ["Scale", p.appearance.scale], ["Avoid", p.appearance.avoid]
  ].map(([a,b]) => `<div><b>${a}:</b> ${b}</div>`).join("");
  const copyBtn = document.getElementById("copyDescriptionBtn");
  copyBtn.dataset.copyText = `Create a premium, holographic fantasy creature collector card for a student participating in an elementary school Pokémon Club. This is an unofficial personalized keepsake featuring an entirely original creature. Use an original card layout. Portrait 5:7 ratio, intended print size 2.5 x 3.5 inches. Use a dynamic original illustration, ${p.finish} accents and readable text. ${p.ex?"Use exclusive full-art composition with a silver prismatic holographic border, celestial star-like rainbow reflections and the signature power in action. No gold border.":"Use a rich metallic gold border with holographic rainbow reflections, keeping the gold dominant. No silver or celestial border."} ${p.appearance.description} Avoid ${p.appearance.avoid}. Make the face, silhouette and materials distinct; do not default to a cute pet. Keep it exciting and age-appropriate, not frightening. Preserve all these card details exactly, without adding attacks or changing stats:\nBASIC | ${p.name} | HP ${p.hp} | ${p.primaryType} | ${p.category} | ${p.size}\nAbility: ${p.abilityName}: ${p.abilityText}\n${p.moves.map(m=>`${m.name}: ${m.damage} damage; ${m.cost} ${p.primaryType} energy. ${m.text}`).join("\n")}\nWeakness: ${type.weak}; Resistance: ${type.resist}; Retreat: ${p.battle === "speed" ? 1 : p.battle === "defense" ? 3 : 2}\n${p.ex?"Pokémon ex rule: When this Pokémon is Knocked Out, your opponent takes 2 Prize cards.\n":""}Flavor text: ${p.dex}\nTrainer: ${state.trainer} | #${String((p.seed%899)+1).padStart(3,"0")} | ${p.ex?"Special ex collector edition":"Rare collector edition"}. No extra slogans or official logos.`;
  const card = document.getElementById("card");
  card.style.setProperty("--type", type.color);
  card.className="pokemon-card "+(p.ex?"foil-ex":"");
  const moves = document.getElementById("movesBox");
  moves.innerHTML = p.moves.map(m => `<div class="move"><div class="energy">${'<i></i>'.repeat(m.cost)}</div><div><strong>${m.name}</strong><p>${m.text}</p></div><div class="damage">${m.damage}</div></div>`).join("");
  document.getElementById("creatureArt").innerHTML = `<text x="300" y="145" text-anchor="middle" font-size="28" font-weight="bold" fill="#172033">${p.name}</text><text x="300" y="185" text-anchor="middle" font-size="19" fill="#172033">Original artwork to come</text><text x="300" y="220" text-anchor="middle" font-size="16" fill="#172033">Copy the card creation prompt</text>`;
}

function face(x, y, style = "normal") {
  const dark="#172033";
  if (style === "insect") return `<ellipse cx="${x-20}" cy="${y}" rx="15" ry="22" fill="#dff7ff" stroke="${dark}" stroke-width="6"/><ellipse cx="${x+20}" cy="${y}" rx="15" ry="22" fill="#dff7ff" stroke="${dark}" stroke-width="6"/><path d="M${x-8} ${y+30} Q${x} ${y+36} ${x+8} ${y+30}" fill="none" stroke="${dark}" stroke-width="5"/>`;
  if (style === "stalk") return `<path d="M${x-24} ${y-12} v-28 M${x+24} ${y-12} v-28" stroke="${dark}" stroke-width="8"/><circle cx="${x-24}" cy="${y-44}" r="12" fill="white" stroke="${dark}" stroke-width="6"/><circle cx="${x+24}" cy="${y-44}" r="12" fill="white" stroke="${dark}" stroke-width="6"/><circle cx="${x-24}" cy="${y-44}" r="4" fill="${dark}"/><circle cx="${x+24}" cy="${y-44}" r="4" fill="${dark}"/>`;
  return `<ellipse cx="${x-17}" cy="${y-5}" rx="8" ry="14" fill="${dark}"/><ellipse cx="${x+17}" cy="${y-5}" rx="8" ry="14" fill="${dark}"/><circle cx="${x-14}" cy="${y-10}" r="3" fill="white"/><circle cx="${x+20}" cy="${y-10}" r="3" fill="white"/><path d="M${x-15} ${y+23} Q${x} ${y+33} ${x+17} ${y+21}" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>`;
}

function themeFeature(p, x, y, color, accent) {
  const d="#172033";
  switch (p.themeKey) {
    case "crystal": return `<path d="M${x-35} ${y+15} L${x-12} ${y-55} L${x+8} ${y+15}Z" fill="#e8fbff" stroke="${d}" stroke-width="7"/><path d="M${x} ${y+18} L${x+28} ${y-72} L${x+50} ${y+16}Z" fill="${accent}" stroke="${d}" stroke-width="7"/>`;
    case "lantern": return `<path d="M${x} ${y+5} q-45 45 -25 80" fill="none" stroke="${d}" stroke-width="10"/><rect x="${x-58}" y="${y+70}" width="54" height="52" rx="10" fill="#ffe36e" stroke="${d}" stroke-width="7"/>`;
    case "tool": return `<path d="M${x-35} ${y-20} l28 28 22-22-28-28z" fill="#bec7d1" stroke="${d}" stroke-width="7"/><circle cx="${x-22}" cy="${y-29}" r="7" fill="white"/>`;
    case "machine": return `<circle cx="${x}" cy="${y}" r="32" fill="#aeb8c4" stroke="${d}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="11" fill="white" stroke="${d}" stroke-width="5"/>`;
    case "flower": return `<circle cx="${x}" cy="${y}" r="15" fill="#f4c430" stroke="${d}" stroke-width="5"/>${[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-28}" rx="12" ry="22" fill="#ff8cc8" stroke="${d}" stroke-width="4" transform="rotate(${a} ${x} ${y})"/>`).join("")}`;
    case "stars": return `<path d="M${x} ${y-35} l9 21 23 2-18 14 6 23-20-12-20 12 6-23-18-14 23-2z" fill="#fff3a3" stroke="${d}" stroke-width="6"/>`;
    case "compass": return `<circle cx="${x}" cy="${y}" r="30" fill="white" stroke="${d}" stroke-width="7"/><path d="M${x} ${y-22} l10 26-10-7-10 7z" fill="#e53935" stroke="${d}" stroke-width="4"/>`;
    case "bell": return `<path d="M${x-30} ${y+18} Q${x} ${y-42} ${x+30} ${y+18} L${x+38} ${y+36} H${x-38}Z" fill="#f4c430" stroke="${d}" stroke-width="7"/>`;
    case "forge": return `<path d="M${x-26} ${y+25} Q${x} ${y-55} ${x+26} ${y+25}" fill="#ff7438" stroke="${d}" stroke-width="8"/><path d="M${x-8} ${y+18} Q${x} ${y-20} ${x+8} ${y+18}" fill="#ffe16b"/>`;
    case "shell": return `<path d="M${x+20} ${y} c-65-60-90 55-10 70 70 12 78-82 15-85-45-2-48 55-4 55 28 0 31-34 8-39" fill="${accent}" stroke="${d}" stroke-width="7"/>`;
    case "paint": return `<path d="M${x-35} ${y+35} q-40 55-5 68 q45-22 62-66" fill="${accent}" stroke="${d}" stroke-width="8"/><path d="M${x-10} ${y+91} q-12 22 14 16" fill="#e53935" stroke="${d}" stroke-width="6"/>`;
    case "music": return `<path d="M${x-10} ${y-35} v62 q-32-10-32 18 q0 28 34 15 q14-7 14-26 v-43 l40-10 v43" fill="none" stroke="${d}" stroke-width="9"/>`;
    case "telescope": return `<path d="M${x-48} ${y-14} l68 18-10 34-68-18z" fill="#8aa3c2" stroke="${d}" stroke-width="7"/><circle cx="${x+20}" cy="${y+21}" r="18" fill="#b9f0ff" stroke="${d}" stroke-width="6"/>`;
    default: return "";
  }
}

function drawCreature(p, color) {
  const svg = document.getElementById("creatureArt");
  const d="#172033", a = p.primaryType === "Lightning" ? "#fff3a3" : p.primaryType === "Fire" ? "#ffd36b" : "#edf7ff";
  let body="", fx=150, fy=120;
  switch (p.architecture) {
    case "sleekQuadruped":
      body=`<path d="M150 230 Q185 145 330 170 Q410 180 430 225 Q370 270 235 265 Q170 262 150 230Z" fill="${color}" stroke="${d}" stroke-width="10"/><path d="M420 216 Q500 175 540 225" fill="none" stroke="${d}" stroke-width="24" stroke-linecap="round"/><path d="M420 216 Q500 175 540 225" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round"/><circle cx="405" cy="165" r="53" fill="${color}" stroke="${d}" stroke-width="10"/><path d="M205 253 l-18 72 M270 260 l-2 72 M350 254 l18 70 M400 240 l35 64" stroke="${d}" stroke-width="22" stroke-linecap="round"/>${face(412,164)}`; fx=225;fy=160; break;
    case "heavyQuadruped":
      body=`<ellipse cx="295" cy="225" rx="160" ry="95" fill="${color}" stroke="${d}" stroke-width="12"/><ellipse cx="430" cy="205" rx="72" ry="62" fill="${color}" stroke="${d}" stroke-width="11"/><path d="M185 280 v55 M255 292 v48 M340 292 v48 M415 275 v58" stroke="${d}" stroke-width="34" stroke-linecap="round"/>${face(442,202)}`; fx=300;fy=135; break;
    case "avian":
      body=`<ellipse cx="305" cy="215" rx="80" ry="100" fill="${color}" stroke="${d}" stroke-width="10" transform="rotate(-12 305 215)"/><path d="M265 210 Q95 95 120 285 Q205 240 290 245Z" fill="${a}" stroke="${d}" stroke-width="10"/><path d="M340 205 Q500 85 500 275 Q410 242 325 245Z" fill="${a}" stroke="${d}" stroke-width="10"/><circle cx="345" cy="135" r="48" fill="${color}" stroke="${d}" stroke-width="9"/><path d="M387 140 l46 18-46 19z" fill="#f4c430" stroke="${d}" stroke-width="7"/>${face(343,133)}`; fx=265;fy=105; break;
    case "serpentine":
      body=`<path d="M90 260 Q160 90 265 225 Q360 350 455 165" fill="none" stroke="${d}" stroke-width="76" stroke-linecap="round"/><path d="M90 260 Q160 90 265 225 Q360 350 455 165" fill="none" stroke="${color}" stroke-width="54" stroke-linecap="round"/><path d="M430 170 Q470 95 525 145 Q510 205 455 215Z" fill="${color}" stroke="${d}" stroke-width="10"/>${face(479,157)}`;fx=180;fy=155;break;
    case "smallBiped":
      body=`<ellipse cx="305" cy="225" rx="82" ry="90" fill="${color}" stroke="${d}" stroke-width="10"/><circle cx="305" cy="130" r="63" fill="${color}" stroke="${d}" stroke-width="10"/><path d="M250 205 q-65 10-75 65 M360 205 q65 10 75 65 M275 300 l-20 45 M335 300 l20 45" fill="none" stroke="${d}" stroke-width="24" stroke-linecap="round"/>${face(305,130)}`;fx=160;fy=150;break;
    case "tallBiped":
      body=`<path d="M265 115 Q305 85 345 115 L365 250 Q305 285 245 250Z" fill="${color}" stroke="${d}" stroke-width="10"/><circle cx="305" cy="95" r="48" fill="${color}" stroke="${d}" stroke-width="9"/><path d="M260 175 l-85 80 M350 175 l85 80 M275 258 l-35 95 M335 258 l35 95" fill="none" stroke="${d}" stroke-width="22" stroke-linecap="round"/>${face(305,95)}`;fx=190;fy=120;break;
    case "floating":
      body=`<path d="M215 200 Q235 100 320 85 Q420 110 405 215 Q385 305 290 295 Q205 285 215 200Z" fill="${color}" stroke="${d}" stroke-width="10"/><ellipse cx="310" cy="205" rx="150" ry="48" fill="none" stroke="${a}" stroke-width="13" transform="rotate(-15 310 205)"/><circle cx="465" cy="165" r="17" fill="${a}" stroke="${d}" stroke-width="5"/>${face(310,178)}`;fx=175;fy=110;break;
    case "aquaticRay":
      body=`<path d="M80 205 Q200 95 305 175 Q405 95 525 205 Q420 230 345 280 Q305 320 265 280 Q185 230 80 205Z" fill="${color}" stroke="${d}" stroke-width="11"/><path d="M305 265 Q340 315 380 345" fill="none" stroke="${d}" stroke-width="20" stroke-linecap="round"/><path d="M305 265 Q340 315 380 345" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round"/>${face(305,190)}`;fx=170;fy=160;break;
    case "insectoid":
      body=`<ellipse cx="310" cy="210" rx="80" ry="105" fill="${color}" stroke="${d}" stroke-width="10"/><circle cx="310" cy="115" r="53" fill="${color}" stroke="${d}" stroke-width="9"/><path d="M265 185 l-110-65 M260 220 l-120 10 M270 250 l-105 75 M350 185 l110-65 M355 220 l120 10 M345 250 l105 75" stroke="${d}" stroke-width="14" stroke-linecap="round"/><path d="M285 75 q-35-55-55-25 M335 75 q35-55 55-25" fill="none" stroke="${d}" stroke-width="8"/>${face(310,116,"insect")}`;fx=170;fy=145;break;
    case "crustacean":
      body=`<path d="M190 170 Q305 105 420 170 L445 255 Q305 310 165 255Z" fill="${color}" stroke="${d}" stroke-width="11"/><path d="M175 195 q-75-55-90 15 q30 55 85 18 M435 195 q75-55 90 15 q-30 55-85 18" fill="${color}" stroke="${d}" stroke-width="14"/><path d="M215 260 l-55 65 M260 275 l-30 65 M350 275 l30 65 M395 260 l55 65" stroke="${d}" stroke-width="16" stroke-linecap="round"/>${face(305,190,"stalk")}`;fx=305;fy=130;break;
    case "amorphous":
      body=`<path d="M150 260 Q105 175 205 155 Q230 65 315 120 Q400 65 438 155 Q530 175 470 260 Q415 330 345 285 Q275 340 220 285 Q175 310 150 260Z" fill="${color}" stroke="${d}" stroke-width="11"/><path d="M195 285 q-25 55-65 55 M390 285 q30 55 75 48" fill="none" stroke="${d}" stroke-width="22" stroke-linecap="round"/>${face(318,190)}`;fx=215;fy=110;break;
    case "armoredReptile":
      body=`<path d="M120 230 Q185 150 365 170 Q455 170 490 225 Q430 285 225 275 Q150 270 120 230Z" fill="${color}" stroke="${d}" stroke-width="11"/><path d="M470 225 Q535 240 565 285" fill="none" stroke="${d}" stroke-width="30" stroke-linecap="round"/><path d="M210 178 l25-55 30 52 M275 170 l28-63 30 63 M345 175 l28-52 26 60" fill="${a}" stroke="${d}" stroke-width="8"/><path d="M190 265 l-25 65 M260 276 l-5 62 M370 273 l10 65 M430 260 l30 60" stroke="${d}" stroke-width="22" stroke-linecap="round"/>${face(425,210)}`;fx=155;fy=155;break;
    case "plantForm":
      body=`<path d="M265 130 Q305 95 345 130 L360 275 Q305 315 250 275Z" fill="${color}" stroke="${d}" stroke-width="10"/><path d="M305 105 Q250 45 205 95 Q260 115 305 105 Q360 45 405 95 Q350 115 305 105" fill="#66bb6a" stroke="${d}" stroke-width="9"/><path d="M260 190 q-90-35-105 30 q65 10 105-5 M350 190 q90-35 105 30 q-65 10-105-5 M275 280 q-45 70-75 55 M335 280 q45 70 75 55" fill="#66bb6a" stroke="${d}" stroke-width="10"/>${face(305,165)}`;fx=305;fy=90;break;
    case "mechanical":
      body=`<rect x="220" y="145" width="180" height="135" rx="28" fill="${color}" stroke="${d}" stroke-width="11"/><rect x="265" y="80" width="90" height="80" rx="20" fill="#aeb8c4" stroke="${d}" stroke-width="10"/><path d="M220 185 h-65 v70 M400 185 h65 v70 M260 280 v60 M360 280 v60" fill="none" stroke="${d}" stroke-width="24" stroke-linecap="round"/>${face(310,120)}`;fx=165;fy=130;break;
    case "rockCluster":
      body=`<path d="M160 255 L195 150 L275 115 L335 150 L405 125 L470 205 L440 285 L335 315 L245 300Z" fill="${color}" stroke="${d}" stroke-width="11"/><path d="M225 290 v50 M315 305 v42 M405 285 v52" stroke="${d}" stroke-width="28" stroke-linecap="round"/>${face(340,220)}`;fx=275;fy=120;break;
    case "longLegged":
      body=`<ellipse cx="310" cy="170" rx="85" ry="58" fill="${color}" stroke="${d}" stroke-width="10"/><circle cx="380" cy="132" r="43" fill="${color}" stroke="${d}" stroke-width="9"/><path d="M255 205 l-40 135 M300 215 l-10 135 M345 212 l25 138 M390 195 l55 140" stroke="${d}" stroke-width="18" stroke-linecap="round"/>${face(385,130)}`;fx=210;fy=115;break;
  }
  const feature=themeFeature(p,fx,fy,color,a);
  svg.innerHTML=`<g>${body}${feature}</g>`;
}

async function copyAppearance() {
  const btn=document.getElementById("copyDescriptionBtn");
  const text=btn.dataset.copyText || "";
  try {
    await navigator.clipboard.writeText(text);
    const old=btn.textContent; btn.textContent="Copied!"; setTimeout(()=>btn.textContent=old,1400);
  } catch {
    const area=document.createElement("textarea"); area.value=text; document.body.appendChild(area); area.select(); document.execCommand("copy"); area.remove();
    const old=btn.textContent; btn.textContent="Copied!"; setTimeout(()=>btn.textContent=old,1400);
  }
}

function restartAll() {
  state = { index:0, trainer:"", answers:[], scores:{} };
  UI.trainerName.value = "";
  showScreen(UI.welcome);
}

document.getElementById("startBtn").addEventListener("click", startQuiz);
UI.trainerName.addEventListener("keydown", e => { if (e.key === "Enter") startQuiz(); });
document.getElementById("restartBtn").addEventListener("click", restartAll);
document.getElementById("againBtn").addEventListener("click", restartAll);
document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("copyDescriptionBtn").addEventListener("click", copyAppearance);

function variedAbility(p){const boost=p.ex?20:10;const pool=[`Once during your turn, you may heal ${boost} damage from one of your Pokémon.`,`Once during your turn, you may draw a card.`,`Once during your turn, you may put a basic Energy card from your discard pile into your hand.`,`This Pokémon's Retreat Cost is ${p.ex?2:1} Energy less.`,`This Pokémon cannot be Confused.`,`Once during your turn, you may switch this Pokémon with one of your Benched Pokémon.`,`This Pokémon takes ${boost} less damage from attacks (after applying Weakness and Resistance).`,`If this Pokémon has any damage counters on it, its attacks do ${boost} more damage.`];return pool[hashString(p.seed+':ability')%pool.length];}
function storyText(p){const n=p.name;const stories={lantern:`Lost Trainers follow ${n}'s warm light to safety.`,paint:`At dusk, ${n} paints glowing trails that linger long after it passes.`,tool:`Broken objects left near ${n} are often repaired by morning.`,shell:`Travelers listen for ${n}'s echo to find their way home.`,forge:`On cold nights, companions gather near ${n} for warmth.`,compass:`Even in thick fog, ${n} never loses its way.`,bell:`The gentle chimes of ${n} can calm a restless crowd.`,crystal:`Sunlight scatters into unusual patterns whenever ${n} moves.`,telescope:`${n} notices distant changes long before its companions do.`,music:`Wild creatures gather when ${n} begins its evening song.`,stars:`At night, ${n} traces patterns that resemble distant constellations.`,flower:`Tiny blossoms appear along the paths where ${n} rests.`,machine:`${n} delights in finding new uses for forgotten objects.`};return stories[p.themeKey];}
