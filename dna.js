/* Original species design engine. No network or student names stored. */
const SPECIES = [
['sleekQuadruped','desert jackal with a narrow chest and sweeping blade-like shoulders','long muzzle, slanted eyes','short matte fur','sandstone arches','a low sprint'],
['heavyQuadruped','armored rhinoceros with a wedge-shaped torso and massive forelegs','small deep-set eyes under a brow','overlapping ceramic armor','a windswept plateau','a powerful charge'],
['avian','secretary bird with enormous angular wings and a forked crest','hooked beak and sharp eyes','layered feathers','a canyon at dawn','a diving turn'],
['serpentine','ribbon eel with a flattened twisting body and no limbs','two luminous slits on a wedge head','flexible overlapping scales','a submerged cavern','a sweeping spiral'],
['smallBiped','walking origami figure with folded triangular arms and spring feet','one painted eye on a folded mask','creased paper-like skin','a lantern-lit alley','an acrobatic leap'],
['tallBiped','towering crane-like automaton with long articulated legs and narrow torso','a single horizontal visor','brushed metal and rubber joints','an abandoned railway','a high balancing step'],
['floating','levitating broken hourglass with separated halves held by energy','three tiny lights inside its hollow center','matte ceramic and swirling sand','ancient desert ruins','a weightless spin'],
['aquaticRay','broad manta with scalloped wings and a ribbon tail','eyes above its flattened head','smooth patterned skin','a kelp forest','a banking glide'],
['insectoid','stag beetle with six jointed legs and huge branching mandibles','faceted compound eyes','iridescent chitin','a mossy log','a raised defensive stance'],
['crustacean','asymmetric hermit crab with one huge claw and a spiral shell','short stalk eyes','rough basalt and nacre','a tidal pool','a sideways dash'],
['amorphous','living ink splash with branching tendrils and a hollow center','a shifting pair of narrow light marks','flowing opaque pigment','a moonlit stream','a stretching wave'],
['armoredReptile','crocodilian with a long armored snout and stepped dorsal plates','reptilian slit pupils','ridged scales','a mangrove swamp','a low sweeping turn'],
['plantForm','walking fern with a curled frond torso and branching root feet','tiny eyes nestled in a seed pod','fibrous bark and fern leaves','a misty greenhouse','an unfurling stretch'],
['mechanical','living gyroscope with nested rotating rings and no limbs','a luminous central aperture','anodized metal','a futuristic workshop','a spinning hover'],
['rockCluster','floating stack of jagged basalt slabs with gaps between them','a face formed by angular fissures','rough porous stone','a mountain quarry','a rising formation'],
['longLegged','four-legged stilt creature with a tiny triangular body and spring joints','a narrow alert face','woven fiber and flexible plates','a salt flat','a high bounding stride'],
['avian','moth-like glider with broad scalloped wings and a feathery collar','large patterned compound eyes','velvety wing scales','a moonlit orchard','a silent flutter'],
['floating','living storm cloud shaped like a curling funnel, with no solid limbs','two flashes inside the cloud','layered vapor','a stormy open plain','a twisting ascent'],
['smallBiped','mushroom explorer with a broad umbrella cap and two root boots','small eyes under the cap rim','spongy fungus and gills','a damp woodland','a springy hop'],
['serpentine','segmented millipede with a long articulated train of tiny legs','two antennae and small compound eyes','ribbed shell plates','a forest floor','a rolling ripple'],
['heavyQuadruped','broad tortoise with a terraced shell and pillar feet','a blunt beak and watchful eyes','weathered shell and pebbled skin','a dry riverbed','a grounded stomp'],
['floating','living folded kite with a hollow diamond frame and streaming ribbons','a single lens at its center','woven sailcloth','a breezy hilltop','a sweeping aerial loop'],
['amorphous','living tide pool shaped like an open crescent with suspended droplets','no conventional face; two moving ripples','liquid water','a coastal cave','a flowing surge'],
['tallBiped','upright pangolin with a long counterbalance tail and folding forearms','small eyes beneath a pointed brow','overlapping matte scales','a bamboo grove','a poised turn'],
['plantForm','walking pitcher plant with a hollow cup torso and curling vine arms','eyes along the rim','waxy leaves','a tropical bog','a curling reach'],
['insectoid','dragonfly with four long transparent wings and a needle-shaped abdomen','huge compound eyes','thin chitin and veined wings','a reed-lined pond','a sudden aerial stop'],
['mechanical','living tuning fork with two tall prongs and a single spring foot','a small slit display','satin metal','a concert hall roof','a vibrating bounce'],
['rockCluster','walking arch of interlocking stone blocks with an open center','two carved eye slits','layered sandstone','a canyon trail','a heavy pivot'],
['aquaticRay','jellyfish with a bell-shaped canopy and long trailing filaments','light patterns under the canopy','translucent membrane','a deep ocean trench','a pulsing drift'],
['crustacean','armored lobster with a fan tail and two unequal pincers','alert stalk eyes','ridged shell','a rocky seabed','a backward flick'],
['sleekQuadruped','long-bodied snow weasel with a sweeping fan tail and narrow head','small focused eyes','dense patterned fur','a snowy pine ridge','a twisting leap'],
['armoredReptile','frilled lizard with a huge folding neck fan and long toes','angular reptile eyes','dry patterned scales','a red desert','a dramatic upright display']
];
const INTEGRATION={lantern:['a hollow glowing chest cavity','light-producing channels along its body','a luminous organ built into its silhouette'],shell:['a spiral chamber built into its torso','overlapping resonant shell sections','a hollow spiral body cavity'],crystal:['faceted growths forming its structural frame','a prism-shaped central organ','angular light-splitting ridges'],forge:['heat vents built into its body','a furnace-like hollow core','heat-radiating structural plates'],compass:['a rotating magnetic organ inside its body','direction-sensing ridges that align north','a split magnetic core that turns toward danger'],bell:['hollow resonating body chambers','bell-shaped structural segments','a vibrating hollow core'],paint:['pigment channels flowing through its body','a color-producing organ that leaves luminous trails','brushlike edges formed from its own material'],tool:['interlocking body sections that act as tools','a transforming structural joint','precision gripping structures grown from its body'],telescope:['an extending optical organ','a nested lens built into its core','a focusing aperture within its body'],music:['resonating ridges built into its frame','hollow organ-pipe body segments','vibrating membranes that produce chords'],stars:['separated body fragments held by gravity','star-shaped energy nodes inside its body','a miniature orbit woven through its silhouette'],flower:['body sections that unfold like petals','a pollen-producing core surrounded by structural petals','a living blossom integrated into its torso'],machine:['interlocking gears within its frame','a rotating energy core','ratcheting body segments']};
const PALETTES={Fire:['charcoal, vermilion and cream','rust, navy and amber'],Water:['deep teal, coral and ivory','cobalt, pale mint and slate'],Grass:['olive, plum and gold','fern green, cream and rust'],Electric:['navy, lemon and copper','black, turquoise and yellow'],Psychic:['indigo, peach and lavender','plum, silver and mint'],Rock:['ochre, slate and turquoise','sand, burgundy and charcoal'],Steel:['gunmetal, brass and teal','silver, navy and orange'],Fairy:['rose, mint and cream','lavender, coral and navy'],Flying:['sky blue, cream and copper','slate, white and orange'],Ice:['ice blue, navy and lilac','white, teal and charcoal'],Dark:['midnight blue, copper and violet','charcoal, crimson and ivory']};
let sessionHistory=[];
function speciesDesign(p){
 let history=sessionHistory; try {const saved=JSON.parse(localStorage.getItem('partnerDNA3')||'[]'); if(Array.isArray(saved)) history=saved;}catch(e){}
 const counts={}; history.forEach(x=>counts[x]=(counts[x]||0)+1);
 const ranked=SPECIES.map((s,i)=>({s,i,score:(BODY_POOLS[p.body]||[]).includes(s[0])?3:0}));
 ranked.forEach(x=>x.score+= (x.s[0]===p.architecture?2:0) + (hashString(p.seed+':'+x.i)%100)/100 - (counts[x.i]||0)*12);
 ranked.sort((a,b)=>b.score-a.score); const {s,i}=ranked[0];
 sessionHistory=[...history,i].slice(-32); try{localStorage.setItem('partnerDNA3',JSON.stringify(sessionHistory));}catch(e){}
 const signature=seededPick(INTEGRATION[p.themeKey],p.seed,7), palette=seededPick(PALETTES[p.primaryType],p.seed,11);
 const expression=({bold:'confident and determined',brave:'fearless and alert',curious:'inquisitive and attentive',playful:'mischievous and energetic',calm:'serene and composed',loyal:'steadfast and protective',friendly:'welcoming and lively'})[p.mood]||p.mood;
 p.architecture=s[0]; const suffix=seededPick(BODY_ARCHETYPES[s[0]].endings,p.seed,3); p.name=seededPick(NAME_PARTS[p.primaryType],p.seed)+suffix;
 p.size=({serpentine:'5 ft long',aquaticRay:'4 ft wide',heavyQuadruped:'4 ft tall',tallBiped:'5 ft tall',floating:'2 ft across',rockCluster:'3 ft tall',longLegged:'4 ft tall',insectoid:'2 ft long',crustacean:'3 ft wide'})[s[0]]||'3 ft tall';
 p.dex=`${p.name} is ${p.mood} and has ${signature}. It ${THEMES[p.themeKey].verb}.`;
 return {body:s[1],surface:s[3],signature,movement:s[5],expression,scale:p.size,face:s[2],palette,habitat:s[4],avoid:'generic round pet anatomy, identical oval eyes and smiles, accessory-only design, unnecessary crystals, repeated floating-island scenery',description:`${p.name} is a ${p.primaryType}-type partner inspired by a ${s[1]}. Its face has ${s[2]}. Its surface is ${s[3]}, in ${palette}. Its signature power comes from ${signature}. Show it in ${s[4]}, in ${s[5]}, looking ${expression}. Make the power visibly part of its anatomy.`};
}
