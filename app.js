"use strict";

const QUESTIONS = [
  {
    category: "Adventure",
    text: "Where would you most like to explore?",
    answers: [
      { icon: "🌲", text: "A hidden forest", tags: { type:"Grass", habitat:"forest", mood:"gentle", body:"quadruped", theme:"lantern" } },
      { icon: "🌊", text: "A bright coral reef", tags: { type:"Water", habitat:"ocean", mood:"curious", body:"streamlined", theme:"shell" } },
      { icon: "⛰️", text: "A windy mountain", tags: { type:"Rock", habitat:"mountain", mood:"brave", body:"sturdy", theme:"crystal" } },
      { icon: "🌋", text: "An active volcano", tags: { type:"Fire", habitat:"volcano", mood:"bold", body:"biped", theme:"forge" } }
    ]
  },
  {
    category: "Personality",
    text: "Your team needs help. What do you do first?",
    answers: [
      { icon:"🛡️", text:"Protect everyone", tags:{ mood:"protective", battle:"defense", feature:"shield" } },
      { icon:"🧠", text:"Make a clever plan", tags:{ type:"Psychic", mood:"thoughtful", battle:"control", feature:"runes" } },
      { icon:"⚡", text:"Act quickly", tags:{ type:"Electric", mood:"energetic", battle:"speed", feature:"coil" } },
      { icon:"🤝", text:"Encourage the group", tags:{ type:"Fairy", mood:"friendly", battle:"support", feature:"ribbon" } }
    ]
  },
  {
    category: "Companion",
    text: "Which kind of movement feels most like you?",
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
      { icon:"🔔", text:"A tiny silver bell", tags:{ theme:"bell", type:"Steel", feature:"chime" } },
      { icon:"🖌️", text:"A paintbrush glowing with color", tags:{ theme:"paint", type:"Fairy", feature:"brush" } },
      { icon:"🔧", text:"A tool that repairs anything", tags:{ theme:"tool", type:"Steel", feature:"gear" } }
    ]
  },
  {
    category: "Energy",
    text: "Which sound gives you the most energy?",
    answers: [
      { icon:"🌧️", text:"Rain on a window", tags:{ type:"Water", texture:"mist", feature:"droplets" } },
      { icon:"🔥", text:"A crackling campfire", tags:{ type:"Fire", texture:"ember", feature:"flame" } },
      { icon:"⚙️", text:"A machine starting", tags:{ type:"Steel", texture:"metal", feature:"piston" } },
      { icon:"🍃", text:"Wind through leaves", tags:{ type:"Flying", texture:"leaf", feature:"sail" } }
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
    text: "Choose a material for a mysterious badge.",
    answers: [
      { icon:"💎", text:"Clear crystal", tags:{ texture:"crystal", type:"Rock", feature:"prism" } },
      { icon:"🌿", text:"Living vines", tags:{ texture:"vine", type:"Grass", feature:"sprout" } },
      { icon:"☁️", text:"Soft cloud", tags:{ texture:"cloud", type:"Flying", feature:"puff" } },
      { icon:"🧲", text:"Magnetic metal", tags:{ texture:"metal", type:"Electric", feature:"magnet" } }
    ]
  },
  {
    category: "Teamwork",
    text: "What role would you choose on an adventure?",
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
      { icon:"⛈️", text:"A thunderstorm", tags:{ type:"Electric", palette:"storm", feature:"bolt" } },
      { icon:"❄️", text:"Fresh snow", tags:{ type:"Ice", palette:"frost", feature:"icicle" } },
      { icon:"🌙", text:"A clear moonlit night", tags:{ type:"Dark", palette:"night", feature:"crescent" } }
    ]
  },
  {
    category: "Instinct",
    text: "A path splits in four directions. Which sign do you follow?",
    answers: [
      { icon:"⭐", text:"A trail of stars", tags:{ theme:"stars", type:"Psychic", feature:"orbit" } },
      { icon:"👣", text:"Tiny footprints", tags:{ body:"quadruped", mood:"curious", feature:"paws" } },
      { icon:"🌸", text:"Floating petals", tags:{ type:"Grass", theme:"flower", feature:"petals" } },
      { icon:"🔩", text:"A line of metal bolts", tags:{ type:"Steel", theme:"machine", feature:"bolts" } }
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
      { icon:"❤️", text:"Loyalty", tags:{ mood:"loyal", feature:"heart" } },
      { icon:"😄", text:"A sense of humor", tags:{ mood:"playful", feature:"grin" } },
      { icon:"🌟", text:"Confidence", tags:{ mood:"proud", feature:"crest" } },
      { icon:"🕊️", text:"Calmness", tags:{ mood:"calm", feature:"feather" } }
    ]
  }
];

const TYPE_DATA = {
  Fire:{color:"#e64a35", icon:"🔥", weak:"Water", resist:"Grass"},
  Water:{color:"#2f80ed", icon:"💧", weak:"Electric", resist:"Fire"},
  Grass:{color:"#43a047", icon:"🍃", weak:"Fire", resist:"Water"},
  Electric:{color:"#f2c94c", icon:"⚡", weak:"Ground", resist:"Steel"},
  Psychic:{color:"#a855d8", icon:"✦", weak:"Dark", resist:"Fighting"},
  Rock:{color:"#9b7b46", icon:"◆", weak:"Water", resist:"Fire"},
  Steel:{color:"#708090", icon:"⚙", weak:"Fire", resist:"Psychic"},
  Fairy:{color:"#ec73b7", icon:"★", weak:"Steel", resist:"Dark"},
  Flying:{color:"#6fb7e9", icon:"🪽", weak:"Electric", resist:"Grass"},
  Ice:{color:"#83d9ef", icon:"❄", weak:"Fire", resist:"Water"},
  Dark:{color:"#4d4562", icon:"☾", weak:"Fairy", resist:"Psychic"}
};

const NAME_PARTS = {
  Fire:["Flare","Ember","Cinder","Pyro","Scorch"], Water:["Aqua","Rill","Mar","Tide","Bub"],
  Grass:["Moss","Vine","Sprig","Fern","Bloom"], Electric:["Volt","Spark","Zapp","Amp","Jolt"],
  Psychic:["Aura","Psi","Mira","Nova","Rune"], Rock:["Flint","Crag","Quartz","Stone","Geo"],
  Steel:["Gear","Chrome","Rivet","Forge","Tin"], Fairy:["Glim","Pix","Lumi","Fae","Charm"],
  Flying:["Gale","Aero","Breez","Skye","Wing"], Ice:["Frost","Glace","Snow","Chill","Rime"],
  Dark:["Nox","Shade","Dusk","Umbra","Night"]
};
const BODY_ENDINGS = {
  quadruped:["pup","lynx","trot","cub","vix"], winged:["wing","owl","finch","kite","plume"],
  round:["orb","umble","pod","puff","roll"], serpentine:["coil","wyrm","slink","eel","vine"],
  streamlined:["fin","ray","swift","dart","seal"], sturdy:["tusk","back","horn","ram","clod"],
  biped:["kin","mon","rook","ling","stride"]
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
    btn.innerHTML = `<span class="answer-icon">${answer.icon}</span><span>${answer.text}</span>`;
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

function generatePokemon() {
  const primaryType = chooseTop("type", randomFrom(Object.keys(TYPE_DATA)));
  const body = chooseTop("body", "quadruped");
  const themeKey = chooseTop("theme", randomFrom(Object.keys(THEMES)));
  const mood = chooseTop("mood", "curious");
  const battle = chooseTop("battle", "power");
  const texture = chooseTop("texture", primaryType === "Steel" ? "metal" : "soft");
  const feature = chooseTop("feature", "crest");
  const theme = THEMES[themeKey] || THEMES.lantern;
  const seed = hashString(state.trainer + JSON.stringify(state.answers.map(a => a.text)));
  const prefix = NAME_PARTS[primaryType][seed % NAME_PARTS[primaryType].length];
  const endings = BODY_ENDINGS[body] || BODY_ENDINGS.quadruped;
  let suffix = endings[(seed >>> 3) % endings.length];
  let name = (prefix + suffix).replace(/([a-z])\1{2,}/gi, "$1$1");
  name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

  const hpBase = battle === "defense" ? 120 : battle === "speed" ? 90 : battle === "control" ? 100 : 110;
  const hp = hpBase + ((seed % 3) * 10);
  const rarity = seed % 11 === 0 ? "★★★★ Ultra Rare" : seed % 4 === 0 ? "★★★ Rare" : "★★ Uncommon";
  const category = `${theme.noun} Pokémon`;
  const size = body === "serpentine" ? "5'04\" • 48 lbs." : body === "round" ? "2'01\" • 62 lbs." : "3'02\" • 39 lbs.";
  const abilityName = makeAbilityName(mood, themeKey);
  const abilityText = makeAbilityText(mood, theme);
  const moves = makeMoves(primaryType, battle, themeKey, seed);
  const dex = `${name} is a ${mood} Pokémon with ${theme.feature}. It ${theme.verb}, and it forms especially strong bonds with Trainers who value ${mood === "playful" ? "laughter" : mood}.`;
  return { name, primaryType, body, themeKey, mood, battle, texture, feature, hp, rarity, category, size, abilityName, abilityText, moves, dex, seed };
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
  const typeMove = {
    Fire:["Blazing Arc","Ember Burst"], Water:["Tidal Dash","Bubble Break"], Grass:["Vine Sweep","Leaf Pulse"],
    Electric:["Voltage Rush","Static Snap"], Psychic:["Mind Ripple","Aura Bend"], Rock:["Quartz Crash","Stone Pulse"],
    Steel:["Gear Grind","Chrome Strike"], Fairy:["Gleam Pop","Charm Spiral"], Flying:["Gale Slice","Sky Tumble"],
    Ice:["Frost Flick","Glacier Slide"], Dark:["Night Pounce","Shadow Wink"]
  };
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
  document.getElementById("resultSummary").textContent = `${p.name} is an original ${p.primaryType}-type partner shaped by your choices. Its ${p.themeKey} inspiration and ${p.mood} personality make this result different from a simple animal mashup.`;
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
  const card = document.getElementById("card");
  card.style.setProperty("--type", type.color);
  const moves = document.getElementById("movesBox");
  moves.innerHTML = p.moves.map(m => `<div class="move"><div class="energy">${'<i></i>'.repeat(m.cost)}</div><div><strong>${m.name}</strong><p>${m.text}</p></div><div class="damage">${m.damage}</div></div>`).join("");
  drawCreature(p, type.color);
}

function drawCreature(p, color) {
  const svg = document.getElementById("creatureArt");
  const dark = "#172033";
  const accent = p.primaryType === "Electric" ? "#fff4a8" : p.primaryType === "Fire" ? "#ffd36b" : "#ffffff";
  const seed = p.seed;
  const eyeY = 142;
  let body = "";
  if (p.body === "winged") {
    body = `<ellipse cx="300" cy="215" rx="92" ry="78" fill="${color}" stroke="${dark}" stroke-width="10"/><path d="M235 200 Q105 120 95 250 Q170 225 250 250" fill="${accent}" stroke="${dark}" stroke-width="10"/><path d="M365 200 Q495 120 505 250 Q430 225 350 250" fill="${accent}" stroke="${dark}" stroke-width="10"/>`;
  } else if (p.body === "round") {
    body = `<circle cx="300" cy="215" r="105" fill="${color}" stroke="${dark}" stroke-width="10"/>`;
  } else if (p.body === "serpentine") {
    body = `<path d="M160 250 Q210 115 310 205 Q405 290 470 150" fill="none" stroke="${dark}" stroke-width="72" stroke-linecap="round"/><path d="M160 250 Q210 115 310 205 Q405 290 470 150" fill="none" stroke="${color}" stroke-width="52" stroke-linecap="round"/><circle cx="470" cy="150" r="60" fill="${color}" stroke="${dark}" stroke-width="10"/>`;
  } else {
    body = `<ellipse cx="300" cy="225" rx="115" ry="82" fill="${color}" stroke="${dark}" stroke-width="10"/><circle cx="390" cy="160" r="67" fill="${color}" stroke="${dark}" stroke-width="10"/><path d="M240 275 v48 M300 285 v45 M365 276 v47" stroke="${dark}" stroke-width="26" stroke-linecap="round"/><path d="M240 275 v48 M300 285 v45 M365 276 v47" stroke="${color}" stroke-width="15" stroke-linecap="round"/>`;
  }
  const headX = p.body === "serpentine" ? 470 : p.body === "quadruped" || p.body === "sturdy" || p.body === "streamlined" ? 390 : 300;
  const faceY = p.body === "serpentine" ? 150 : p.body === "quadruped" || p.body === "sturdy" || p.body === "streamlined" ? 160 : 172;
  const eyes = `<ellipse cx="${headX-20}" cy="${faceY-5}" rx="9" ry="15" fill="${dark}"/><ellipse cx="${headX+20}" cy="${faceY-5}" rx="9" ry="15" fill="${dark}"/><circle cx="${headX-17}" cy="${faceY-10}" r="3" fill="white"/><circle cx="${headX+23}" cy="${faceY-10}" r="3" fill="white"/><path d="M${headX-16} ${faceY+24} Q${headX} ${faceY+34} ${headX+18} ${faceY+22}" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>`;
  const ears = (p.body === "quadruped" || p.body === "sturdy" || p.body === "streamlined") ? `<path d="M350 122 L350 55 L386 110" fill="${accent}" stroke="${dark}" stroke-width="10"/><path d="M424 112 L452 58 L457 132" fill="${accent}" stroke="${dark}" stroke-width="10"/>` : "";
  const theme = drawThemeFeature(p, color, accent);
  const spots = Array.from({length: 5}, (_,i) => {
    const x = 230 + ((seed >> (i*3)) % 145);
    const y = 205 + ((seed >> (i*2+1)) % 70);
    return `<circle cx="${x}" cy="${y}" r="${8+(i%2)*4}" fill="${accent}" opacity=".75"/>`;
  }).join("");
  svg.innerHTML = `<g>${body}${spots}${ears}${eyes}${theme}</g>`;
}

function drawThemeFeature(p, color, accent) {
  const dark = "#172033";
  const map = {
    lantern:`<path d="M155 235 Q110 185 130 140" fill="none" stroke="${dark}" stroke-width="18" stroke-linecap="round"/><rect x="95" y="85" width="70" height="70" rx="16" fill="#ffe36e" stroke="${dark}" stroke-width="9"/><path d="M112 85 Q130 50 148 85" fill="none" stroke="${dark}" stroke-width="8"/>`,
    compass:`<circle cx="165" cy="120" r="48" fill="white" stroke="${dark}" stroke-width="9"/><path d="M165 80 L180 125 L165 112 L150 125 Z" fill="#e53935" stroke="${dark}" stroke-width="5"/>`,
    bell:`<path d="M145 145 Q165 88 195 145 L205 180 H135 Z" fill="#f4c430" stroke="${dark}" stroke-width="9"/><circle cx="170" cy="187" r="10" fill="${dark}"/>`,
    paint:`<path d="M135 255 Q85 300 105 325 Q145 315 180 268" fill="${accent}" stroke="${dark}" stroke-width="10"/><path d="M105 325 Q90 342 118 340" fill="#e53935" stroke="${dark}" stroke-width="7"/>`,
    tool:`<path d="M135 110 L170 145 L145 170 L110 135 Z" fill="#b8c1cc" stroke="${dark}" stroke-width="8"/><circle cx="125" cy="125" r="9" fill="white"/>`,
    crystal:`<path d="M300 98 L330 42 L356 105 L327 128 Z" fill="${accent}" stroke="${dark}" stroke-width="9"/><path d="M255 110 L276 62 L300 110 L279 135 Z" fill="#dff7ff" stroke="${dark}" stroke-width="7"/>`,
    forge:`<path d="M270 112 Q300 35 330 112" fill="#ff7b38" stroke="${dark}" stroke-width="10"/><path d="M289 102 Q300 65 311 102" fill="#ffe16b"/>`,
    shell:`<path d="M165 215 C100 120 55 255 155 285 C245 310 255 165 170 160 C105 155 110 240 172 245 C210 248 220 200 188 190" fill="${accent}" stroke="${dark}" stroke-width="9"/>`,
    telescope:`<path d="M145 105 L220 130 L205 165 L130 140 Z" fill="#8aa3c2" stroke="${dark}" stroke-width="9"/><circle cx="220" cy="147" r="23" fill="#b9f0ff" stroke="${dark}" stroke-width="8"/>`,
    music:`<path d="M140 105 v95 q-35-12-35 20 q0 35 45 20 q18-8 18-32 v-70 l55-15 v55 q-35-12-35 20 q0 35 45 20 q18-8 18-32 V80 Z" fill="${accent}" stroke="${dark}" stroke-width="8"/>`,
    stars:`<path d="M150 95 l11 25 27 2-21 17 7 26-24-14-24 14 7-26-21-17 27-2z" fill="#fff3a3" stroke="${dark}" stroke-width="7"/><circle cx="90" cy="190" r="12" fill="#fff" stroke="${dark}" stroke-width="5"/>`,
    flower:`<g transform="translate(150 115)"><circle r="22" fill="#f4c430" stroke="${dark}" stroke-width="6"/>${[0,60,120,180,240,300].map(a=>`<ellipse rx="18" ry="34" fill="#ff8cc8" stroke="${dark}" stroke-width="5" transform="rotate(${a}) translate(0 -40)"/>`).join("")}</g>`,
    machine:`<g transform="translate(155 130)"><circle r="42" fill="#aeb8c4" stroke="${dark}" stroke-width="9"/><circle r="17" fill="white" stroke="${dark}" stroke-width="7"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="-8" y="-57" width="16" height="25" fill="#aeb8c4" stroke="${dark}" stroke-width="5" transform="rotate(${a})"/>`).join("")}</g>`
  };
  return map[p.themeKey] || map.lantern;
}

function restartAll() {
  state = { index:0, trainer:"", answers:[], scores:{} };
  UI.trainerName.value = "";
  showScreen(UI.welcome);
}

document.getElementById("startBtn").addEventListener("click", startQuiz);
UI.trainerName.addEventListener("keydown", e => { if (e.key === "Enter") startQuiz(); });
document.getElementById("restartBtn").addEventListener("click", restartAll);
document.getElementById("againBtn").addEventListener("click", () => { resetScores(); showScreen(UI.quiz); renderQuestion(); });
document.getElementById("printBtn").addEventListener("click", () => window.print());
