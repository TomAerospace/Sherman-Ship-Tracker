window.claude=window.claude||{use:async()=>null};
{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I18N={en:{title:'Star Citizen ship tracker',sub:"Every ship and vehicle from Star Citizen and Squadron 42, by the year it was released, first announced, shown or leaked. Tap any ship to view its paints and description.",all:'All',released:'Released',anticipated:'Anticipated',v10:'1.0 ship',unreleased:'Not released',search:'Search ships or roles…',add:'+ Add ship',more:'More ▾',nopic:'Ships without a picture',showall:'Show all ships',imp:'Import pictures',clean:'Clean up unused pictures',pub:'Update public copy',wimp:'Import wiki data',antleg:'Anticipated (with expected year)',
 total:'ships & vehicles',relpct:'released',notrel:'not released',antn:'anticipated',v10n:'1.0 ships',sq42:'SQ42 only',lore:'Lore only',loren:'Lore only',lorenote:'Lore only',nofly:'Non-flyable',noflyn:'Non-flyable',noflynote:'Non-flyable',sqleg:'Squadron 42 only (not in Star Citizen)',sq42n:'Squadron 42 only',sqnote:'Squadron 42 only',sqgrp:'Squadron 42 only',yearline:(n,p)=>n+' ships · '+p+'% released',expected:y=>'Expected '+y,relyear:y=>'Released '+y,annyear:y=>'Announced in '+y,sortby:'Sort by',byann:'Year announced',byrel:'Year released',notyet:'Not released yet',unknownry:'Release year unknown',nships:n=>n+(n===1?' ship':' ships'),mfrs:'Manufacturers',vmk:'In-game ship variants',unknownm:'Unknown',fmfr:'Manufacturer',v10note:'Not to be expected before 1.0',unnote:'In concept, no news',vlist:'Ship list',vpipe:'Dev pipeline',vbl:'Backlog tracker',fblh:'Backlog tracker',fblrel:'Scheduled release date',fsince:'In concept since',fsinceh:'Empty = the first date of the development history is used.',ptitle:'Ship development pipeline',psub:n=>n+' ships in development · tap a ship to see its details',mia:'On hold',miasub:'Paused, or mentioned in the last year without regular progress news.',nost:'Not tracked yet',nostsub:'Every other ship not released yet, with no stage reported in the monthly reports.',pempty:'No ships in the pipeline yet. Open a ship, then pick its stage under Dev pipeline.',fpipe:'Dev pipeline',fstage:'Current stage',fprev:'Previous stage (faded)',fpnote:'Note in the box',fnext:'Text after the arrow',fout:'Arrow out (moving on to the next stage)',fnew:'Mark as NEW',fmia:'Missing in action',fponly:'Only show in the pipeline (unannounced ship)',concept:'In Concept',conceptn:'in concept',indev:'In Dev',indevn:'in dev',paused:'Dev Paused',pausedn:'dev paused',pnote:'Development paused',devnote:'Concept in development',fry:'Year released',nomatch:'No ships match.',noships:'No ships yet.',
 edit:'Edit ship',addt:'Add a ship',details:'Ship details',fname:'Name',fyear:'Year first announced',fstatus:'Status',feta:'Expected year',fpatch:'Released in (patch or date)',fnotes:'Notes',fpic:'Picture',clrimg:'Use default picture',del:'Delete',delagain:'Tap again to delete',cancel:'Cancel',close:'Close',save:'Save',
 cur:'Current pledge',standalone:'Standalone',warbond:'Warbond',avail:'Availability',hist:'Pledge price history',date:'Date',pledge:'Pledge (USD)',ins:'Insurance',sale:'Sale',tl:'Development timeline',info:'Ship info',role:'Role',len:'Approx. length',src:'From the starcitizen.tools wiki',nowiki:'No price or timeline found on the wiki page.',
 updated:d=>'Updated '+d,pubcopy:d=>'Public copy · updated '+d,viewonly:'View only'},
fr:{title:'Suivi des vaisseaux Star Citizen',sub:"Tous les vaisseaux et véhicules de Star Citizen et Squadron 42, classés par année de sortie, de première annonce, de première apparition ou de leak. Appuyez sur un vaisseau pour voir ses paints et sa description.",all:'Tous',released:'Sortis',anticipated:'Attendus',v10:'Vaisseau 1.0',unreleased:'Pas sortis',search:'Rechercher un vaisseau ou un rôle…',add:'+ Ajouter un vaisseau',more:'Plus ▾',nopic:'Vaisseaux sans image',showall:'Afficher tous les vaisseaux',imp:'Importer des images',clean:'Nettoyer les images inutilisées',pub:'Mettre à jour la copie publique',wimp:'Importer les données du wiki',antleg:'Attendus (avec année prévue)',
 total:'vaisseaux et véhicules',relpct:'sortis',notrel:'pas sortis',antn:'attendus',v10n:'vaisseaux 1.0',sq42:'SQ42 uniquement',lore:'Lore uniquement',loren:'Lore uniquement',lorenote:'Uniquement dans le lore',nofly:'Non pilotable',noflyn:'Non pilotable',noflynote:'Non pilotable',sqleg:'Uniquement dans Squadron 42 (pas dans Star Citizen)',sq42n:'uniquement Squadron 42',sqnote:'Uniquement dans Squadron 42',sqgrp:'Uniquement Squadron 42',yearline:(n,p)=>n+' vaisseaux · '+p+' % sortis',expected:y=>'Prévu en '+y,relyear:y=>'Sorti en '+y,annyear:y=>'Annoncé en '+y,sortby:'Trier par',byann:'Année d\'annonce',byrel:'Année de sortie',notyet:'Pas encore sortis',unknownry:'Année de sortie inconnue',nships:n=>n+(n===1?' vaisseau':' vaisseaux'),mfrs:'Constructeurs',vmk:'Variantes de vaisseaux en jeu',unknownm:'Inconnu',fmfr:'Constructeur',v10note:'Pas attendu avant la 1.0',unnote:'En concept, pas d\'infos',vlist:'Liste des vaisseaux',vpipe:'Pipeline de développement',vbl:'Suivi du backlog',fblh:'Suivi du backlog',fblrel:'Date de sortie prévue',fsince:'En concept depuis',fsinceh:'Vide = la première date de l’historique de développement est utilisée.',ptitle:'Pipeline de développement des vaisseaux',psub:n=>n+' vaisseaux en développement · appuyez sur un vaisseau pour ses détails',mia:'En pause',miasub:'En pause, ou mentionnés dans l\'année sans nouvelles régulières.',nost:'Pas encore suivis',nostsub:'Tous les autres vaisseaux pas encore sortis, sans étape communiquée dans les monthly reports.',pempty:'Aucun vaisseau dans le pipeline. Ouvrez un vaisseau puis choisissez son étape sous Pipeline de développement.',fpipe:'Pipeline de développement',fstage:'Étape actuelle',fprev:'Étape précédente (estompée)',fpnote:'Note dans la case',fnext:'Texte après la flèche',fout:'Flèche sortante (passe à l\'étape suivante)',fnew:'Marquer NOUVEAU',fmia:'Disparu',fponly:'Afficher seulement dans le pipeline (vaisseau non annoncé)',concept:'En concept',conceptn:'en concept',indev:'En dév',indevn:'en dév',paused:'Dév en pause',pausedn:'dév en pause',pnote:'Développement en pause',devnote:'Concept en développement',fry:'Année de sortie',nomatch:'Aucun vaisseau ne correspond.',noships:'Aucun vaisseau pour l\'instant.',
 edit:'Modifier le vaisseau',addt:'Ajouter un vaisseau',details:'Détails du vaisseau',fname:'Nom',fyear:'Année de première annonce',fstatus:'Statut',feta:'Année prévue',fpatch:'Sorti dans (patch ou date)',fnotes:'Notes',fpic:'Image',clrimg:'Image par défaut',del:'Supprimer',delagain:'Touchez encore pour supprimer',cancel:'Annuler',close:'Fermer',save:'Enregistrer',
 cur:'Prix actuel',standalone:'Seul',warbond:'Warbond',avail:'Disponibilité',hist:'Historique des prix',date:'Date',pledge:'Prix (USD)',ins:'Assurance',sale:'Vente',tl:'Chronologie de développement',src:'Source : wiki starcitizen.tools',info:'Infos du vaisseau',role:'Rôle',len:'Longueur approx.',nowiki:'Aucun prix ni chronologie sur la page du wiki.',
 updated:d=>'Mis à jour le '+d,pubcopy:d=>'Copie publique · mise à jour le '+d,viewonly:'Lecture seule'}};
let lang='en';try{const l=localStorage.getItem('sct-lang');if(l==='fr'||l==='en')lang=l}catch{}
const tr=(k,...a)=>{const v=(I18N[lang]||I18N.en)[k]??I18N.en[k];return typeof v==='function'?v(...a):v};
let roKey=null,roArg='';
const TIPS={en:{"all": "Every ship and vehicle in the tracker.", "total": "Every ship and vehicle in the tracker, Squadron 42 only ships included.", "released": "Flyable in the live Star Citizen game right now.", "unreleased": "Everything announced but not flyable yet: anticipated, in dev, dev paused, in concept, 1.0 and SQ42 only ships.", "concept": "Sold or shown as a concept, with no development news from CIG.", "indev": "Concept ships CIG has confirmed are being built, for example in the monthly reports.", "paused": "Development had started but is on hold for now.", "anticipated": "In development, with an expected release year.", "v10": "Ships not expected before the 1.0 release of Star Citizen.", "nofly": "Ships that were shown or are used in the game, but that players can't fly. They are not counted in the totals.", "lore": "Ships that only exist in the Star Citizen lore. They are not planned for the game and are not counted in the totals.", "sq42": "All current SQ42 exclusive ships, seen in official teasing and datamines. Expect SQ42 ships to come to Star Citizen at some point."},fr:{"all": "Tous les vaisseaux et véhicules du suivi.", "total": "Tous les vaisseaux et véhicules du suivi, y compris ceux exclusifs à Squadron 42.", "released": "Pilotables dès maintenant dans la version live de Star Citizen.", "unreleased": "Tout ce qui est annoncé mais pas encore pilotable : attendus, en dév, dév en pause, en concept, vaisseaux 1.0 et exclusifs SQ42.", "concept": "Vendus ou montrés en concept, sans nouvelles de développement de la part de CIG.", "indev": "Vaisseaux concept dont CIG a confirmé la production, par exemple dans les rapports mensuels.", "paused": "Le développement avait commencé mais est en pause pour le moment.", "anticipated": "En développement, avec une année de sortie prévue.", "v10": "Vaisseaux pas attendus avant la sortie de la 1.0 de Star Citizen.", "nofly": "Vaisseaux montrés ou utilisés en jeu, mais que les joueurs ne peuvent pas piloter. Ils ne comptent pas dans les totaux.", "lore": "Vaisseaux qui n'existent que dans le lore de Star Citizen. Ils ne sont pas prévus en jeu et ne comptent pas dans les totaux.", "sq42": "Tous les vaisseaux actuellement exclusifs à SQ42, vus dans les teasers officiels et les datamines. Les vaisseaux de SQ42 devraient arriver dans Star Citizen un jour."}};
const tip=k=>(TIPS[lang]||TIPS.en)[k]||'';
function applyTips(){document.querySelectorAll('#chips .chip[data-f]').forEach(b=>{const t=tip(b.dataset.f);if(t)b.dataset.tip=t});const SK=['total','released','unreleased','indev','anticipated','paused','concept','v10','sq42','lore','nofly'];document.querySelectorAll('#stats .stat').forEach((e,i)=>{const t=tip(SK[i]);if(t){e.dataset.tip=t;e.tabIndex=0}})}
(()=>{const t=document.createElement('div');t.id='mtip';t.hidden=true;document.body.appendChild(t);const m=document.getElementById('meter');
m.addEventListener('mousemove',e=>{const i=e.target.closest('i[data-mt]');if(!i){t.hidden=true;return}t.textContent=i.dataset.mt;t.style.left=e.clientX+'px';t.style.top=e.clientY+'px';t.hidden=false});
m.addEventListener('mouseleave',()=>{t.hidden=true});})();
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=tr(e.dataset.i)});
  document.querySelectorAll('[data-iph]').forEach(e=>{e.placeholder=tr(e.dataset.iph)});
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  if(document.getElementById('nopic'))document.getElementById('nopic').textContent=tr(filter==='nopic'?'showall':'nopic');
  if(roKey)document.getElementById('ro').textContent=tr(roKey,roArg);
  applyTips();
}
const MFR={"100i":"Origin","125a":"Origin","135c":"Origin","300i":"Origin","315p":"Origin","325a":"Origin","350r":"Origin","400i":"Origin","600i-executive-edition":"Origin","600i-explorer":"Origin","600i-touring":"Origin","85x":"Origin","890-jump":"Origin","m50":"Origin","m80":"Origin","x1":"Origin","x1-force":"Origin","x1-velocity":"Origin","g12":"Origin","g12a":"Origin","g12r":"Origin","a1-spirit":"Crusader","c1-spirit":"Crusader","e1-spirit":"Crusader","a2-hercules-starlifter":"Crusader","c2-hercules-starlifter":"Crusader","m2-hercules-starlifter":"Crusader","ares-inferno":"Crusader","ares-ion":"Crusader","mercury-star-runner":"Crusader","intrepid":"Crusader","genesis-starliner":"Crusader","arrow":"Anvil","asgard":"Anvil","anvil-auxilia":"Anvil","ballista":"Anvil","ballista-dunestalker":"Anvil","ballista-snowblind":"Anvil","carrack":"Anvil","carrack-expedition":"Anvil","c8-pisces":"Anvil","c8r-pisces-rescue":"Anvil","c8x-pisces-expedition":"Anvil","centurion":"Anvil","hornet-f7a":"Anvil","f7a-mk-ii":"Anvil","hornet-f7c":"Anvil","hornet-f7c-mk-ii":"Anvil","f7c-hornet-wildfire-mk-i":"Anvil","f7c-m-hornet-heartseeker-mk-ii":"Anvil","f7c-m-super-hornet-heartseeker-mk-i":"Anvil","hornet-f7c-m":"Anvil","hornet-f7c-m-mk-ii":"Anvil","hornet-f7c-r":"Anvil","hornet-f7c-r-mk-ii":"Anvil","hornet-f7c-s":"Anvil","hornet-f7c-s-mk-ii":"Anvil","f8c-lightning":"Anvil","f8c-lightning-executive-edition":"Anvil","gladiator":"Anvil","hawk":"Anvil","hurricane":"Anvil","liberator":"Anvil","paladin":"Anvil","spartan":"Anvil","terrapin":"Anvil","terrapin-medic":"Anvil","valkyrie":"Anvil","valkyrie-liberator-edition":"Anvil","battlecruiser":"Anvil","crucible":"Anvil","legionnaire":"Anvil","avenger-stalker":"Aegis","avenger-titan":"Aegis","avenger-titan-renegade":"Aegis","avenger-warlock":"Aegis","eclipse":"Aegis","gladius":"Aegis","gladius-dunlevy":"Aegis","gladius-pirate":"Aegis","gladius-valiant":"Aegis","hammerhead":"Aegis","idris-m":"Aegis","idris-p":"Aegis","javelin":"Aegis","reclaimer":"Aegis","redeemer":"Aegis","retaliator":"Aegis","sabre":"Aegis","sabre-comet":"Aegis","sabre-firebird":"Aegis","sabre-peregrine":"Aegis","sabre-raven":"Aegis","vanguard-harbinger":"Aegis","vanguard-hoplite":"Aegis","vanguard-sentinel":"Aegis","vanguard-warden":"Aegis","vulcan":"Aegis","nautilus":"Aegis","nautilus-solstice-edition":"Aegis","tiburon":"Aegis","aurora-cl":"RSI","aurora-es":"RSI","aurora-ln":"RSI","aurora-lx":"RSI","aurora-mr":"RSI","aurora-mk-i-se":"RSI","aurora-mk-ii":"RSI","constellation-andromeda":"RSI","constellation-aquila":"RSI","constellation-phoenix":"RSI","constellation-mk-iv-phoenix-emerald":"RSI","constellation-taurus":"RSI","constellation-mk-ii-centaurus":"RSI","apollo-medivac":"RSI","apollo-triage":"RSI","mantis":"RSI","orion":"RSI","perseus":"RSI","polaris":"RSI","galaxy":"RSI","hermes":"RSI","meteor":"RSI","salvation":"RSI","scorpius":"RSI","scorpius-antares":"RSI","lynx":"RSI","ursa":"RSI","ursa-medivac":"RSI","ursa-rover-fortuna":"RSI","zeus-mk-ii-cl":"RSI","zeus-mk-ii-es":"RSI","zeus-mk-ii-mr":"RSI","zeus-mk-ii-st":"RSI","arrastra":"RSI","skylark":"RSI","buccaneer":"Drake","caterpillar":"Drake","caterpillar-pirate-edition":"Drake","corsair":"Drake","cutlass-black":"Drake","cutlass-blue":"Drake","cutlass-red":"Drake","cutlass-steel":"Drake","cutter":"Drake","cutter-rambler":"Drake","cutter-scout":"Drake","dragonfly":"Drake","dragonfly-star-kitten":"Drake","dragonfly-yellowjacket":"Drake","golem":"Drake","golem-ox":"Drake","herald":"Drake","ironclad":"Drake","ironclad-assault":"Drake","kraken":"Drake","kraken-privateer":"Drake","mule":"Drake","vulture":"Drake","marauder":"Drake","pitbull":"Drake","clipper":"Drake","freelancer":"MISC","freelancer-dur":"MISC","freelancer-max":"MISC","freelancer-mis":"MISC","fortune":"MISC","hull-a":"MISC","hull-b":"MISC","hull-c":"MISC","hull-d":"MISC","hull-e":"MISC","prospector":"MISC","reliant-kore":"MISC","reliant-mako":"MISC","reliant-sen":"MISC","reliant-tana":"MISC","starfarer":"MISC","starfarer-gemini":"MISC","starlancer-bld":"MISC","starlancer-max":"MISC","starlancer-tac":"MISC","odyssey":"MISC","expanse":"MISC","endeavor":"MISC","starlite":"MISC","fury":"Mirai","fury-lx":"Mirai","fury-mx":"Mirai","guardian":"Mirai","guardian-mx":"Mirai","guardian-qi":"Mirai","pulse":"Mirai","pulse-lx":"Mirai","razor":"Mirai","razor-ex":"Mirai","razor-lx":"Mirai","atls":"ARGO","atls-geo":"ARGO","atls-ikti-akuma":"ARGO","csv-fm":"ARGO","csv-sm":"ARGO","mole":"ARGO","mole-carbon-edition":"ARGO","mole-talus-edition":"ARGO","moth":"ARGO","mpuv-cargo":"ARGO","mpuv-personnel":"ARGO","mpuv-tractor":"ARGO","raft":"ARGO","srv":"ARGO","cyclone":"Tumbril","cyclone-aa":"Tumbril","cyclone-mt":"Tumbril","cyclone-rc":"Tumbril","cyclone-rn":"Tumbril","cyclone-tr":"Tumbril","nova":"Tumbril","ranger-cv":"Tumbril","ranger-rc":"Tumbril","ranger-tr":"Tumbril","storm":"Tumbril","storm-aa":"Tumbril","prowler":"Esperia","prowler-utility":"Esperia","talon":"Esperia","talon-shrike":"Esperia","blade":"Vanduul","glaive":"Vanduul","scythe":"Vanduul","stinger":"Vanduul","mustang-alpha":"CNOU","mustang-alpha-vindicator":"CNOU","mustang-beta":"CNOU","mustang-delta":"CNOU","mustang-gamma":"CNOU","mustang-omega":"CNOU","pioneer":"CNOU","nomad":"CNOU","hoverquad":"CNOU","forge":"CNOU","p-52-merlin":"Kruger","p-72-archimedes":"Kruger","p-72-archimedes-emerald":"Kruger","l-21-wolf":"Kruger","l-22-alpha-wolf":"Kruger","s65-stingray":"Kruger","nox":"Aopoa","nox-kue":"Aopoa","khartu-al":"Aopoa","san-tok-yai":"Aopoa","railen":"Gatac","syulen":"Gatac","hyon":"Gatac","tylui":"Gatac","ptv":"Greycat","roc":"Greycat","roc-ds":"Greycat","stv":"Greycat","utv":"Greycat","mdc":"Greycat","mtc":"Greycat","mfc":"Greycat","defender":"Banu","merchantman":"Banu","basher":"Grey's Market","shiv":"Grey's Market"};
const mfrOf=s=>s.mfr||MFR[s.id]||'';let mf='';let yDesc=false;try{yDesc=localStorage.getItem('sct-yd')==='1'}catch{}let sortMode='rel';try{if(localStorage.getItem('sct-sort2')==='ann')sortMode='ann'}catch{}
const PATCH={"100i":"3.11.0","125a":"3.11.0","135c":"3.11.0","300i":"V0.8","315p":"V0.9.2.1","325a":"V0.9.1.3","350r":"V0.9","400i":"3.15.0","600i-explorer":"3.2.0","600i-touring":"3.4.0","85x":"2.6.0","a1-spirit":"3.21.0","a2-hercules-starlifter":"3.15.0","apollo-medivac":"4.3.1","apollo-triage":"4.3.1","ares-inferno":"3.15.1","ares-ion":"3.15.1","arrow":"3.3.6","atls":"3.24.1","atls-geo":"4.1.0","atls-ikti-akuma":"4.10.1","aurora-cl":"V1.0.0","aurora-es":"V1.0.0","aurora-ln":"V1.0.0","aurora-lx":"V1.0.0","aurora-mk-i-se":"4.7.0","aurora-mk-ii":"4.7.0","aurora-mr":"V1.0.0","avenger-stalker":"2.0.0","avenger-titan":"V1.0.0","avenger-titan-renegade":"2.6.0","avenger-warlock":"2.0.0","ballista":"3.6.0","ballista-dunestalker":"3.6.0","ballista-snowblind":"3.6.0","basher":"4.9.0","buccaneer":"2.6.2","c1-spirit":"3.21.1","c2-hercules-starlifter":"3.13.1","c8-pisces":"3.7.0","c8r-pisces-rescue":"3.17.4","c8x-pisces-expedition":"3.7.2","carrack":"3.8.0","carrack-expedition":"3.8.2","caterpillar":"2.6.0","caterpillar-pirate-edition":"2.6.0","centurion":"3.17.2","constellation-andromeda":"2.0.0","constellation-aquila":"3.0.0","constellation-mk-ii-centaurus":"4.10.2","constellation-mk-iv-phoenix-emerald":"3.3.0","constellation-phoenix":"3.3.0","constellation-taurus":"3.14.0","corsair":"3.17.4","csv-sm":"3.24.2","cutlass-black":"V1.0.0","cutlass-blue":"3.9.1","cutlass-red":"3.8.1","cutlass-steel":"3.16.0","cutter":"3.17.4","cutter-rambler":"3.22.0","cutter-scout":"3.21.0","cyclone":"3.1.0","cyclone-aa":"3.1.0","cyclone-mt":"3.13.0","cyclone-rc":"3.3.0","cyclone-rn":"3.3.0","cyclone-tr":"3.3.0","defender":"3.7.0","dragonfly":"3.0.0","dragonfly-star-kitten":"3.0.0","dragonfly-yellowjacket":"3.0.0","eclipse":"3.2.0","f7a-mk-ii":"3.23.0","f7c-hornet-wildfire-mk-i":"2.6.0","f7c-m-super-hornet-heartseeker-mk-i":"3.5.0","f8c-lightning":"3.20.0","f8c-lightning-executive-edition":"3.20.0","fortune":"4.0.1","freelancer":"2.1.0","freelancer-dur":"3.4.0","freelancer-max":"3.4.0","freelancer-mis":"3.4.0","fury":"3.19.0","fury-lx":"3.20.0","fury-mx":"3.19.0","galaxy":"4.10.3","gladiator":"1.1.1","gladius":"1.1.0","gladius-dunlevy":"4.2.0","gladius-pirate":"3.7.1","gladius-valiant":"2.6.0","golem":"4.1.0","guardian":"4.0.0","guardian-qi":"4.0.0","hammerhead":"3.3.0","hawk":"3.4.0","herald":"2.6.0","hermes":"4.6.0","hornet-f7a":"3.23.1","hornet-f7c":"V0.8","hornet-f7c-m":"V1.0.0","hornet-f7c-m-mk-ii":"4.0.1","hornet-f7c-mk-ii":"3.22.1","hornet-f7c-r":"V1.0.0","hornet-f7c-r-mk-ii":"3.24.3","hornet-f7c-s":"V1.0.0","hornet-f7c-s-mk-ii":"3.24.3","hoverquad":"3.16.1","hull-a":"3.17.0","hull-b":"4.7.1","hull-c":"3.20.0","hurricane":"3.2.0","hyon":"4.10.3","idris-m":"4.1.1","idris-p":"4.1.1","intrepid":"3.24.3","ironclad":"4.8.0","ironclad-assault":"4.8.0","khartu-al":"3.2.0","l-21-wolf":"4.3.0","liberator":"4.10.3","lynx":"3.19.0","m2-hercules-starlifter":"3.13.1","m50":"V0.9","mantis":"3.7.0","marauder":"4.10.3","mercury-star-runner":"3.11.1","meteor":"4.2.1","mole":"3.8.0","mole-carbon-edition":"3.8.0","mole-talus-edition":"3.8.0","moth":"4.6.0","mpuv-cargo":"2.5.0","mpuv-personnel":"2.5.0","mpuv-tractor":"3.23.1","mule":"3.17.1","mustang-alpha":"V1.0.0","mustang-beta":"V1.0.0","mustang-delta":"V1.0.0","mustang-gamma":"V1.0.0","mustang-omega":"V1.0.0","nomad":"3.11.1","nova":"3.13.1","nox":"3.1.0","nox-kue":"3.1.0","p-52-merlin":"1.1.5","p-72-archimedes":"3.6.0","p-72-archimedes-emerald":"3.9.1","paladin":"4.3.2","perseus":"4.4.0","polaris":"3.24.3","prospector":"3.0.0","prowler":"3.9.0","prowler-utility":"4.2.0","ptv":"HM","pulse":"3.23.0","pulse-lx":"3.23.0","raft":"3.15.1","railen":"4.8.2","razor":"3.1.0","razor-ex":"3.1.0","razor-lx":"3.1.0","redeemer":"3.15.1","reliant-kore":"2.5.0","reliant-mako":"3.5.0","reliant-sen":"3.5.0","reliant-tana":"3.5.0","retaliator":"2.6.0","roc":"3.10.0","roc-ds":"3.13.0","s65-stingray":"4.10.0","sabre":"2.2.0","sabre-comet":"2.5.0","sabre-peregrine":"3.24.0","sabre-raven":"3.0.0","san-tok-yai":"3.22.0","scorpius":"3.17.1","scorpius-antares":"3.18.0","shiv":"4.3.2","skylark":"4.10.2","spartan":"3.15.1","srv":"3.21.1","starfarer":"2.4.0","starfarer-gemini":"2.4.0","starlancer-max":"3.24.3","starlancer-tac":"4.1.1","storm":"3.21.1","storm-aa":"3.21.1","stv":"3.17.3","syulen":"3.21.1","talon":"3.12.0","talon-shrike":"3.12.0","terrapin":"3.1.0","terrapin-medic":"3.24.3","tylui":"4.8.2","ursa":"3.0.0","ursa-medivac":"3.23.0","ursa-rover-fortuna":"3.0.0","utv":"4.7.1","valkyrie":"3.3.0","valkyrie-liberator-edition":"3.3.0","vanguard-harbinger":"3.7.0","vanguard-hoplite":"2.6.0","vanguard-sentinel":"3.7.0","vanguard-warden":"2.1.0","vulture":"3.18.0","x1":"3.22.0","x1-force":"3.22.0","x1-velocity":"3.22.0","zeus-mk-ii-cl":"3.24.2","zeus-mk-ii-es":"3.24.2","890-jump":"3.6.2","asgard":"4.1.1","clipper":"4.4.0","golem-ox":"4.4.0","guardian-mx":"4.1.1","l-22-alpha-wolf":"4.4.0","m80":"4.8.0","mdc":"4.4.0","mtc":"4.1.1","pitbull":"4.8.0","sabre-firebird":"3.23.1","salvation":"4.4.0","starlite":"4.8.0","tiburon":"4.8.0","reclaimer":"3.1.0","blade":"3.2.0","glaive":"V0.8.5","scythe":"V1.1.5","stinger":"4.3.2","600i-executive-edition":"3.8.2","mustang-alpha-vindicator":"3.3.0","f7c-m-hornet-heartseeker-mk-ii":"4.0.1"};
const pv=s=>{const m=String(patchOf(s)).match(/(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:\.(\d+))?/);return m?((+m[1])*1e9+(+(m[2]||0))*1e6+(+(m[3]||0))*1e3+(+(m[4]||0))):9e12};
const patchOf=s=>s.patch||(stOf(s)==='released'?PATCH[s.id]||'':'');
const RELY={"100i":2020,"125a":2020,"135c":2020,"300i":2014,"315p":2014,"325a":2014,"350r":2014,"400i":2021,"600i-executive-edition":2021,"600i-explorer":2018,"600i-touring":2018,"85x":2016,"890-jump":2019,"a1-spirit":2023,"a2-hercules-starlifter":2021,"apollo-medivac":2025,"apollo-triage":2025,"ares-inferno":2021,"ares-ion":2021,"arrow":2018,"asgard":2025,"atls":2024,"atls-geo":2025,"atls-ikti-akuma":2026,"aurora-cl":2014,"aurora-es":2014,"aurora-ln":2014,"aurora-lx":2014,"aurora-mk-i-se":2026,"aurora-mk-ii":2026,"aurora-mr":2014,"avenger-stalker":2015,"avenger-titan":2015,"avenger-titan-renegade":2016,"avenger-warlock":2015,"ballista":2019,"ballista-dunestalker":2019,"ballista-snowblind":2019,"basher":2026,"buccaneer":2017,"c1-spirit":2023,"c2-hercules-starlifter":2021,"c8-pisces":2019,"c8r-pisces-rescue":2022,"c8x-pisces-expedition":2019,"carrack":2019,"carrack-expedition":2020,"caterpillar":2016,"caterpillar-pirate-edition":2017,"centurion":2022,"clipper":2025,"constellation-andromeda":2015,"constellation-aquila":2017,"constellation-mk-ii-centaurus":2026,"constellation-mk-iv-phoenix-emerald":2021,"constellation-phoenix":2018,"constellation-taurus":2021,"corsair":2022,"csv-sm":2024,"cutlass-black":2014,"cutlass-blue":2020,"cutlass-red":2020,"cutlass-steel":2022,"cutter":2022,"cutter-rambler":2023,"cutter-scout":2023,"cyclone":2018,"cyclone-aa":2018,"cyclone-mt":2021,"cyclone-rc":2018,"cyclone-rn":2018,"cyclone-tr":2018,"defender":2019,"dragonfly":2017,"dragonfly-star-kitten":2021,"dragonfly-yellowjacket":2017,"eclipse":2018,"f7a-mk-ii":2024,"f7c-hornet-wildfire-mk-i":2016,"f7c-m-hornet-heartseeker-mk-ii":2025,"f7c-m-super-hornet-heartseeker-mk-i":2019,"f8c-lightning":2023,"f8c-lightning-executive-edition":2023,"fortune":2025,"freelancer":2016,"freelancer-dur":2018,"freelancer-max":2018,"freelancer-mis":2018,"fury":2023,"fury-lx":2023,"fury-mx":2023,"galaxy":2026,"gladiator":2015,"gladius":2015,"gladius-dunlevy":2025,"gladius-pirate":2019,"gladius-valiant":2016,"golem":2025,"golem-ox":2025,"guardian":2024,"guardian-mx":2025,"guardian-qi":2024,"hammerhead":2018,"hawk":2018,"herald":2016,"hermes":2026,"hornet-f7a":2024,"hornet-f7c":2014,"hornet-f7c-m":2014,"hornet-f7c-m-mk-ii":2025,"hornet-f7c-mk-ii":2024,"hornet-f7c-r":2014,"hornet-f7c-r-mk-ii":2024,"hornet-f7c-s":2014,"hornet-f7c-s-mk-ii":2024,"hoverquad":2022,"hull-a":2022,"hull-b":2026,"hull-c":2023,"hurricane":2018,"hyon":2026,"idris-m":2025,"idris-p":2025,"intrepid":2024,"ironclad":2026,"ironclad-assault":2026,"khartu-al":2018,"l-21-wolf":2025,"l-22-alpha-wolf":2025,"liberator":2026,"lynx":2023,"m2-hercules-starlifter":2021,"m50":2014,"m80":2026,"mantis":2019,"marauder":2026,"mdc":2025,"mercury-star-runner":2020,"meteor":2025,"mole":2019,"mole-carbon-edition":2019,"mole-talus-edition":2019,"moth":2026,"mpuv-cargo":2016,"mpuv-personnel":2016,"mpuv-tractor":2024,"mtc":2025,"mule":2022,"mustang-alpha":2014,"mustang-alpha-vindicator":2018,"mustang-beta":2014,"mustang-delta":2014,"mustang-gamma":2014,"mustang-omega":2014,"nomad":2020,"nova":2021,"nox":2018,"nox-kue":2018,"p-52-merlin":2015,"p-72-archimedes":2019,"p-72-archimedes-emerald":2021,"paladin":2025,"perseus":2025,"pitbull":2026,"polaris":2024,"prospector":2017,"prowler":2020,"prowler-utility":2025,"ptv":2013,"pulse":2024,"pulse-lx":2024,"raft":2021,"railen":2026,"razor":2018,"razor-ex":2018,"razor-lx":2018,"redeemer":2021,"reliant-kore":2016,"reliant-mako":2019,"reliant-sen":2019,"reliant-tana":2019,"retaliator":2016,"roc":2020,"roc-ds":2021,"s65-stingray":2026,"sabre":2016,"sabre-comet":2016,"sabre-firebird":2024,"sabre-peregrine":2024,"sabre-raven":2017,"salvation":2025,"san-tok-yai":2023,"scorpius":2022,"scorpius-antares":2023,"shiv":2025,"skylark":2026,"spartan":2021,"srv":2023,"starfarer":2016,"starfarer-gemini":2016,"starlancer-max":2024,"starlancer-tac":2025,"starlite":2026,"storm":2023,"storm-aa":2023,"stv":2022,"syulen":2023,"talon":2020,"talon-shrike":2020,"terrapin":2018,"terrapin-medic":2024,"tiburon":2026,"tylui":2026,"ursa":2017,"ursa-medivac":2024,"ursa-rover-fortuna":2019,"utv":2026,"valkyrie":2018,"valkyrie-liberator-edition":2018,"vanguard-harbinger":2019,"vanguard-hoplite":2016,"vanguard-sentinel":2019,"vanguard-warden":2016,"vulture":2023,"x1":2023,"x1-force":2023,"x1-velocity":2023,"zeus-mk-ii-cl":2024,"zeus-mk-ii-es":2024};
const MLOGO=new Set(["Greycat", "Mirai", "Vanduul", "Aegis", "Aopoa", "ARGO", "Banu", "CNOU", "Drake", "Esperia", "Gatac", "Crusader", "RSI", "Anvil", "Origin", "Kruger","Tumbril","MISC","Grey's Market","Wikelo","Teach's","PYAM","Alliance","Best In Show"]);
const FRV={'Mine layer':'Mouilleur de mines','Gunboat':'Canonnière','Capital ship':'Vaisseau capital','Light bomber':'Bombardier léger','Battleship':'Cuirassé','Short-range explorer':'Explorateur courte portée','Boat':'Bateau','Street cleaning':'Nettoyage des rues','Player trading':'Commerce entre joueurs','Base building':'Construction de bases','Spacecraft':'Vaisseau spatial','Ground vehicle':'Véhicule terrestre','Grav-lev vehicle':'Véhicule à lévitation','Vehicle':'Véhicule',
'Combat':'Combat','Competition':'Compétition','Exploration':'Exploration','Ground':'Terrestre','Industrial':'Industriel','Multi-role':'Polyvalent','Support':'Soutien','Transport':'Transport',
'Anti-air':'Anti-aérien','Anti-vehicle':'Anti-véhicule','Boarding vessel':'Vaisseau d’abordage','Bomber':'Bombardier','Capital':'Capital','Cargo':'Cargo','Carrier':'Porte-vaisseaux','Carrier (flagship)':'Porte-vaisseaux (vaisseau amiral)','Comms ship':'Vaisseau de communication','Construction':'Construction','Corvette':'Corvette','Crafting':'Artisanat','Cruiser':'Croiseur','Destroyer':'Destroyer','Dropship':'Vaisseau de débarquement','Escort carrier':'Porte-vaisseaux d’escorte','Escort carrier (capital)':'Porte-vaisseaux d’escorte (capital)','Expedition':'Expédition','Explorer':'Explorateur','Fabrication':'Fabrication','Fighter':'Chasseur','Fighter-bomber':'Chasseur-bombardier','Frigate':'Frégate','Generalist':'Généraliste','Ground construction':'Construction au sol','Gunship':'Canonnière','Heavy bomber':'Bombardier lourd','Heavy cruiser (capital)':'Croiseur lourd (capital)','Heavy dropship':'Vaisseau de débarquement lourd','Heavy fighter':'Chasseur lourd','Heavy fighter (UEE Navy)':'Chasseur lourd (UEE Navy)','Heavy freight':'Fret lourd','Heavy gunship':'Canonnière lourde','Heavy lifter':'Transporteur lourd','Heavy refueling':'Ravitaillement lourd','Heavy salvage':'Récupération lourde','Heavy tank':'Char lourd','Intelligence':'Renseignement','Interceptor':'Intercepteur','Interdiction':'Interdiction','Interdictor':'Intercepteur-interdicteur','Light carrier':'Porte-vaisseaux léger','Light fighter':'Chasseur léger','Light fighter (carrier-based)':'Chasseur léger (embarqué)','Light freight':'Fret léger','Light mining':'Minage léger','Light refueling':'Ravitaillement léger','Light salvage':'Récupération légère','Light science':'Science légère','Light tank':'Char léger','Luxury touring':'Tourisme de luxe','Luxury transport':'Transport de luxe','Medical':'Médical','Medium':'Moyen','Medium cargo':'Cargo moyen','Medium data':'Données moyennes','Medium fighter':'Chasseur moyen','Medium freight':'Fret moyen','Medium refuel':'Ravitaillement moyen','Medium repair':'Réparation moyenne','Medium salvage':'Récupération moyenne','Mining':'Minage','Mining (medium)':'Minage (moyen)','Mining / salvage':'Minage / récupération','Missile carrier':'Porte-missiles','Modular':'Modulaire','Modular gunship':'Canonnière modulaire','Passenger':'Passagers','Pathfinder':'Éclaireur','Prospecting':'Prospection','Racing':'Course','Recon':'Reconnaissance','Reconnaissance':'Reconnaissance','Recovery':'Récupération','Refinery ship':'Vaisseau-raffinerie','Refining':'Raffinage','Reporting':'Reportage','Salvaging':'Récupération','Snub':'Snub','Snub carrier':'Porte-snubs','Snub fighter':'Chasseur snub','Starter':'Débutant','Stealth bomber':'Bombardier furtif','Stealth fighter':'Chasseur furtif','Touring':'Tourisme','Transporter':'Transporteur','Combat power suit':'Exosquelette de combat','Combat power suit (Wikelo retrofit)':'Exosquelette de combat (modifié par Wikelo)',
'Small':'Petit','Large':'Grand','Medium (S3)':'Moyen (S3)',
'Always available':'Toujours disponible','Time-limited sales':'Ventes à durée limitée','Reward - Not available for sale':'Récompense - non disponible à la vente','Quantity-limited sales':'Ventes en quantité limitée','Not available for sale':'Non disponible à la vente','Limited: Store Bundle only':'Limité : uniquement en pack boutique','Retired':'Retiré','Limited edition (Retired)':'Édition limitée (retirée)','Limited edition*':'Édition limitée*','Limited availability*':'Disponibilité limitée*','Retiring':'Bientôt retiré','Limited edition (Reward)':'Édition limitée (récompense)','Limited edition (No longer available)':'Édition limitée (plus disponible)','(No longer available)':'(Plus disponible)','Limited (Reward)':'Limité (récompense)','Limited: Reward purchase token':'Limité : jeton d’achat en récompense','Not available':'Non disponible','Limited edition':'Édition limitée','Out of production*':'Plus produit*','Out of production':'Plus produit','Limited: Promotion only*':'Limité : promotion uniquement*','Not on sale yet':'Pas encore en vente','Referral reward':'Récompense de parrainage','Promotion-only':'Promotion uniquement',
'Time limited':'Durée limitée','Time-limited':'Durée limitée','Time & Quantity limited':'Durée et quantité limitées','Limited':'Limité','Time-limited + Warbond':'Durée limitée + Warbond',
'Concept sale':'Vente concept','Concept Sale':'Vente concept','Concept':'Concept','Flyable sale':'Vente pilotable','Flyable':'Pilotable','Flight-ready sale':'Vente pilotable','Kickstarter final day addon':'Option du dernier jour Kickstarter','Caterpillar 72 hours flash sale':'Vente flash de 72 h du Caterpillar','2948 Anniversary Special':'Spécial anniversaire 2948','Alpha 3.9.0 flight-ready promotion sale':'Promotion de sortie pilotable Alpha 3.9.0','2017 Defender sale':'Vente Defender 2017','2016 holiday sale':'Vente des fêtes 2016',
'No':'Non','Yes':'Oui'};
const frv=v=>{if(lang!=='fr'||v==null)return v;const s=String(v);if(FRV[s])return FRV[s];
  if(s.includes(' / '))return s.split(' / ').map(frv).join(' / ');
  let m=s.match(/^(Snub|Small|Medium|Large|Capital|Vehicle) \((S\d+)\)$/);if(m)return ({Snub:'Snub',Small:'Petit',Medium:'Moyen',Large:'Grand',Capital:'Capital',Vehicle:'Véhicule'})[m[1]]+' ('+m[2]+')';
  return s.replace(/\(was /g,'(avant ').replace(/(\d+) ?[Yy]ears?\b/g,'$1 ans').replace(/(\d+) ?[Mm]onths?\b/g,'$1 mois').replace(/^(\d{4}) [Aa]nniversary sale$/,'Vente anniversaire $1').replace(/\bAlien Week\b/,'Alien Week').replace(/Warbond - /g,'Warbond : ')};
const tlText=t=>lang==='fr'&&t.textFr?t.textFr:t.text;
const mlg=m=>MLOGO.has(m)?'<i class="ml ml-'+m.replace(/[^A-Za-z]/g,'')+'" title="'+esc(m)+'"></i>':'';
const EDK={'Wikelo':'Wikelo',"Teach's":"Teach's",'PYAM':'PYAM','Alliance (Battaglia)':'Alliance','Best In Show':'Best In Show'};
const edK=s=>EDK[s.edition]||'';const isWk=s=>!!edK(s);
const mlgS=s=>{const m=mfrOf(s);return (MLOGO.has(m)?mlg(m):esc(m||''))+(edK(s)?mlg(edK(s)):'')};
const ryOf=s=>s.ry||RELY[s.id]||'';
const RANK={unreleased:0,paused:1,indev:2,v10:3,anticipated:4,released:5,sq42:6,lore:7,nofly:8},OFF=new Set(['lore','nofly']);
const LBL={get released(){return tr('released')},get anticipated(){return tr('anticipated')},get v10(){return tr('v10')},get unreleased(){return tr('unreleased')},get sq42(){return tr('sq42')},get indev(){return tr('indev')},get paused(){return tr('paused')},get lore(){return tr('lore')},get nofly(){return tr('nofly')}};
let full=false,unused=[],ships=[],filter='all',q='',db=null,assets=null,canWrite=false,editing=null,pendingImg=undefined,pendingHi=undefined,delArm=false;
let snap=window.SNAP||null;
const hasSnap=!!(snap&&Array.isArray(snap.ships)&&snap.ships.length);
const PH='<svg class="ph" viewBox="0 0 64 40" fill="none" stroke="#8d9bb4" stroke-width="2"><path d="M4 22 L30 12 L60 20 L30 28 Z M30 12 L26 4 M30 28 L26 36"/></svg>';

const picT=s=>{const p=s.img&&snap&&snap.files&&snap.files[s.img],m=p&&/^images\/ships\/([^\/]+)$/.exec(p);return m?'<img alt="" loading="lazy" decoding="async" src="'+esc(encodeURI('images/ships/thumb/'+m[1]))+'" data-full="'+esc(blobURL(s.img))+'">':pic(s)};
document.addEventListener('error',e=>{const i=e.target;if(i&&i.dataset&&i.dataset.full){const f=i.dataset.full;delete i.dataset.full;i.src=f}},true);
function pic(s){
  if(s.img && typeof s.img==='string') return '<img alt="" loading="lazy" src="'+esc(blobURL(s.img))+'">';
  return PH;
}
function stOf(s){return RANK[s.status]!==undefined?s.status:'unreleased'}


const ZO={indev:0,anticipated:1,paused:2,unreleased:3,v10:4};
const MORD=['RSI','Aegis','Anvil','ARGO','Greycat','Vanduul',"Grey's Market","Xi'an"];
const MOI=s=>{const m=mfrOf(s);if(!m)return 999;const i=MORD.indexOf(m);return i<0?99:i};
const STG=[['design','Design brief','Design brief','plan','Role, gameplay and size are defined in a design brief, then reviewed and approved.','Le rôle, le gameplay et la taille sont définis dans un design brief, puis relus et validés.'],
['concept','Concept art','Concept art','plan','Concept passes and refinement until a final concept is approved and the ship is sent to production.','Plusieurs passes de concept art affinées jusqu’à un concept final validé, avant l’envoi du vaisseau en production.'],
['whitebox','Whitebox','Whitebox','build','The ship is blocked out with simple shapes and reused kits: layout, flow, cockpit entry and basic function in-engine.','Le vaisseau est bloqué avec des formes simples et des kits réutilisés : layout, circulation, accès au cockpit et fonctions de base en jeu.'],
['wbreview','Whitebox review','Whitebox review','build','Gate review: the whitebox is checked by design, art and leads before moving on.','Gate review : le whitebox est contrôlé par le design, l’art et les leads avant de continuer.'],
['greybox','Greybox','Greybox','build','Real modelling and surfacing of the exterior and hero rooms, modules and weapons, first animation, UI and lighting passes.','Vraie modélisation de l’extérieur et des hero rooms, modules et armes, premières passes d’animation, d’UI et de lighting.'],
['gbreview','Greybox review','Greybox review','build','Gate review: the greybox must be complete and approved before final art starts.','Gate review : le greybox doit être terminé et validé avant le final art.'],
['lod0','LOD0 · final art','LOD0 · final art','art','Final modelling, materials, detailing and lighting at full quality (LOD0), with weekly reviews.','Modélisation finale, materials, détails et lighting en pleine qualité (LOD0), avec des reviews hebdomadaires.'],
['downstream','Paints, UI, VFX & audio','Paints, UI, VFX & audio','finish','Downstream teams do their passes: paints and liveries, UI screens, effects, audio and tech art.','Les équipes downstream font leurs passes : paints et livrées, écrans d’UI, VFX, audio et tech art.'],
['qa','Damage, LODs & QA','Damage, LODs & QA','finish','Damage states and lower LODs, QA and tech testing, bug fixing and the final review or playtest.','Damage states et LODs inférieurs, tests QA et tech, bug fixing et final review ou playtest.'],
['released','Released','Sorti','rel','Flight ready in the game (often first on the PTU) and usually on sale.','Flight ready en jeu (souvent d’abord sur le PTU) et généralement mis en vente.']];
const PGRP=[['plan','Planning','Préparation'],['build','Build','Construction'],['art','Art','Art'],['finish','Finishing','Finitions'],['rel','Live','En jeu']];
const LEGST={kickoff:'design',preprod:'concept',wbgate:'wbreview',gbgate:'gbreview',finalart:'lod0',flightprep:'lod0',postflight:'downstream',polish:'qa',complete:'released'};
const stK=k=>LEGST[k]||k;
const SI=k=>STG.findIndex(x=>x[0]===stK(k));
const LASTST=STG.length-1;
const stgL=i=>STG[i][lang==='fr'?2:1];
const stgD=i=>STG[i][lang==='fr'?5:4];
const GATEAT={};


function allShips(){return ships}
let BLMO=[],BLERR=false;
function blSince(s){if(s.since)return{d:s.since,ap:false};const T=(s.wiki&&Array.isArray(s.wiki.timeline)?s.wiki.timeline:[]).map(t=>String(t.date||'')).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)).sort();if(T.length)return{d:T[0],ap:false};return s.year?{d:s.year+'-01-01',ap:true}:null}
function blAge(d){const a=new Date(d+'T00:00:00'),n=new Date();let y=n.getFullYear()-a.getFullYear(),m=n.getMonth()-a.getMonth(),dd=n.getDate()-a.getDate();if(dd<0){m--;dd+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(m<0){y--;m+=12}return[y,m,dd]}
let BLD={};fetch('data/backlog.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(!j)throw 0;BLD=j.ships||{};BLMO=Array.isArray(j.months)?j.months:[]}).catch(()=>{BLERR=true}).then(()=>{if(view==='bl')renderBL()});
function blRow(e,fr){const s=(typeof ships!=='undefined'?ships:[]).find(x=>x.id===e.id)||{id:e.id,name:e.name,year:e.y,status:e.st};const D=BLD[e.id]||{};
 const rel=(fr&&D.release_fr)||D.release||s.blRel||(typeof patchOf==='function'?patchOf(s):'')||(s.eta?(fr?'Prévue en ':'Expected in ')+s.eta:'')||(fr?'Pas encore annoncée':'Not announced yet');
 const fmt=d=>{const dt=new Date(d+'T00:00:00');return isNaN(dt)?d:dt.toLocaleDateString(fr?'fr-FR':'en-US',{year:'numeric',month:'long',day:'numeric'})};
 const si=D.first_date?{d:D.first_date,ap:false}:blSince(s);let sinceH='—';if(si){const dt=new Date(si.d+'T00:00:00');const ds=si.ap?String(dt.getFullYear()):fmt(si.d);const [y,m,d]=blAge(si.d);const pl=(n,a,b)=>n+' '+(n===1?a:b);
   const age=fr?[pl(y,'an','ans'),pl(m,'mois','mois'),pl(d,'jour','jours')].join(', '):[pl(y,'year','years'),pl(m,'month','months'),pl(d,'day','days')].join(', ');sinceH='<b>'+esc(ds)+'</b><span class="blage">'+esc((si.ap?(fr?'environ ':'about '):'')+age)+'</span>'}
 const FT={Shown:['First shown','Montré pour la première fois'],Teased:['First teased','Teasé pour la première fois'],Sold:['First sold','Mis en vente pour la première fois']}[D.first_type||'Shown']||['First shown','Montré pour la première fois'];
 const sold=D.sold!==undefined?!!D.sold:!!(s.wiki&&s.wiki.current&&(s.wiki.current.standalone||s.wiki.current.warbond));
 const pr=(u,c)=>[u?'$'+esc(u)+' <small>'+esc(fr?'warbond':'warbond')+'</small>':'',c?'$'+esc(c)+' <small>'+esc('store credit')+'</small>':''].filter(Boolean).join(' · ');
 let soldH='<p><b class="'+(sold?'bly':'bln0')+'">'+esc(sold?(fr?'Oui':'Yes'):(fr?'Non':'No'))+'</b></p>';
 if(sold){const a=pr(D.concept_price_usd,D.concept_price_credit),b=pr(D.current_price_usd,D.current_price_credit);
   if(a)soldH+='<p class="blpr"><span>'+esc(fr?'Prix concept':'Concept price')+(D.concept_price_date?' · '+esc(fmt(D.concept_price_date)):'')+'</span>'+a+'</p>';
   if(b)soldH+='<p class="blpr"><span>'+esc(fr?'Prix actuel':'Current price')+(D.current_price_date?' · '+esc((fr?'depuis le ':'since ')+fmt(D.current_price_date)):'')+'</span>'+b+'</p>'}
 const bTitle=(fr&&D.blocker_fr)||D.blocker,bCause=(fr&&D.blocker_cause_fr)||D.blocker_cause;const blk=bTitle?'<div class="blf"><h5>'+esc(fr?'Fonctionnalité / problème bloquant':'Blocking feature / issue')+'</h5><p><b>'+esc(bTitle)+'</b></p>'+(bCause?'<p class="blcause">'+esc(bCause)+'</p>':'')+'</div>':'';
 const T=(Array.isArray(D.news)&&D.news.length)?D.news.map(n=>({date:n.date,text:n.text,textFr:n.text_fr})):(s.wiki&&Array.isArray(s.wiki.timeline)?s.wiki.timeline:[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,3);
 const news=T.length?'<ul class="blnews">'+T.map(t=>'<li><time>'+esc(t.date||'')+'</time><p>'+esc((fr&&t.textFr)||t.text||'')+'</p></li>').join('')+'</ul>':'<p class="small">'+esc(fr?'Pas encore de nouvelles.':'No news yet.')+'</p>';
 return '<div class="blrow"><button type="button" class="blcard" data-blship="'+esc(s.id)+'"><div class="pic">'+picT(s)+'</div>'+(typeof mfrOf==='function'&&mfrOf(s)?'<div class="mk">'+mlgS(s)+'</div>':'')+'<div class="nm">'+esc(s.name)+'</div></button>'+
  '<div class="blinfo"><div class="blcol"><div class="blf"><h5>'+esc(fr?'Date de sortie prévue':'Scheduled release date')+'</h5><p><b>'+esc(rel)+'</b></p></div><div class="blf"><h5>'+esc(FT[fr?1:0])+'</h5><p>'+sinceH+'</p></div></div>'+
  '<div class="blcol"><div class="blf"><h5>'+esc(fr?'En vente':'Being sold')+'</h5>'+soldH+'</div>'+blk+'</div>'+
  '<div class="blf bln"><h5>'+esc(fr?'Dernières nouvelles':'Latest news')+'</h5>'+news+'</div></div></div>'}
function renderBL(){const el=document.getElementById('backlog');if(!el)return;const OPEN=new Set([...el.querySelectorAll('details[data-k][open]')].map(d=>d.dataset.k));const fr=lang==='fr',op=k=>' data-k="'+esc(k)+'"'+(OPEN.has(k)?' open':'');
 const ML=m=>{const [y,mo]=String(m).split('-').map(Number);return new Date(y,mo-1,1).toLocaleDateString(fr?'fr-FR':'en-GB',{month:'long',year:'numeric'}).replace(/^./,c=>c.toUpperCase())};
 const CAT=[['in_dev',fr?'En dev':'In Dev','var(--dev)'],['paused',fr?'Dev en pause':'Dev Paused','var(--pau)'],['concept',fr?'En concept':'In Concept','var(--con)']];
 const ship=id=>{const s=ships.find(x=>x.id===id);return{id,name:s?s.name:((BLD[id]||{}).name||id),y:s?s.year:''}};
 const list=(b,k)=>((b.ships||{})[k]||[]).map(ship).sort((a,c)=>(a.y||0)-(c.y||0)||a.name.localeCompare(c.name));
 const month=b=>{const t=Number(b.total)||0,r=Number(b.released)||0,u=Math.max(0,t-r),p=t?Math.round(r*100/t):0;
  return{head:'<span class="blmt">'+esc(ML(b.month))+'</span><span class="blst"><span><b>'+t+'</b> '+(fr?'vaisseaux au total':'ships in total')+'</span><span class="r"><b>'+r+'</b> '+(fr?'sortis':'released')+' ('+p+'%)</span><span class="u"><b>'+u+'</b> '+(fr?'non sortis':'not released')+' ('+(t?100-p:0)+'%)</span></span><em class="blarr" aria-hidden="true"></em><span class="blbar" aria-hidden="true"><i style="width:'+p+'%"></i></span>',
   pic:b.original||b.image?'<a class="blimg" href="'+esc(b.original||b.image)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+esc(b.image||b.original)+'" alt="'+esc((fr?'Suivi du backlog – ':'Backlog tracker – ')+ML(b.month))+'"></a><a class="btn bldl" href="'+esc(b.original||b.image)+'" download="Star Citizen\'s Ship Backlog Tracker - '+esc(ML(b.month))+'.'+esc(String(b.original||b.image).split('.').pop())+'">⭳ '+(fr?'Télécharger l’original':'Download original')+(b.original_size?' ('+esc(b.original_size)+')':'')+'</a>':''}};
 const M=BLMO.slice().sort((a,b)=>String(b.month).localeCompare(String(a.month))),ready=M.filter(b=>Number(b.total)>0),cur=ready[0],old=ready.slice(1),soon=M.filter(b=>!(Number(b.total)>0)&&(!cur||String(b.month)>String(cur.month)));
 let h='<div class="blh"><h2>'+(fr?'Suivi du backlog':'Backlog tracker')+'</h2><p class="small">'+(fr?'Chaque mois, l’image des vaisseaux annoncés mais pas encore sortis.':'Every month, a picture of the ships that are announced but not released yet.')+'</p></div>';
 if(!cur){el.innerHTML=h+'<p class="small">'+(BLERR?(fr?'Impossible de charger le backlog. Rechargez la page.':'Could not load the backlog. Reload the page.'):(fr?'Chargement…':'Loading…'))+'</p>';return}
 const c=month(cur);
 h+=soon.map(b=>'<div class="blsoon"><span class="blmt">'+esc(ML(b.month))+'</span><span>'+(fr?'Bientôt disponible':'Coming soon')+'</span></div>').join('')+'<details class="blmo"'+op('m'+cur.month)+'><summary>'+c.head+'</summary><div class="blmb">'+c.pic+'</div></details>'+
  '<div class="blgs">'+CAT.map(([k,n,col])=>{const G=list(cur,k);return G.length?'<details class="blcat"'+op('c'+k)+' style="--bc:'+col+'"><summary><i></i><span>'+n+'</span><b>'+G.length+'</b><em class="blarr" aria-hidden="true"></em></summary><div class="blrows">'+G.map(e=>blRow(e,fr)).join('')+'</div></details>':''}).join('')+'</div>'+
  '<details class="blprev"'+op('prev')+'><summary><span>'+(fr?'Mois précédents':'Previous months')+'</span><b>'+old.length+'</b><em class="blarr" aria-hidden="true"></em></summary><div class="blmb">'+
  (old.length?old.map(b=>{const m=month(b);return '<details class="blmo"'+op('m'+b.month)+'><summary>'+m.head+'</summary><div class="blmb">'+m.pic+CAT.map(([k,n,col])=>{const G=list(b,k);return G.length?'<div class="bloldc" style="--bc:'+col+'"><h4><i></i>'+n+' <b>'+G.length+'</b></h4><p>'+G.map(e=>'<button type="button" data-blship="'+esc(e.id)+'">'+esc(e.name)+'</button>').join('')+'</p></div>':''}).join('')+'</div></details>'}).join(''):'<p class="small">'+(fr?'Les mois précédents apparaîtront ici.':'Previous months will show up here.')+'</p>')+'</div></details>';
 el.innerHTML=h}
document.addEventListener('click',e=>{const b=e.target.closest('[data-blship]');if(!b)return;const s=(typeof ships!=='undefined'?ships:[]).find(x=>x.id===b.dataset.blship);if(s)openView(s)});

let view='list';try{const v0=localStorage.getItem('sct-view');if(v0==='pipe'||v0==='bl')view=v0}catch{}
function setView(v){view=v;document.body.classList.toggle('pv',v==='pipe');document.body.classList.toggle('bv',v==='bl');if(v==='bl')renderBL();document.querySelectorAll('.views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));try{localStorage.setItem('sct-view',v)}catch{}}
document.querySelector('.views').addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(b)setView(b.dataset.view)});
setView(view);
function pbx(s,r,c,cls){
  const m=mfrOf(s),note=s.pipeNote||(stOf(s)==='anticipated'&&s.eta?'('+s.eta+')':''),i=SI(s.stage),g=i>=0?STG[i][3]:'';
  const hold=s.mia&&!cls.includes('old')&&r?'<b class="gt gt-hold">⏸ '+(lang==='fr'?'En pause':'On hold')+'</b>':'';
  const gate=!cls.includes('old')&&s.gate&&!s.mia?'<b class="gt gt-'+(s.gate==='passed'?'ok':'wait')+'">'+(s.gate==='passed'?'✓ '+'Gate passed':'◆ '+'Gate review')+'</b>':'';
  return '<div class="bx '+cls+(g?' g-'+g:'')+'" tabindex="0" role="button" data-id="'+esc(s.id)+'"'+(r?' style="grid-row:'+r+';grid-column:'+c+'"':'')+'>'+(s.stageNew&&!cls.includes('old')?'<b class="nw">'+(lang==='fr'?'NOUVEAU':'NEW')+'</b>':'')+(m?'<small>'+esc(m)+'</small>':'')+'<span>'+esc(s.name)+'</span>'+(note&&!cls.includes('old')?'<em>'+esc(note)+'</em>':'')+hold+gate+(s.pipeAt&&!cls.includes('old')?'<i class="pat">'+esc((lang==='fr'?'Dernières nouvelles : ':'Last news: ')+s.pipeAt)+'</i>':'')+'</div>';
}
function renderPipe(){
  const A=allShips(),srt=(a,b)=>SI(b.stage)-SI(a.stage)||String(a.name).localeCompare(b.name),live=[...A.filter(s=>SI(s.stage)>=0&&!s.mia).sort(srt),...A.filter(s=>SI(s.stage)>=0&&s.mia).sort(srt)];
  const mia=A.filter(s=>s.mia&&SI(s.stage)<0),nost=A.filter(s=>!s.mia&&SI(s.stage)<0&&stOf(s)!=='released'&&stOf(s)!=='sq42'&&!OFF.has(stOf(s)));
  let h='<div class="pwrap"><h2>'+esc(tr('ptitle'))+'</h2><p class="small">'+esc(tr('psub',live.filter(s=>SI(s.stage)!==LASTST).length+mia.length+nost.length))+'</p>'+'<details class="pexp"><summary>'+esc(lang==='fr'?'Que signifient les étapes ?':'What do the stages mean?')+'</summary><div class="pexpg">'+PGRP.map(([g,en,fr])=>'<div class="pexc g-'+g+'"><h4>'+esc(lang==='fr'?fr:en)+'</h4>'+STG.map((x,i)=>x[3]===g?'<p><b>'+esc(stgL(i))+'</b>'+esc(stgD(i))+'</p>':'').join('')+'</div>').join('')+'</div></details>'+'<div class="pscroll"><div class="pl">';
  let col=1;for(const [g,en,fr] of PGRP){const n=STG.filter(x=>x[3]===g).length;h+='<div class="pg g-'+g+'" style="grid-row:1;grid-column:'+col+'/span '+n+'">'+esc(lang==='fr'?fr:en)+'</div>';col+=n}
  h+=STG.map((x,i)=>'<div class="sh g-'+x[3]+(/review$/.test(x[0])?' rv':'')+'" title="'+esc(stgD(i))+'" style="grid-row:2;grid-column:'+(i+1)+'"><span>'+esc(stgL(i))+'</span>'+(GATEAT[x[0]]?'<i class="gd" title="'+esc(lang==='fr'?'Revue de validation':'Gate review')+'">◆</i>':'')+'</div>').join('');
  live.forEach((s,k)=>{
    const r=k+3,c=SI(s.stage),p=SI(s.prevStage);let cls=c===LASTST?'ok':'';if(s.stageNew)cls+=' new';if(s.mia)cls+=' psd';
    if(p>=0&&p!==c){const lo=Math.min(p,c),hi=Math.max(p,c);h+='<div class="ln" style="grid-row:'+r+';grid-column:'+(lo+1)+'/'+(hi+2)+'"></div>'+pbx(s,r,p+1,'old');cls+=p<c?' ar':' al'}
    h+=pbx(s,r,c+1,cls);
    if(c<LASTST&&(s.stageOut||s.nextLabel))h+='<div class="out" style="grid-row:'+r+';grid-column:'+(c+2)+'"><i></i><span>'+esc(s.nextLabel||'')+'</span></div>';
  });
  h+='</div>'+(live.length?'':'<p class="note">'+esc(tr('pempty'))+'</p>')+'</div>';
  h+='<div class="pmob">'+STG.map((x,i)=>{const L=live.filter(s=>SI(s.stage)===i);if(!L.length)return '';const G=PGRP.find(g=>g[0]===x[3]);return '<section class="pmsec g-'+x[3]+'"><h3><small>'+esc(lang==='fr'?G[2]:G[1])+'</small>'+esc(stgL(i))+' <span class="small">'+L.length+'</span></h3><p>'+esc(stgD(i))+'</p><div class="bxs">'+L.map(s=>{let c=i===LASTST?'ok':'';if(s.stageNew)c+=' new';if(s.mia)c+=' psd';return pbx(s,1,1,c).replace(/ style="grid-row:1;grid-column:1"/,'').replace('</div>',(s.nextLabel&&i<LASTST?'<i class="nxt">→ '+esc(s.nextLabel)+'</i>':'')+'</div>')}).join('')+'</div></section>'}).reverse().join('')+'</div>';
  h+='<p class="plegend"><b class="gt gt-wait">◆ '+'Gate review'+'</b> '+esc(lang==='fr'?'en attente de la gate review de l’étape':'waiting for the stage’s gate review')+' &nbsp; <b class="gt gt-hold">⏸ '+(lang==='fr'?'En pause':'On hold')+'</b> '+esc(lang==='fr'?'développement en pause à cette étape':'development paused at this stage')+' &nbsp; <b class="gt gt-ok">✓ '+'Gate passed'+'</b> '+esc(lang==='fr'?'gate review réussie, passe à l’étape suivante':'review passed, moving to the next stage')+'</p>';
  if(nost.length){const ORD=['indev','v10','anticipated','unreleased','paused'];h+='<div class="pmia"><div><h3>'+esc(tr('nost'))+'</h3><p>'+esc(tr('nostsub'))+'</p></div><div>'+ORD.map(k=>{const L=nost.filter(s=>stOf(s)===k).sort((a,b)=>String(a.name).localeCompare(b.name));return L.length?'<h4 class="psub"><i class="dot d-'+k+'"></i>'+esc(k==='unreleased'?tr('concept'):LBL[k])+' <span>'+L.length+'</span></h4><div class="bxs">'+L.map(s=>pbx(s,0,0,'')).join('')+'</div>':''}).join('')+'</div></div>'}
  if(mia.length)h+='<div class="pmia"><div><h3>'+esc(tr('mia'))+'</h3><p>'+esc(tr('miasub'))+'</p></div><div class="bxs">'+mia.map(s=>pbx(s,0,0,'')).join('')+'</div></div>';
  $('pipe').innerHTML=h+'</div>';
}
$('pipe').addEventListener('click',e=>{const b=e.target.closest('.bx[data-id]');if(b){const s=allShips().find(x=>x.id===b.dataset.id);if(s)openView(s)}});
$('pipe').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('bx')){e.preventDefault();e.target.click()}});
let noSq=false;try{noSq=localStorage.getItem('sct-nosq')==='1'}catch{}
let noTL=false;try{noTL=localStorage.getItem('sct-notl')==='1'}catch{}
let showMf=false,showVa=false;try{showMf=localStorage.getItem('sct-mf')==='1';showVa=localStorage.getItem('sct-va')==='1'}catch{}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#mftog,#vatog');if(!t)return;if(t.id==='mftog')showMf=!showMf;else showVa=!showVa;try{localStorage.setItem('sct-mf',showMf?'1':'0');localStorage.setItem('sct-va',showVa?'1':'0')}catch{}render()});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#tltog')){noTL=!noTL;try{localStorage.setItem('sct-notl',noTL?'1':'0')}catch{}render()}});
/* Sort & filter panel, categories (career > role), Gold Standard */
let rt='',STF=new Set();
const rtTxt=k=>k==='straight'?(lang==='fr'?'Pilotable directement':'Straight to Flyable'):lang==='fr'?'Vendu en concept':'Sold as a concept';
const rtDef=s=>{if(s&&s.edition&&s.base&&!STF.has(s.id)){const b=ships.find(x=>x.id===s.base);if(b)return b.rtype||rtDef(b)}return s&&STF.has(s.id)?'straight':''};
const rtOf=s=>stOf(s)!=='released'?'':s.rtype||(STF?rtDef(s):'');
let goldF=false,cat='',roles=new Set(),fpOpen=false;try{goldF=localStorage.getItem('sct-gold')==='1';fpOpen=localStorage.getItem('sct-fp')==='1';if(fpOpen)showMf=true}catch{}
const goldOf=s=>{const g=s.gold&&s.gold.date?s.gold:(s.edition&&s.base?((ships.find(x=>x.id===s.base)||{}).gold):null);return g&&g.date?g:null};
const goldTxt=(g,fr)=>{const [y,m,d]=String(g.date).split('-').map(Number);const mo=m?new Date(y,m-1,1).toLocaleDateString(fr?'fr-FR':'en-GB',{month:'long'}):'';
  const o=d%10===1&&d!==11?'st':d%10===2&&d!==12?'nd':d%10===3&&d!==13?'rd':'th';
  return(fr?'Gold Standard terminé '+(d?'le '+(d===1?'1er':d)+' '+mo+' '+y:'en '+(mo?mo+' ':'')+y):'Gold Standard done '+(d?'on '+d+o+' of '+mo+' '+y:'in '+(mo?mo+' ':'')+y))+(g.patch?' · Alpha '+g.patch:'')};
const catOf=s=>String((s.specs&&s.specs.career)||'').trim()||'?';
const RALIAS={interdictor:'Interdiction',salvaging:'Salvage'};
const rolesOf=s=>{const r=String((s.specs&&s.specs.role)||'').trim();if(!r)return['?'];return[...new Set(r.split(/\s+\/\s+/).map(x=>{x=x.trim();return RALIAS[x.toLowerCase()]||x.charAt(0).toUpperCase()+x.slice(1)}))]};
const fMatch=(s,noCat)=>(!goldF||!!goldOf(s))&&(!rt||(rt==='both'?!!rtOf(s):rtOf(s)===rt))&&(noCat||((!cat||catOf(s)===cat)&&(!roles.size||rolesOf(s).some(r=>roles.has(r)))));
document.addEventListener('fpready',()=>render());
let NICK=[],RNICK={};fetch('data/search_nicknames.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.nicknames){NICK=Object.entries(j.nicknames).map(([w,a])=>[w.toLowerCase(),[].concat(a).map(x=>String(x).toLowerCase()).filter(Boolean)]);RNICK={};Object.entries(j.roles||{}).forEach(([r,a])=>RNICK[r.toLowerCase()]=[].concat(a));if(q)render()}}).catch(()=>{});
function qMatch(s,x){x=x.trim();const n=(s.name+' '+mfrOf(s)).toLowerCase();if(n.includes(x))return true;const a=NICK.filter(([w])=>n.includes(w)).flatMap(e=>e[1]);if(!a.length)return false;if(a.some(k=>k.includes(x)))return true;const p=x.split(/\s+/);return p.some(t=>a.includes(t))&&p.every(t=>a.includes(t)||n.includes(t))}
function rMatch(s,x,loose){x=x.trim();if(x.length<3)return false;const c=catOf(s),R=rolesOf(s).filter(r=>r!=='?');const T=[...R,...(c==='?'?[]:[c]),...R.flatMap(r=>RNICK[r.toLowerCase()]||[])].flatMap(t=>[t,FRV[t]||'']).filter(Boolean).map(t=>' '+t.toLowerCase().replace(/-/g,' ')+' ');x=x.replace(/-/g,' ');return T.some(t=>t.includes(' '+x+(loose?'':' ')))}
let FTX={};fetch('data/filter_texts.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(j){FTX=j;render()}}).catch(()=>{});
const ftip=o=>o?(o[lang]||o.en||''):'';
function renderFilters(L,pre){if(!$('fbtn'))return;const fr=lang==='fr',T=(a,b)=>fr?b:a,F=L.filter(s=>pre(s)&&fMatch(s,true));
  const cc={},rc={};F.forEach(s=>{const c=catOf(s);cc[c]=(cc[c]||0)+1;if(cat&&c===cat)rolesOf(s).forEach(r=>rc[r]=(rc[r]||0)+1)});if(cat&&!cc[cat])cc[cat]=0;roles.forEach(r=>{if(!rc[r])rc[r]=0});
  const unk=T('Not specified','Non précisé'),btn=(a,v,n,c,on)=>'<button type="button" class="fchip" '+a+'="'+esc(v)+'" aria-pressed="'+on+'">'+esc(n)+(c===null?'':'<b>'+c+'</b>')+'</button>';
  const sorted=o=>Object.keys(o).sort((a,b)=>(a==='?')-(b==='?')||o[b]-o[a]||a.localeCompare(b));
  $('fcat').innerHTML=btn('data-cat','',T('All','Toutes'),F.length,!cat)+sorted(cc).map(c=>btn('data-cat',c,c==='?'?unk:frv(c),cc[c],cat===c)).join('');
  $('frole').hidden=!cat;$('froleh').textContent=cat?(cat==='?'?unk:frv(cat))+' · '+T('Roles','Rôles'):'';
  $('froles').innerHTML=cat?btn('data-role','',T('All','Tous'),cc[cat],!roles.size)+sorted(rc).map(r=>btn('data-role',r,r==='?'?unk:frv(r),rc[r],roles.has(r))).join(''):'';
  {const B=L.filter(s=>pre(s)&&(!goldF||goldOf(s))&&(!cat||catOf(s)===cat)&&(!roles.size||rolesOf(s).some(r=>roles.has(r)))),c=k=>B.filter(s=>rtOf(s)===k).length;$('frt').hidden=!STF;$('fh-rt').textContent=T('How it was released','Type de sortie');$('frts').innerHTML=btn('data-rt','',T('All','Tous'),null,!rt)+btn('data-rt','concept',rtTxt('concept'),c('concept'),rt==='concept')+btn('data-rt','straight',rtTxt('straight'),c('straight'),rt==='straight')+btn('data-rt','both',T('See both but separated','Voir les deux séparément'),null,rt==='both');[['straight','straight_to_flyable'],['concept','old_concept']].forEach(([v,k])=>{const t=ftip(FTX[k]);if(t)document.querySelector('[data-rt='+v+']').dataset.tip=t})}
  const n=(rt?1:0)+(cat?1:0)+roles.size+(goldF?1:0)+(mf?1:0)+(noSq?1:0)+(noTL?1:0);
  $('fbtnt').textContent=T('Sort & filter','Trier et filtrer');$('fbtnn').textContent=n;$('fbtnn').hidden=!n;$('fclear').hidden=!n;$('fclear').textContent=T('Clear filters','Effacer les filtres');
  document.querySelectorAll('#fcat [data-cat]').forEach(b=>{const k=b.dataset.cat,t=ftip((FTX.categories||{})[k===''?'All':k==='?'?'Not specified':k]);if(t)b.dataset.tip=t});[['goldtog','gold_standard'],['vatog','ingame_variants']].forEach(([i,k])=>{const t=ftip(FTX[k]);if(t)$(i).dataset.tip=t;else delete $(i).dataset.tip});
  $('fbtn').setAttribute('aria-expanded',fpOpen);$('fpanel').hidden=!fpOpen;
  $('goldtog').setAttribute('aria-pressed',goldF);$('goldn').textContent=L.filter(s=>pre(s)&&(!cat||catOf(s)===cat)&&(!roles.size||rolesOf(s).some(r=>roles.has(r)))&&(!rt||(rt==='both'?!!rtOf(s):rtOf(s)===rt))&&goldOf(s)).length;
  document.querySelectorAll('[data-ord]').forEach(b=>{const d=b.dataset.ord==='1';b.textContent=d?T('↓ Newest first','↓ Plus récent'):T('↑ Oldest first','↑ Plus ancien');b.setAttribute('aria-pressed',d===yDesc);b.closest('.ordby').hidden=noTL});
  [T('General status','Statut général'),T('Detailed status','Statut détaillé'),T('Others','Autres')].forEach((t,i)=>{const h=$('cgt'+i);if(h)h.textContent=t});
  $('fh-sort').textContent=T('Sort by','Trier par');$('fh-show').textContent=T('Show','Affichage');$('fh-cat').textContent=T('Category','Catégorie');
  document.body.classList.toggle('goldf',goldF)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ord]');if(!b)return;yDesc=b.dataset.ord==='1';try{localStorage.setItem('sct-yd',yDesc?'1':'0')}catch{}render()});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#fbtn,#fclear,#goldtog,[data-rt],[data-cat],[data-role]');if(!t)return;
  if(t.id==='fbtn'){fpOpen=!fpOpen;if(fpOpen)showMf=true}
  else if(t.id==='goldtog')goldF=!goldF;
  else if(t.dataset.rt!==undefined){rt=rt===t.dataset.rt?'':t.dataset.rt;if(rt&&filter!=='all'&&filter!=='released')filter='released'}
  else if(t.id==='fclear'){rt='';cat='';roles.clear();goldF=false;mf='';noSq=false;noTL=false;try{localStorage.setItem('sct-nosq','0');localStorage.setItem('sct-notl','0')}catch{}}
  else if(t.dataset.cat!==undefined){cat=cat===t.dataset.cat?'':t.dataset.cat;roles.clear()}
  else if(t.dataset.role)roles.has(t.dataset.role)?roles.delete(t.dataset.role):roles.add(t.dataset.role);
  else roles.clear();
  try{localStorage.setItem('sct-fp',fpOpen?'1':'0');localStorage.setItem('sct-gold',goldF?'1':'0')}catch{}
  const a=t.dataset.rt!==undefined?['data-rt',t.dataset.rt]:t.dataset.cat!==undefined?['data-cat',t.dataset.cat]:t.dataset.role!==undefined?['data-role',t.dataset.role]:null;render();
  if(a){const b=[...document.querySelectorAll('['+a[0]+']')].find(x=>x.getAttribute(a[0])===a[1]);if(b)b.focus({preventScroll:true})}});
function render(){try{if(typeof view!=='undefined'&&view==='bl')setTimeout(renderBL,0)}catch{}
  if(noSq&&filter==='sq42')filter='all';document.body.classList.toggle('nosq',noSq);
  if(!showVa&&mf&&Object.values(EDK).includes(mf))mf='';
  const every=allShips().filter(s=>!s.pipeOnly&&!(noSq&&stOf(s)==='sq42')&&(showVa||!s.edition)),lores=every.filter(s=>stOf(s)==='lore'),nofs=every.filter(s=>stOf(s)==='nofly'),ships=every.filter(s=>!OFF.has(stOf(s))),vis=filter==='lore'?lores:filter==='nofly'?nofs:filter==='all'&&q.trim()?every:ships;
  {const t=document.getElementById('tltog');if(t){t.setAttribute('aria-pressed',noTL);document.getElementById('tltogt').textContent=lang==='fr'?(noTL?'Chronologie masquée':'Masquer la chronologie'):(noTL?'Timeline hidden':'Hide timeline');t.title=lang==='fr'?'Afficher tous les vaisseaux sans les années, triés par constructeur puis par nom':'Show all ships without the years, sorted by manufacturer then name'}const sb=document.querySelector('.sortby');if(sb)sb.hidden=noTL;document.body.classList.toggle('notl',noTL)}
  {const b=document.getElementById('sqtog');if(b){b.setAttribute('aria-pressed',noSq);document.getElementById('sqtogt').textContent=lang==='fr'?(noSq?'SQ42 masqués':'Masquer SQ42'):(noSq?'SQ42 hidden':'Hide SQ42');b.title=lang==='fr'?'Afficher uniquement les vaisseaux de Star Citizen':'Show only Star Citizen ships'}
   {const dd=document.getElementById('disc');if(dd)dd.textContent=DISC[lang==='fr'?'fr':'en'];const cc=document.getElementById('cred');if(cc)cc.textContent=lang==='fr'?'Réalisé par Angtom – Propulsé par les Sherman Breaker Tools':'Made by Angtom – Powered by the Sherman Breaker Tools'}
  {const pb=document.getElementById('postert');if(pb){pb.textContent=lang==='fr'?'Créer une fiche vaisseaux d’une page':'Create a one-page ship sheet';$('psth').textContent=lang==='fr'?'Fiche vaisseaux d’une page':'One-page ship sheet';$('pstdl').textContent=lang==='fr'?'Télécharger le PNG':'Download PNG'}}
   const c=document.querySelector('.chip[data-f=sq42]');if(c)c.hidden=noSq;document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===filter))}
  const cnt={released:0,anticipated:0,v10:0,unreleased:0,indev:0,paused:0,sq42:0};
  ships.forEach(s=>cnt[stOf(s)]++);
  const all=ships.length;
  const pct=all?Math.round(cnt.released/all*100):0;
  $('stats').innerHTML=
    '<div class="stat"><div class="big">'+all+'</div><span>'+tr('total')+'</span></div>'+
    '<div class="stat r"><div class="big">'+cnt.released+'</div><span>'+tr('relpct')+' · '+pct+(lang==='fr'?' %':'%')+'</span></div>'+
    '<div class="stat u"><div class="big">'+(cnt.unreleased+cnt.indev+cnt.paused+cnt.v10+cnt.anticipated+cnt.sq42)+'</div><span>'+tr('notrel')+'</span></div>'+
    '<div class="stat d"><div class="big">'+cnt.indev+'</div><span>'+tr('indevn')+'</span></div>'+
    '<div class="stat a"><div class="big">'+cnt.anticipated+'</div><span>'+tr('antn')+'</span></div>'+
    '<div class="stat p"><div class="big">'+cnt.paused+'</div><span>'+tr('pausedn')+'</span></div>'+
    '<div class="stat c"><div class="big">'+cnt.unreleased+'</div><span>'+tr('conceptn')+'</span></div>'+
    '<div class="stat v"><div class="big">'+cnt.v10+'</div><span>'+tr('v10n')+'</span></div>'+
    '<div class="stat s"><i class="sqi"></i><div><div class="big">'+cnt.sq42+'</div><span>'+tr('sq42n')+'</span></div></div>'+
    '<div class="stat l"><div class="big">'+lores.length+'</div><span>'+tr('loren')+'</span></div><div class="stat n"><div class="big">'+nofs.length+'</div><span>'+tr('noflyn')+'</span></div>';
  $('meter').innerHTML=(()=>{const T=all;if(!T)return '';return [['released','--rel'],['anticipated','--ant'],['indev','--dev'],['paused','--pau'],['unreleased','--con'],['v10','--v10'],['sq42','--sq']].filter(([k])=>cnt[k]).sort((x,y)=>cnt[y[0]]-cnt[x[0]]).map(([k,c])=>cnt[k]?'<i data-mt="'+esc((k==='unreleased'?tr('concept'):LBL[k])+' · '+cnt[k]+' · '+(Math.round(cnt[k]/T*1000)/10).toLocaleString(lang==='fr'?'fr-FR':'en-US')+(lang==='fr'?' %':'%'))+'" style="width:'+(cnt[k]/T*100)+'%;background:var('+c+')"></i>':'').join('')})();
  const mc={};vis.forEach(s=>{const m=mfrOf(s)||'?';mc[m]=(mc[m]||0)+1;if(edK(s))mc[edK(s)]=(mc[edK(s)]||0)+1});
  const ml=Object.keys(mc).sort((a,b)=>(a==='?')-(b==='?')||mc[b]-mc[a]||a.localeCompare(b));
  const VK=new Set(Object.values(EDK)),chip=m=>'<button type="button" class="chip mchip" data-m="'+esc(m)+'" aria-pressed="'+(mf===m)+'">'+mlg(m)+esc(m==='?'?tr('unknownm'):m)+'<b>'+mc[m]+'</b></button>';
  $('vchips').innerHTML=ml.filter(m=>VK.has(m)).map(chip).join('');$('vchips').hidden=!showVa;$('mchips').hidden=!showMf;$('mftog').setAttribute('aria-expanded',showMf);$('vatog').setAttribute('aria-pressed',showVa);$('mftogt').textContent=tr('mfrs')+(mf&&!VK.has(mf)&&!showMf?': '+(mf==='?'?tr('unknownm'):mf):'');
  $('mchips').innerHTML=ml.filter(m=>!VK.has(m)).map(m=>'<button type="button" class="chip mchip" data-m="'+esc(m)+'" aria-pressed="'+(mf===m)+'">'+mlg(m)+esc(m==='?'?tr('unknownm'):m)+'<b>'+mc[m]+'</b></button>').join('');
  $('mfrlist').innerHTML=ml.filter(m=>m!=='?').map(m=>'<option value="'+esc(m)+'">').join('');
  const ql=q.trim().toLowerCase();
  const gk=s=>noTL?'all':OFF.has(stOf(s))?stOf(s):sortMode==='rel'?(stOf(s)==='released'?(Number(ryOf(s))||'?'):stOf(s)==='sq42'?'sq':'zz'):s.year;
  const years=[...new Set(vis.map(gk))].sort((a,b)=>{const r=v=>typeof v==='number'?v:v==='?'?1e9:v==='sq'?3e9:v==='lore'?4e9:v==='nofly'?5e9:2e9;return typeof a==='number'&&typeof b==='number'&&yDesc?b-a:r(a)-r(b)});
  document.querySelectorAll('.sortby button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sort===sortMode));
  const loose=!!ql&&!vis.some(s=>qMatch(s,ql));
  const pre=s=>(filter==='all'||(filter==='nopic'?!s.img:filter==='unreleased'?stOf(s)!=='released':filter==='concept'?stOf(s)==='unreleased':stOf(s)===filter))&&(!mf||(mf==='?'?!mfrOf(s):EDK[mf]||Object.values(EDK).includes(mf)?edK(s)===mf:mfrOf(s)===mf))&&(!ql||qMatch(s,ql)||rMatch(s,ql,loose));
  renderFilters(vis,pre);
  let html='';
  const sp2=rt==='both'&&!noTL;let oy=null;
  for(const y of years)for(const part of rt==='both'?['concept','straight']:[rt]){
    const ys=vis.filter(s=>gk(s)===y);
    const rel=ys.filter(s=>stOf(s)==='released').length;
    const shown=ys.filter(s=>pre(s)&&fMatch(s)&&(rt!=='both'||rtOf(s)===part))
      .sort((a,b)=>y==='all'||OFF.has(y)?((!mfrOf(a))-(!mfrOf(b))||String(mfrOf(a)||'').localeCompare(String(mfrOf(b)||''))||String(a.name).localeCompare(b.name)):sortMode==='rel'?((y==='zz'?(ZO[stOf(a)]-ZO[stOf(b)]||(stOf(a)==='anticipated'?(Number(a.eta)||9999)-(Number(b.eta)||9999):0)):y==='sq'?(MOI(a)-MOI(b)||String(mfrOf(a)).localeCompare(String(mfrOf(b)))):yDesc?(pv(a)===9e12)-(pv(b)===9e12)||pv(b)-pv(a):pv(a)-pv(b))||String(a.name).localeCompare(b.name)):(RANK[stOf(a)]-RANK[stOf(b)]||(a.order??0)-(b.order??0)));
    if(!shown.length) continue;
    const p=ys.length?Math.round(rel/ys.length*100):0;
    const lab=OFF.has(y)?tr(y):y==='sq'?tr('sqgrp'):y==='zz'?tr('notyet'):y==='?'?tr('unknownry'):y;
    if(sp2&&oy!==y){if(oy!==null)html+='</div></section>';oy=y;html+='<section class="year ysplit"><div class="yh"><div class="big'+(typeof y==='number'?'':' lbl')+'">'+esc(lab)+'</div><small>'+tr('nships',ys.filter(s=>pre(s)&&fMatch(s)).length)+'</small></div><div class="yparts">'}
    html+=(sp2?'<div class="ypart p-'+part+'"><h3>'+esc(rtTxt(part))+'<small>'+tr('nships',shown.length)+'</small></h3>':'<section class="year'+(noTL?' notl':'')+'">')+(sp2?'':noTL?(part?'<h2 class="rth">'+esc(rtTxt(part))+'<small>'+tr('nships',shown.length)+'</small></h2>':''):'<div class="yh"><div class="big'+(typeof y==='number'?'':' lbl')+'">'+esc(lab)+'</div><small>'+(rt?tr('nships',shown.length):sortMode==='rel'||OFF.has(y)?tr('nships',ys.length):tr('yearline',ys.length,p))+'</small>'+(part?'<b class="rtl">'+esc(rtTxt(part))+'</b>':'')+(rt||sortMode==='rel'||OFF.has(y)?'':'<div class="meter"><i style="width:'+p+'%;background:var(--rel)"></i></div>')+'</div>')+'<div class="grid">'+
      shown.map(s=>'<div class="card '+stOf(s)+(goldOf(s)?' gold':'')+'"'+(goldOf(s)?' title="'+esc(goldTxt(goldOf(s),lang==='fr'))+'"':'')+' tabindex="0" role="button" data-id="'+esc(s.id)+'" aria-label="'+esc(s.name)+', '+LBL[stOf(s)]+'"><i class="dot tag d-'+stOf(s)+'"></i>'+(stOf(s)==='sq42'?'<i class="sqb" title="Squadron 42"></i>':'')+'<div class="pic">'+picT(s)+'</div>'+(mfrOf(s)?'<div class="mk'+(isWk(s)?' wk':'')+'">'+mlgS(s)+'</div>':'')+'<div class="nm">'+esc(s.name)+'</div>'+(stOf(s)==='released'?(sortMode==='rel'&&!noTL?'<div class="eta ry">'+esc(tr('annyear',s.year))+'</div>':ryOf(s)?'<div class="eta ry">'+esc(tr('relyear',ryOf(s)))+'</div>':''):'')+(stOf(s)==='unreleased'?'<div class="eta un">'+esc(tr('unnote'))+'</div>':'')+(stOf(s)==='v10'?'<div class="eta v1">'+esc(tr('v10note'))+'</div>':'')+(stOf(s)==='indev'?'<div class="eta dv">'+esc(tr('devnote'))+'</div>':'')+(stOf(s)==='paused'?'<div class="eta pz">'+esc(tr('pnote'))+'</div>':'')+(stOf(s)==='sq42'?'<div class="eta sq">'+esc(tr('sqnote'))+'</div>':'')+(stOf(s)==='lore'?'<div class="eta lo">'+esc(tr('lorenote'))+'</div>':stOf(s)==='nofly'?'<div class="eta nf">'+esc(tr('noflynote'))+'</div>':'')+(stOf(s)==='anticipated'&&s.eta?'<div class="eta">'+esc(tr('expected',s.eta))+'</div>':'')+(patchOf(s)?'<div class="pt">'+esc(patchOf(s))+'</div>':'')+'</div>').join('')+
      '</div>'+(sp2?'</div>':'</section>');
  }
  if(oy!==null)html+='</div></section>';
  if(ql&&html){const n=vis.filter(s=>pre(s)&&fMatch(s)).length;html='<p class="qn">'+esc(lang==='fr'?n+(n===1?' vaisseau trouvé':' vaisseaux trouvés'):n+(n===1?' ship found':' ships found'))+'</p>'+html}
  $('list').innerHTML=html||'<p class="empty">'+tr(ships.length?'nomatch':'noships')+'</p>';
  renderPipe();
  applyTips();
}

function openEdit(s){
  editing=s||null;pendingImg=undefined;pendingHi=undefined;delArm=false;
  $('dt').textContent=tr('details');
  $('f-name').value=s?.name||'';$('f-mfr').value=s?mfrOf(s):'';$('f-year').value=s?.year||new Date().getFullYear();
  $('f-status').value=s?stOf(s):'unreleased';$('f-patch').value=s?patchOf(s):'';$('f-eta').value=s?.eta||'';$('f-eta').disabled=!canWrite;$('f-ry').value=s?ryOf(s):'';$('f-ry').disabled=!canWrite;etaVis();$('f-notes').value=s?.notes||'';$('f-blrel').value=s?.blRel||'';$('f-since').value=s?.since||'';rtSet(s?(s.rtype||(STF?rtDef(s):'')):'');$('f-gold').value=s?.gold?.date||'';$('f-goldp').value=s?.gold?.patch||'';$('f-gold').disabled=$('f-goldp').disabled=!canWrite;['f-blrel','f-since'].forEach(i=>$(i).disabled=!canWrite);
  const so='<option value="">—</option>'+STG.map((x,i)=>'<option value="'+x[0]+'">'+esc(stgL(i))+'</option>').join('');$('f-stage').innerHTML=so;$('f-prev').innerHTML=so;
  $('f-stage').value=s?stK(s.stage||''):'';$('f-prev').value=s?stK(s.prevStage||''):'';$('f-pnote').value=s?.pipeNote||'';$('f-next').value=s?.nextLabel||'';$('f-out').checked=!!s?.stageOut;$('f-new').checked=!!s?.stageNew;$('f-mia').checked=!!s?.mia;$('f-gate').value=s?.gate||'';$('f-pat').value=s?.pipeAt||'';$('f-ponly').checked=!!s?.pipeOnly;$('pipewrap').open=!!(s&&(s.stage||s.mia||s.pipeOnly));
  ['f-stage','f-prev','f-pnote','f-next','f-out','f-new','f-mia','f-ponly','f-gate','f-pat'].forEach(i=>$(i).disabled=!canWrite);
  $('f-img').value='';$('imgmsg').textContent=assets?'':'Pictures can be added by the artifact owner and editors.';
  $('f-img').disabled=!assets||!canWrite;
  $('del').hidden=!s||!canWrite;$('del').textContent=tr('del');
  ['f-name','f-mfr','f-year','f-status','f-patch','f-notes'].forEach(i=>$(i).disabled=!canWrite);
  $('save').hidden=!canWrite;
  renderWiki(s);showPrev();$('dlg').showModal();$('dlg').scrollTop=0;$('dt').focus({preventScroll:true});
}
function renderWiki(s){
  const w=s&&s.wiki;if(!w||typeof w!=='object'){$('wiki').innerHTML='';return}
  const P=Array.isArray(w.prices)?w.prices:[],T=Array.isArray(w.timeline)?w.timeline:[];
  const url=typeof w.url==='string'&&w.url.startsWith('https://starcitizen.tools/')?w.url:'';
  let o='<div class="wk">';const C=w.current&&typeof w.current==='object'?w.current:{};
  if(w.length||w.role)o+='<h3>'+tr('info')+'</h3><div class="scroll"><table><tbody>'+(w.role?'<tr><th>'+tr('role')+'</th><td>'+esc(frv(w.role))+'</td></tr>':'')+(w.length?'<tr><th>'+tr('len')+'</th><td>'+esc(w.length)+'</td></tr>':'')+'</tbody></table></div>';
  if(C.standalone||C.warbond||C.availability)o+='<h3>'+tr('cur')+'</h3><div class="scroll"><table><tbody>'+
    (C.standalone?'<tr><th>'+tr('standalone')+'</th><td>'+esc(frv(C.standalone))+'</td></tr>':'')+(C.warbond?'<tr><th>'+tr('warbond')+'</th><td>'+esc(frv(C.warbond))+'</td></tr>':'')+
    (C.availability?'<tr><th>'+tr('avail')+'</th><td>'+esc(frv(C.availability))+'</td></tr>':'')+'</tbody></table></div>';
  if(P.length)o+='<h3>'+tr('hist')+'</h3><div class="scroll"><table><thead><tr><th>'+tr('date')+'</th><th>'+tr('pledge')+'</th><th>'+tr('ins')+'</th><th>'+tr('avail')+'</th><th>'+tr('sale')+'</th></tr></thead><tbody>'+
    P.map(r=>'<tr><td>'+esc(r.date)+'</td><td>'+esc(frv(r.cost))+'</td><td>'+esc(frv(r.insurance))+'</td><td>'+esc(frv(r.availability))+'</td><td>'+esc(frv(r.sale))+'</td></tr>').join('')+'</tbody></table></div>';
  if(T.length)o+='<h3>'+tr('tl')+'</h3><ul class="tl">'+T.map(t=>'<li><b>'+esc(t.date)+'</b>'+esc(tlText(t))+'</li>').join('')+'</ul>';
  if(!P.length&&!T.length&&!C.standalone&&!C.warbond&&!w.length&&!w.role)o+='<p class="small">'+tr('nowiki')+'</p>';
  o+='<p class="small">'+tr('src')+(url?' · <a href="'+esc(url)+'" target="_blank" rel="noopener" style="color:var(--acc)">'+esc(w.title||'page')+'</a>':'')+(w.fetched?' · '+esc(w.fetched):'')+'</p></div>';
  $('wiki').innerHTML=o;
}
function showPrev(){
  const base=editing?{...editing}:{};
  if(pendingImg!==undefined) base.img=pendingImg;
  $('prev').innerHTML=pic(base);
  $('clrimg').hidden=!canWrite||!base.img;
}
function etaVis(){$('etawrap').hidden=$('f-status').value!=='anticipated';$('rywrap').hidden=$('f-status').value!=='released';if($('rtwrap'))$('rtwrap').hidden=$('f-status').value!=='released'}
let fRt='';function rtSet(v){fRt=v;document.querySelectorAll('#rtbox button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.rtv===v);b.textContent=rtTxt(b.dataset.rtv);b.disabled=!canWrite});if($('rtlab'))$('rtlab').textContent=lang==='fr'?'Type de sortie':'How it was released'}
{const x=$('rtbox');if(x)x.addEventListener('click',e=>{const b=e.target.closest('button');if(b)rtSet(b.dataset.rtv)})}
$('f-status').addEventListener('change',etaVis);
$('f-img').addEventListener('change',async e=>{
  const f=e.target.files[0];if(!f||!assets)return;
  $('imgmsg').textContent='Uploading…';
  try{const t=await shrink(f);const r=await retry(()=>assets.upload(t));let hi=null;if(t!==f){const h=await retry(()=>assets.upload(f));hi=h.id}pendingImg=r.id;pendingHi=hi;$('imgmsg').textContent='Picture ready, press Save.';showPrev()}
  catch(err){$('imgmsg').textContent='Upload failed: '+(err?.message||'try a smaller image')}
});
$('clrimg').addEventListener('click',()=>{pendingImg=null;pendingHi=null;$('imgmsg').textContent='Default picture will be used.';showPrev()});
$('cancel').addEventListener('click',()=>$('dlg').close());
$('prev').addEventListener('click',e=>{const i=e.target.closest('img');if(!i)return;openZoom([{src:i.src,cap:editing?.name||''}],0)});
$('zx').addEventListener('click',()=>$('zoom').close());
const VT={en:{"vedit": "Edit", "vzoom": "Zoom", "vdl": "Download", "vdlhd": "Download in HD", "vhist": "Development history", "vnohist": "No development history yet.", "vspecs": "Specifications", "vnospecs": "No specifications yet.", "s_type": "Type", "s_career": "Career", "s_role": "Role", "s_size": "Size", "s_crew": "Crew", "s_cargo": "Cargo", "s_inv": "Inventory", "s_length": "Length", "s_width": "Width", "s_height": "Height", "s_mass": "Mass", "s_scm": "SCM speed", "s_max": "Max speed", "vcost": "Cost", "tabU": "In-game", "tabP": "Real money (pledge)", "tabI": "Insurance", "buy": "Buy", "rentl": "Rent", "shops": "Where to buy or rent", "shloc": "Location", "shprice": "Price", "shkind": "Type", "notsold": "Not sold in-game", "nodata": "No data yet.", "claim": "Claim time", "exped": "Expedite time", "fee": "Expedite fee", "vpaints": "Paints", "vgal": "Promotional pictures", "addp": "+ Add paints", "addg": "+ Add pictures", "nopaints": "No paints yet.", "nogal": "No promotional pictures yet.", "vann": "Announced", "vrel": "Released", "vexp": "Expected", "uploading": "Uploading…", "delimg": "Remove"},fr:{"vedit": "Modifier", "vzoom": "Agrandir", "vdl": "Télécharger", "vdlhd": "Télécharger en HD", "vhist": "Historique de développement", "vnohist": "Pas encore d'historique de développement.", "vspecs": "Caractéristiques", "vnospecs": "Pas encore de caractéristiques.", "s_type": "Type", "s_career": "Carrière", "s_role": "Rôle", "s_size": "Taille", "s_crew": "Équipage", "s_cargo": "Fret", "s_inv": "Inventaire", "s_length": "Longueur", "s_width": "Largeur", "s_height": "Hauteur", "s_mass": "Masse", "s_scm": "Vitesse SCM", "s_max": "Vitesse max", "vcost": "Prix", "tabU": "En jeu", "tabP": "Argent réel (pledge)", "tabI": "Assurance", "buy": "Achat", "rentl": "Location", "shops": "Où acheter ou louer", "shloc": "Lieu", "shprice": "Prix", "shkind": "Type", "notsold": "Pas vendu en jeu", "nodata": "Pas encore de données.", "claim": "Délai de réclamation", "exped": "Délai accéléré", "fee": "Frais d'accélération", "vpaints": "Peintures", "vgal": "Images promotionnelles", "addp": "+ Ajouter des peintures", "addg": "+ Ajouter des images", "nopaints": "Aucune peinture pour l'instant.", "nogal": "Aucune image promotionnelle pour l'instant.", "vann": "Annoncé", "vrel": "Sorti", "vexp": "Prévu", "uploading": "Envoi…", "delimg": "Retirer"}};
const vt=k=>(VT[lang]||VT.en)[k]||VT.en[k]||k;
const blobURL=id=>{const p=snap&&snap.files&&snap.files[id];return p?encodeURI(p):'images/'+id+'.webp'};
let vcur=null,vtab='U',zlist=[],zi=0;
function navIds(){const sel=document.body.classList.contains('pv')?'#pipe .bx[data-id]:not(.old)':'#list .card[data-id]';const ids=[...document.querySelectorAll(sel)].map(e=>e.dataset.id);return ids.filter((x,i)=>ids.indexOf(x)===i)}
document.addEventListener('load',e=>{const t=e.target;if(t.tagName==='IMG'&&t.closest&&t.closest('#vimg')){const b=document.getElementById('vdl');if(b&&t.naturalWidth>=1600)b.textContent='⤓ '+vt('vdlhd')}},true);
function openZoom(list,i){zlist=list;zi=i;showZ();if(!$('zoom').open)$('zoom').showModal()}
function showZ(){const it=zlist[zi];if(!it)return;{const z=$('zimg');if(z.getAttribute('src')!==it.src){z.style.visibility='hidden';z.removeAttribute('src');const sh=()=>{z.style.visibility=''};z.addEventListener('load',sh,{once:true});z.addEventListener('error',sh,{once:true});z.src=it.src;if(z.complete&&z.naturalWidth)sh()}}$('zcap').textContent=it.cap||'';$('zp').hidden=$('zn').hidden=zlist.length<2;$('zdl').hidden=!dls||!it.id;const zim=$('zimg'),zset=()=>{$('zdl').textContent='⤓ '+vt(zim.naturalWidth>=1600?'vdlhd':'vdl')};zset();if(zim.complete)zset();else zim.addEventListener('load',zset,{once:true})}
$('zdl').addEventListener('click',e=>{e.stopPropagation();const it=zlist[zi];if(it&&it.id)dlImg(it.id,it.fn||it.cap)});
$('zp').addEventListener('click',e=>{e.stopPropagation();zi=(zi-1+zlist.length)%zlist.length;showZ()});
$('zn').addEventListener('click',e=>{e.stopPropagation();zi=(zi+1)%zlist.length;showZ()});
document.addEventListener('keydown',e=>{if(!$('zoom').open||zlist.length<2)return;if(e.key==='ArrowLeft'){e.preventDefault();$('zp').click()}if(e.key==='ArrowRight'){e.preventDefault();$('zn').click()}});
let dls={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}};
function dlName(s,extra){const m=mfrOf(s),n=String(s.name||'ship');let t=(m&&!n.toLowerCase().startsWith(m.toLowerCase())?m+' ':'')+n+(extra&&extra!==n?' '+extra:'');return t.replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,' ').trim()||'ship'}
async function toPng(bl){const bm=await createImageBitmap(bl);const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);return await new Promise((r,j)=>c.toBlob(x=>x?r(x):j(),'image/png'))}
async function dlImg(id,name){const b=$('vdl');try{const r=await fetch(blobURL(id));let bl=await r.blob();let ext;
  if(/jpe?g/.test(bl.type))ext='jpg';else if(/png/.test(bl.type))ext='png';else{bl=await toPng(bl);ext='png'}
  await dls.save({filename:name+'.'+ext,data:bl})}catch(e){if(b&&e&&e.code&&e.code!=='declined'){b.disabled=true}}}
function gItems(s,k){return (Array.isArray(s[k])?s[k]:[]).filter(x=>x&&x.img)}
function renderView(){
  const s=vcur;if(!s)return;const st=stOf(s),m=mfrOf(s),w=s.wiki&&typeof s.wiki==='object'?s.wiki:{},C=w.current||{},sp=s.specs||{},ig=s.ingame||{},ins=s.insurance||{};
  const stl=st==='unreleased'?tr('concept'):LBL[st];
  let h='<header class="vh"><div class="vt">'+(MLOGO.has(m)?'<i class="ml ml-'+m.replace(/[^A-Za-z]/g,'')+'" title="'+esc(m)+'"></i>':'')+(edK(s)?mlg(edK(s)):'')+'<div><small>'+esc(m||'')+(edK(s)?' · '+esc(edK(s)):'')+'</small><h2 id="vwn">'+esc(s.name)+'</h2><div class="vb"><span><i class="dot d-'+st+'"></i>'+esc(stl)+'</span>'+(s.year?'<span>'+esc(vt('vann'))+' '+esc(s.year)+'</span>':'')+(st==='released'&&(ryOf(s)||patchOf(s))?'<span>'+esc(vt('vrel'))+' '+esc([ryOf(s),patchOf(s)].filter(Boolean).join(' · '))+'</span>':'')+(rtOf(s)?'<span class="rt-'+rtOf(s)+'" title="'+esc(ftip(FTX[rtOf(s)==='straight'?'straight_to_flyable':'old_concept']))+'">'+esc(rtTxt(rtOf(s)))+'</span>':'')+(st==='anticipated'&&s.eta?'<span>'+esc(vt('vexp'))+' '+esc(s.eta)+'</span>':'')+(goldOf(s)?'<span class="gs">★ '+esc(goldTxt(goldOf(s),lang==='fr'))+'</span>':'')+'</div></div></div><div class="vact">'+(canWrite?'<button type="button" class="btn" id="vedit">'+esc(vt('vedit'))+'</button>':'')+'<button type="button" class="vx" id="vx" aria-label="Close">×</button></div></header>';
  const T=(Array.isArray(w.timeline)?w.timeline:[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  h+='<div class="vtop"><div><div class="vimg" id="vimg">'+pic(s)+(s.img?'<div class="vtools"><button type="button" id="vzoom">⤢ '+esc(vt('vzoom'))+'</button>'+(dls?'<button type="button" id="vdl">⤓ '+esc(vt(s.imgHi?'vdlhd':'vdl'))+'</button>':'')+'</div>':'')+'</div></div>';
  h+='<aside class="vside"><h3>'+esc(vt('vhist'))+'</h3>'+(s.notes?'<p class="note">'+esc(s.notes)+'</p>':'')+(T.length?'<ul class="tl">'+T.map(t=>'<li><b>'+esc(t.date)+'</b>'+esc(tlText(t))+'</li>').join('')+'</ul>':'<p class="note">'+esc(vt('vnohist'))+'</p>')+'</aside></div>';
  const SPK=[['type','s_type'],['career','s_career'],['role','s_role'],['size','s_size'],['crew','s_crew'],['cargo','s_cargo'],['inventory','s_inv'],['length','s_length'],['width','s_width'],['height','s_height'],['mass','s_mass'],['scm','s_scm'],['max','s_max']];
  const spv=Object.assign({},w.role?{role:w.role}:{},w.length?{length:w.length}:{},sp);
  const SP=SPK.filter(([k])=>spv[k]);
  h+='<section class="vsec"><h3>'+esc(vt('vspecs'))+'</h3>'+(SP.length?'<div class="vspecs">'+SP.map(([k,l])=>'<div class="sp"><small>'+esc(vt(l))+'</small><b>'+esc(['type','career','role','size'].includes(k)?frv(spv[k]):spv[k])+'</b></div>').join('')+'</div>':'<p class="small">'+esc(vt('vnospecs'))+'</p>')+'</section>';
  if(s.desc&&s.desc.text)h+='<section class="vsec"><h3>'+esc(lang==='fr'?'Description en jeu':'In-game description')+'</h3><p class="vdesc">'+esc(s.desc.text)+'</p>'+'</section>';
  const SH=Array.isArray(ig.shops)?ig.shops:[];
  let cu=(ig.buy||ig.rent?'<table class="kv"><tbody>'+(ig.buy?'<tr><th>'+esc(vt('buy'))+'</th><td>'+esc(ig.buy)+'</td></tr>':'')+(ig.rent?'<tr><th>'+esc(vt('rentl'))+'</th><td>'+esc(frv(ig.rent))+'</td></tr>':'')+'</tbody></table>':'')+
    (SH.length?'<h4>'+esc(vt('shops'))+'</h4><div class="scroll"><table class="kv"><thead><tr><th>'+esc(vt('shloc'))+'</th><th>'+esc(vt('shprice'))+'</th><th>'+esc(vt('shkind'))+'</th></tr></thead><tbody>'+SH.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.price)+'</td><td>'+esc(x.kind==='rent'?vt('rentl'):vt('buy'))+'</td></tr>').join('')+'</tbody></table></div>':'')+
    (ig.updated?'<p class="small">'+esc(ig.updated)+'</p>':'');
  if(!cu)cu='<p class="small">'+esc(ig.none?vt('notsold'):vt('nodata'))+'</p>';
  const P=Array.isArray(w.prices)?w.prices:[];
  let cp=(C.standalone||C.warbond||C.availability?'<table class="kv"><tbody>'+(C.standalone?'<tr><th>'+tr('standalone')+'</th><td>'+esc(frv(C.standalone))+'</td></tr>':'')+(C.warbond?'<tr><th>'+tr('warbond')+'</th><td>'+esc(frv(C.warbond))+'</td></tr>':'')+(C.availability?'<tr><th>'+tr('avail')+'</th><td>'+esc(frv(C.availability))+'</td></tr>':'')+'</tbody></table>':'')+
    (P.length?'<h4>'+tr('hist')+'</h4><div class="scroll"><table class="kv"><thead><tr><th>'+tr('date')+'</th><th>'+tr('pledge')+'</th><th>'+tr('avail')+'</th><th>'+tr('sale')+'</th></tr></thead><tbody>'+P.map(r=>'<tr><td>'+esc(r.date)+'</td><td>'+esc(frv(r.cost))+'</td><td>'+esc(frv(r.availability))+'</td><td>'+esc(frv(r.sale))+'</td></tr>').join('')+'</tbody></table></div>':'');
  if(!cp)cp='<p class="small">'+esc(vt('nodata'))+'</p>';
  h+='<section class="vsec"><h3>'+esc(vt('vcost'))+'</h3><div class="vcost"><div class="vcol"><h4 class="vct">'+esc(vt('tabU'))+'</h4>'+cu+'</div><div class="vcol"><h4 class="vct">'+esc(vt('tabP'))+'</h4>'+cp+'</div></div></section>';
  for(const [k,tl,addk,nok] of [['paints','vpaints','addp','nopaints'],['gallery','vgal','addg','nogal']]){
    const L=gItems(s,k);
    if(!L.length&&!canWrite)continue;
    h+='<section class="vsec"><h3>'+esc(vt(tl))+(L.length?' <span class="small" style="font-size:14px;margin-right:auto;margin-left:8px">'+L.length+'</span>':'')+(canWrite&&assets?'<label class="btn gadd">'+esc(vt(addk))+'<input type="file" accept="image/*" multiple hidden data-gk="'+k+'"></label>':'')+'</h3>'+
      (L.length?'<div class="vgal">'+L.map((x,i)=>'<div class="gi"><button type="button" class="gimg" data-gk="'+k+'" data-gi="'+i+'" aria-label="'+esc(x.name||s.name)+'"><img loading="lazy" alt="" src="'+blobURL(x.img)+'"></button>'+(x.name?'<span>'+esc(x.name)+(x.unr?' <em class="unr">'+esc(lang==='fr'?'Non sortie':'Unreleased')+'</em>':'')+'</span>':'')+(canWrite?'<button type="button" class="gdel" data-gk="'+k+'" data-gi="'+i+'" title="'+esc(vt('delimg'))+'">×</button>':'')+'</div>').join('')+'</div>':'<p class="small" data-msg="'+k+'">'+esc(vt(nok))+'</p>')+'</section>';
  }
  const url=typeof w.url==='string'&&w.url.startsWith('https://starcitizen.tools/')?w.url:'';
  h+='<p class="small" style="margin-top:16px">'+tr('src')+(url?' · <a href="'+esc(url)+'" target="_blank" rel="noopener" style="color:var(--acc)">'+esc(w.title||s.name)+'</a>':'')+'</p>';
  $('vwin').innerHTML=h;
  const ids=navIds(),i=ids.indexOf(s.id);$('vprev').disabled=i<=0;$('vnext').disabled=i<0||i>=ids.length-1;
}
function openView(s){if(!s)return;vcur=s;vtab='U';renderView();if(!$('vw').open)$('vw').showModal();$('vwin').scrollTop=0}
function stepView(d){const ids=navIds(),i=ids.indexOf(vcur?.id);const n=ids[i+d];if(n){const s=allShips().find(x=>x.id===n);if(s){vcur=s;renderView();$('vwin').scrollTop=0}}}
$('vprev').addEventListener('click',()=>stepView(-1));$('vnext').addEventListener('click',()=>stepView(1));
document.addEventListener('keydown',e=>{if(!$('vw').open||$('zoom').open||$('dlg').open||e.target.matches('input,textarea,select'))return;if(e.key==='ArrowLeft'){e.preventDefault();stepView(-1)}if(e.key==='ArrowRight'){e.preventDefault();stepView(1)}});
{let downOut=false;$('vw').addEventListener('pointerdown',e=>{downOut=e.target===$('vw')});$('vw').addEventListener('click',e=>{if(e.target===$('vw')&&downOut)$('vw').close();downOut=false});}
$('vw').addEventListener('click',async e=>{
  const s=vcur;if(!s)return;const t=e.target;
  if(t.closest('#vx')){$('vw').close();return}
  if(t.closest('#vedit')){const x=s;$('vw').close();openEdit(x);return}
  if(t.closest('#vdl')){dlImg(s.imgHi||s.img,dlName(s));return}
  if(t.closest('#vzoom')||(t.closest('#vimg')&&!t.closest('.vtools')&&s.img)){openZoom([{src:blobURL(s.imgHi||s.img),cap:s.name,id:s.imgHi||s.img,fn:dlName(s)}],0);return}
  const gd=t.closest('.gdel');if(gd&&canWrite&&db){const k=gd.dataset.gk,L=gItems(s,k).slice();L.splice(+gd.dataset.gi,1);try{await db.doc('ships/'+s.id).update({[k]:L})}catch{}return}
  const gi=t.closest('.gimg');if(gi){const k=gi.dataset.gk,L=gItems(s,k);openZoom(L.map((x,i)=>({src:blobURL(x.hi||x.img),cap:(x.name&&x.name!==s.name?(x.name.toLowerCase().startsWith(String(s.name).split(' ')[0].toLowerCase())?x.name:s.name+' – '+x.name):s.name),id:x.hi||x.img,fn:dlName(s,k==='paints'?x.name:'')+(k==='gallery'?' '+(i+1):'')})),+gi.dataset.gi);return}
});
function pname(f,ship){let n=f.name.replace(/\.[a-z0-9]+$/i,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim();const sn=String(ship.name||'');if(sn&&n.toLowerCase().startsWith(sn.toLowerCase()))n=n.slice(sn.length).replace(/^[\s\-–:]+/,'');return n||sn}
async function shrinkTo(file,max){try{const bm=await createImageBitmap(file);const k=Math.min(1,max/bm.width);if(k===1&&file.size<2.5e6)return file;const c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(b=>r(b||file),'image/webp',0.9))}catch{return file}}
$('vw').addEventListener('change',async e=>{
  const inp=e.target.closest('input[data-gk]');if(!inp||!assets||!db||!vcur)return;
  const k=inp.dataset.gk,s=vcur,files=[...inp.files];if(!files.length)return;
  const lab=inp.closest('label');const old=lab.firstChild.textContent;
  const L=gItems(s,k).slice();let n=0;
  for(const f of files){lab.firstChild.textContent=vt('uploading')+' '+(++n)+'/'+files.length;
    try{const b=await shrinkTo(f,640);const r=await retry(()=>assets.upload(b));let hi=null;if(b!==f)hi=(await retry(()=>assets.upload(f))).id;const o={img:r.id};if(hi)o.hi=hi;if(k==='paints'){o.name=paintName(f.name,s);o.file=f.name}L.push(o)}catch{}}
  try{await db.doc('ships/'+s.id).update({[k]:L})}catch{}
  lab.firstChild.textContent=old;
});

$('zoom').addEventListener('click',e=>{if(e.target===$('zoom')||e.target===$('zimg'))$('zoom').close()});
for(const d of [$('dlg'),$('idlg')]){let downOut=false;
  d.addEventListener('pointerdown',e=>{downOut=e.target===d});
  d.addEventListener('click',e=>{if(e.target===d&&downOut&&!(d.id==='idlg'&&busy))d.close();downOut=false});}
$('del').addEventListener('click',async()=>{
  if(!editing)return;
  if(!delArm){delArm=true;$('del').textContent=tr('delagain');return}
  try{await db.doc('ships/'+editing.id).delete();$('dlg').close()}catch(err){$('imgmsg').textContent='Could not delete: '+(err?.message||err?.code)}
});
$('form').addEventListener('submit',async e=>{
  e.preventDefault();if(!db||!canWrite)return;
  const name=$('f-name').value.trim(),year=parseInt($('f-year').value,10);
  if(!name||!year)return;
  const body={name,mfr:$('f-mfr').value.trim()||null,year,status:$('f-status').value,patch:$('f-patch').value.trim(),notes:$('f-notes').value.trim(),eta:$('f-status').value==='anticipated'?(parseInt($('f-eta').value,10)||null):null,ry:$('f-status').value==='released'?(parseInt($('f-ry').value,10)||null):null,
    order:editing?.order??Date.now(),sprite:editing&&Number.isInteger(editing.sprite)?editing.sprite:null,
    img:pendingImg!==undefined?pendingImg:(editing?.img||null),imgHi:pendingHi!==undefined?pendingHi:(editing?.imgHi||null)};
  for(const k of ['wiki','specs','ingame','insurance','paints','gallery','desc','edition','base'])if(editing&&editing[k]!=null)body[k]=editing[k];body.blRel=$('f-blrel').value.trim();body.since=$('f-since').value||'';if(fRt&&body.status==='released'&&(!STF||fRt!==rtDef(editing)))body.rtype=fRt;{const gd=$('f-gold').value.trim();if(gd)body.gold={date:gd,patch:$('f-goldp').value.trim()}}
  Object.assign(body,{stage:$('f-stage').value||null,prevStage:$('f-prev').value||null,pipeNote:$('f-pnote').value.trim(),nextLabel:$('f-next').value.trim(),stageOut:$('f-out').checked,stageNew:$('f-new').checked,mia:$('f-mia').checked,pipeOnly:$('f-ponly').checked,gate:$('f-gate').value||null,pipeAt:$('f-pat').value.trim()||null});
  const id=editing?editing.id:(name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'ship')+'-'+Date.now().toString(36);
  $('save').disabled=true;
  try{await db.doc('ships/'+id).set(body);$('dlg').close()}
  catch(err){$('imgmsg').textContent='Could not save: '+(err?.message||err?.code)}
  finally{$('save').disabled=false}
});
$('list').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)openView(ships.find(s=>s.id===c.dataset.id))});
$('list').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('card')){e.preventDefault();e.target.click()}});


const PKEYS=['released','indev','anticipated','paused','unreleased','v10','sq42'];
const PDEF={released:['#5b84b5','Released','Sorti'],indev:['#3d9a52','In Dev','En dev'],anticipated:['#d6a52a','Anticipated','Sortie prévue'],paused:['#646d7e','Dev Paused','Dev en pause'],unreleased:['#a3263b','In Concept','En concept'],v10:['#1d8f8c','1.0 ship','Vaisseau 1.0'],sq42:['#5b4caa','Squadron 42 only','Squadron 42 uniquement']};
const PORD=['unreleased','paused','sq42','v10','indev','anticipated','released'];
const PT=(en,fr)=>lang==='fr'?fr:en;
const MONTHS={en:['January','February','March','April','May','June','July','August','September','October','November','December'],fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']};

const MBTC=document.querySelector('.mbtc')?.src||'';
var DISC={en:"This is an unofficial Star Citizen fansite, not affiliated with the Cloud Imperium group of companies. All content on this site not authored by its host or users are property of their respective owners. Star Citizen®, Squadron 42®, Roberts Space Industries® and Cloud Imperium® are trademarks of Cloud Imperium Rights LLC.",fr:"Ceci est un site de fans non officiel de Star Citizen, non affilié au groupe de sociétés Cloud Imperium. Tout contenu de ce site qui n’a pas été créé par son hébergeur ou ses utilisateurs appartient à ses propriétaires respectifs. Star Citizen®, Squadron 42®, Roberts Space Industries® et Cloud Imperium® sont des marques de Cloud Imperium Rights LLC."};
const PPAL={classic:{released:'#5b84b5',indev:'#3d9a52',anticipated:'#d6a52a',paused:'#646d7e',unreleased:'#a3263b',v10:'#1d8f8c',sq42:'#5b4caa'},
  hud:{released:'#3fc6e8',indev:'#f2a33a',anticipated:'#8fd16a',paused:'#7d8796',unreleased:'#e5534b',v10:'#e3cf5f',sq42:'#a98bff'},
  neon:{released:'#22c55e',indev:'#008bf5',anticipated:'#a78bfa',paused:'#94a3b8',unreleased:'#ef4444',v10:'#2dd4bf',sq42:'#f59e0b'},
  deep:{released:'#3d6da6',indev:'#2f8f5b',anticipated:'#c08a24',paused:'#59647a',unreleased:'#a0344b',v10:'#1f8683',sq42:'#5a4fb0'},
  muted:{released:'#6f93ab',indev:'#7aa57f',anticipated:'#c9ab63',paused:'#6b7280',unreleased:'#b1625e',v10:'#5f9e9b',sq42:'#8d7bb8'},
  mono:{released:'#9fb3c8',indev:'#ffffff',anticipated:'#d9e3ee',paused:'#5d6878',unreleased:'#ff6b6b',v10:'#ffd166',sq42:'#b39dff'}};
let PO=null,pBg=null,pBgImg=null,pCl=null;const pEx=new Set(),pInc=new Set();
function poDefaults(){const c={};PKEYS.forEach(k=>c[k]={on:k==='sq42'?!noSq:true,color:PPAL.neon[k],label:''});return{ts:'card',cardv:1,op:80,bg:'sherman',dim:30,logo:false,mark:false,bgv:2,title:'',sub:'',names:true,future:true,scale:2,cats:c,tx:{title:{size:64,b:true,i:false},sub:{size:26,b:false,i:false},names:{size:13.5,b:true,i:false},foot:{size:17,b:false,i:false}},mbtc:true,disc:'',credit:true,cred:'',clogo:true,clk:'mark'}}
function poLoad(){PO=poDefaults();try{const j=JSON.parse(localStorage.getItem('sct-poster')||'null');if(j){const tx=PO.tx;Object.assign(PO,j,{cats:Object.assign(PO.cats,j.cats||{}),tx:Object.assign(tx,j.tx||{})});if(j.bgv!==2){PO.bg='sherman';PO.dim=30;PO.mark=false;PO.bgv=2}PO.logo=false;if(PO.cats.indev&&String(PO.cats.indev.color).toLowerCase()==='#38bdf8')PO.cats.indev.color='#008bf5';if(!j.cardv){PO.ts='card';PO.op=80;PKEYS.forEach(k=>PO.cats[k].color=PPAL.neon[k]);PO.cardv=1}if(PO.cats.sq42&&String(PO.cats.sq42.color).toLowerCase()==='#7556c4')PO.cats.sq42.color='#5b4caa';({})}}catch{}try{pBg=localStorage.getItem('sct-poster-bg')||null;pCl=localStorage.getItem('sct-poster-cl')||null}catch{}}
function pF(k,fam){const t=PO.tx[k];return (t.i?'italic ':'')+(t.b?'700 ':'500 ')+t.size+'px '+(fam||'"Saira Condensed",Saira,sans-serif')}
function pDisc(){return (PO.disc||'').trim()||DISC[lang==='fr'?'fr':'en']}
const CRED_DEF='Made by Angtom – Powered by the Sherman Breaker Tools';
function pCred(){return (PO.cred||'').trim()||CRED_DEF}
function wrapN(ctx,t,w){const out=[];let line='';for(const x of String(t).split(' ')){const tt=line?line+' '+x:x;if(ctx.measureText(tt).width<=w)line=tt;else{if(line)out.push(line);line=x}}if(line)out.push(line);return out}
function poSave(){try{localStorage.setItem('sct-poster',JSON.stringify(PO))}catch{}}
function loadImg(src){return new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
function wrap2(ctx,t,w){const ws=String(t).split(' ');let a='',b='';for(const x of ws){const tt=a?a+' '+x:x;if(!b&&ctx.measureText(tt).width<=w)a=tt;else b=b?b+' '+x:x}if(!a){a=b;b=''}while(b&&ctx.measureText(b).width>w)b=b.slice(0,-2)+'…';return b?[a,b]:[a]}
const pImgCache=new Map();
function pTrim(im){if(!im)return null;if(im._trim)return im._trim;try{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}im._trim=x1<0?{x:0,y:0,w:c.width,h:c.height}:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}catch{im._trim={x:0,y:0,w:im.width,h:im.height}}return im._trim}
function pDrawT(x,im,dx,dy,h){const t=pTrim(im),w=h*t.w/t.h;x.drawImage(im,t.x,t.y,t.w,t.h,dx,dy,w,h);return w}
async function pImgs(L){await Promise.all(L.map(async s=>{const id=s.imgHi||s.img;if(!id||pImgCache.has(id))return;pImgCache.set(id,await loadImg(blobURL(id)))}))}
function pLabel(k){return (PO.cats[k].label||'').trim()||PDEF[k][lang==='fr'?2:1]}
function pAutoTitle(){const n=new Date();return PT('Star Citizen Ship List – '+MONTHS.en[n.getMonth()]+' '+n.getFullYear(),'Liste des vaisseaux Star Citizen – '+MONTHS.fr[n.getMonth()]+' '+n.getFullYear())}
const MERGEABLE=['indev','anticipated','paused','v10','sq42'];
function pSt(s){const st=stOf(s);return MERGEABLE.includes(st)&&PO.cats[st]?.merge?'unreleased':st}
function pList(){return allShips().filter(s=>!s.pipeOnly&&!pEx.has(s.id)&&(s.edition?pInc.has(s.id):true)&&((PO.cats[stOf(s)]?.on&&(!PO.cats[stOf(s)]?.merge||PO.cats.unreleased.on))||pInc.has(s.id)))}
function pAutoSub(n){if(PO&&PO.sort==='rel')return PT('Listed by year of in-game release · '+n+' ships & vehicles','Classés par année de sortie en jeu · '+n+' vaisseaux et véhicules');return PT('Listed by year of first announcement or sale · '+n+' ships & vehicles','Classés par année de première annonce ou vente · '+n+' vaisseaux et véhicules')}
function pA(h,a){h=String(h).replace('#','');if(h.length===3)h=h.replace(/./g,c=>c+c);const n=parseInt(h.slice(0,6),16);return'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function pShade(h,a){h=String(h).replace('#','');if(h.length===3)h=h.replace(/./g,c=>c+c);const n=parseInt(h.slice(0,6),16);let r=n>>16,g=n>>8&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round(r+(t-r)*p);g=Math.round(g+(t-g)*p);b=Math.round(b+(t-b)*p);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
let pFontP=null;function pFonts(){return pFontP||(pFontP=new Promise(r=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@500;700&family=Saira:wght@400;500;600&display=swap';const done=()=>r();l.onload=()=>Promise.all(['500 20px "Saira Condensed"','700 20px "Saira Condensed"','500 20px Saira','600 20px Saira','800 20px Inter','500 20px Inter'].map(f=>document.fonts.load(f).catch(()=>0))).then(done);l.onerror=done;setTimeout(done,5000);document.head.append(l)}))}
async function drawPoster(SC){
  await pFonts();
  const L=pList();await pImgs(L);
  const REL=PO.sort==='rel';const by={},nr=[];L.forEach(s=>{const y=REL?(stOf(s)==='released'?(Number(ryOf(s))||Number(s.year)||0):-1):(Number(s.year)||0);if(y<0){nr.push(s);return}(by[y]=by[y]||[]).push(s)});
  const now=new Date(),cy=now.getFullYear();
  const years=Object.keys(by).map(Number).filter(y=>y>0).sort((a,b)=>a-b);
  if(PO.future&&!years.includes(cy+1))years.push(cy+1);
  const srt=(a,b)=>PORD.indexOf(pSt(a))-PORD.indexOf(pSt(b))||String(a.name).localeCompare(String(b.name));
  const fam=s=>String(s.name).toLowerCase().split(/\s+/)[0];
  for(const y of years){const A=(by[y]=by[y]||[]);const fr={};A.forEach(s=>{const f=fam(s),r=PORD.indexOf(pSt(s));fr[f]=Math.min(fr[f]??99,r)});A.sort((a,b)=>fr[fam(a)]-fr[fam(b)]||fam(a).localeCompare(fam(b))||srt(a,b))}
  const lab={};years.forEach(y=>lab[y]=String(y));
  if(nr.length){nr.sort(srt);const per=Math.max(20,...years.map(y=>by[y].length));for(let i=0,k=0;i<nr.length;i+=per,k++){const key='nr'+k;years.push(key);by[key]=nr.slice(i,i+per);lab[key]=k?'':'TBA'}}
  const CARD=(PO.ts||'glass')==='card';const NB=PO.names?Math.round(PO.tx.names.size*2.3+10):0;const TW=CARD?(PO.cw||148):108,TH=CARD?Math.round(84+NB):(PO.names?Math.max(90,66+PO.tx.names.size*1.8):72),G=CARD?8:2,LX=CARD?150:100,TY=18+PO.tx.title.size*.92,SY=TY+PO.tx.sub.size+14,SY2=SY+(PO.stats!==false?Math.max(30,PO.tx.sub.size)+18:0),PNOTE=(PO.ts||'glass')==='card'&&PKEYS.some(k=>PO.cats[k].on&&String(PO.cats[k].note||'').trim()),TOP=Math.max(150,SY2+30)+(PNOTE?24:0);const CTOP=CARD&&PO.ctop!==false;const FOOT=(!CTOP&&(PO.mbtc||PO.credit))?Math.max(130,PO.tx.foot.size*5+40):0;
  const maxN=Math.max(...years.map(y=>by[y].length),10);
  const W=Math.max(2560,LX+maxN*(TW+G)+20),H=TOP+(CARD?36:0)+years.length*(TH+G)+30+FOOT;
  const c=document.createElement('canvas');c.width=Math.round(W*SC);c.height=Math.round(H*SC);const x=c.getContext('2d');x.scale(SC,SC);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
  if(PO.bg==='sherman'){if(!pBgImg||pBgImg._src!=='sherman'){pBgImg=await loadImg('assets/img/bg/sherman.jpg');if(pBgImg)pBgImg._src='sherman'}}
  else if(PO.bg==='custom'&&pBg){if(!pBgImg||pBgImg._src!==pBg){pBgImg=await loadImg(pBg);if(pBgImg)pBgImg._src=pBg}}
  if((PO.bg==='custom'||PO.bg==='sherman')&&pBgImg){const k=Math.max(W/pBgImg.width,H/pBgImg.height),w=pBgImg.width*k,h=pBgImg.height*k;x.drawImage(pBgImg,(W-w)/2,(H-h)/2,w,h);x.fillStyle='rgba(4,8,18,'+(PO.dim/100)+')';x.fillRect(0,0,W,H);if(CARD){const og=x.createLinearGradient(0,0,0,H);og.addColorStop(0,'rgba(5,10,18,.55)');og.addColorStop(1,'rgba(10,18,30,.72)');x.fillStyle=og;x.fillRect(0,0,W,H)}}
  else{const g=x.createLinearGradient(0,0,W,H);const P={blue:['#21477a','#163259'],dark:['#0c1424','#060a14'],steel:['#3a4656','#1d2430'],red:['#4a1622','#1c0a10']}[PO.bg]||['#21477a','#163259'];g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);x.fillStyle=g;x.fillRect(0,0,W,H)}
  const logo=await loadImg(document.getElementById('shmark')?.getAttribute('src'));
  if(logo&&PO.mark){x.globalAlpha=.08;const lh=H*.7,lw=lh*logo.width/logo.height;x.drawImage(logo,W-lw-80,(H-lh)/2+40,lw,lh);x.globalAlpha=1}
  let tx=40;if(false){const lh=Math.max(90,SY-14);x.drawImage(logo,30,16,lh*logo.width/logo.height,lh);tx=40+lh*logo.width/logo.height+24}
  x.fillStyle='#fff';x.textBaseline='alphabetic';x.textAlign='left';x.shadowColor='#0008';x.shadowBlur=6;
  const used=PKEYS.filter(k=>L.some(s=>pSt(s)===k));
  x.font='600 26px Saira,sans-serif';let lw0=0;used.forEach(k=>lw0+=x.measureText(pLabel(k)).width+60);
  let LGX=W-30-lw0;const LGY=Math.max(40,TY-38);
  if(CARD){let rx=W-40;
    if(CTOP&&(PO.credit||PO.mbtc)){const bh=Math.min(120,Math.max(96,TOP-60)),by=24,lh=bh-30;let parts=[];
      const clsrc=PO.credit?(PO.clk==='custom'?pCl:PO.clk==='full'?$('shfull').src:PO.clk==='mark'?$('shmark').src:null):null;const ci=clsrc?await loadImg(clsrc):null;const mi=PO.mbtc?await loadImg(MBTC):null;
      x.font='700 '+Math.max(24,PO.tx.foot.size)+'px Saira,sans-serif';const ct=PO.credit?pCred():'';const ctw=ct?x.measureText(ct).width:0;
      let cw=0;const civ=ci?pTrim(ci):null,ciw=civ?lh*civ.w/civ.h:0;const mih=lh+8,miw=mi?mih*mi.width/mi.height:0;
      const bw=30+ctw+(ci?22+ciw:0)+(mi?22+miw:0)+30;const bx=W-40-bw;
      x.shadowBlur=0;x.beginPath();x.roundRect(bx,by,bw,bh,16);x.fillStyle='rgba(10,16,26,.78)';x.fill();x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1.5;x.stroke();
      let cx=bx+30;if(ct){x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='left';x.fillText(ct,cx,by+bh/2+1);x.textBaseline='alphabetic';cx+=ctw+22}
      if(ci){pDrawT(x,ci,cx,by+(bh-lh)/2,lh);cx+=ciw+22}
      if(mi){x.drawImage(mi,cx,by+(bh-mih)/2,miw,mih)}
      rx=bx-40}
    const PF='600 40px "Saira Condensed",Saira,sans-serif',NF='500 21px Inter,Saira,sans-serif';x.font=PF;const pw=k=>{x.font=PF;return x.measureText(pLabel(k)).width+96};
    const nInfo=k=>{const nt=String(PO.cats[k].note||'').trim();if(!nt)return null;const mw=Math.max(pw(k),320);x.font=NF;const ls=wrapN(x,nt,mw-24).slice(0,3);const tw=Math.max(...ls.map(l=>x.measureText(l).width));return{ls,w:tw+24}};
    const slot=k=>{const n=nInfo(k);return Math.max(pw(k),n?n.w:0)};
    let tot=0;used.forEach(k=>tot+=slot(k)+18);let px=rx-tot+18;LGX=px;const ph=78,py=CTOP?24+(Math.min(120,Math.max(96,TOP-60))-ph)/2:Math.max(26,TY-50);x.shadowBlur=0;
    for(const k of used){const sw=slot(k),w=pw(k),col=PO.cats[k].color,bx=px+(sw-w)/2;x.font=PF;x.beginPath();x.roundRect(bx,py,w,ph,ph/2);x.fillStyle='rgba(12,20,32,.85)';x.fill();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;x.stroke();x.beginPath();x.arc(bx+38,py+ph/2,14,0,Math.PI*2);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=16;x.fill();x.shadowBlur=0;x.fillStyle='#fff';x.textBaseline='middle';x.fillText(pLabel(k),bx+64,py+ph/2+2);x.textBaseline='alphabetic';
      const n=nInfo(k);if(n){x.save();x.font=NF;const nh=n.ls.length*26+14,ny=py+ph+10,nx=px+(sw-n.w)/2;x.beginPath();x.roundRect(nx,ny,n.w,nh,10);x.fillStyle='rgba(12,20,32,.72)';x.fill();x.strokeStyle=pA(col,.35);x.lineWidth=1.5;x.stroke();x.fillStyle='#c4d0e0';x.textAlign='center';x.textBaseline='middle';n.ls.forEach((l,li)=>x.fillText(l,px+sw/2,ny+7+13+li*26));x.restore()}
      px+=sw+18}
    x.shadowColor='#0008';x.shadowBlur=6}
  else{let px=LGX;for(const k of used){x.shadowBlur=0;x.fillStyle=PO.cats[k].color;x.fillRect(px,LGY,40,40);x.strokeStyle='#ffffff55';x.strokeRect(px+.5,LGY+.5,39,39);x.shadowBlur=6;x.fillStyle='#fff';x.fillText(pLabel(k),px+50,LGY+30);px+=x.measureText(pLabel(k)).width+60}}
  const fit=(k,fam,t,maxw)=>{let sz=PO.tx[k].size;x.font=pF(k,fam);while(sz>10&&x.measureText(t).width>maxw){sz-=1;x.font=x.font.replace(/[\d.]+px/,sz+'px')}};
  const TT=(PO.title||'').trim()||pAutoTitle(),ST=(PO.sub||'').trim()||pAutoSub(L.length);
  x.fillStyle='#fff';fit('title',null,TT,LGX-tx-40);x.fillText(TT,tx,TY);
  x.fillStyle='#d8e6f7';fit('sub','Saira,sans-serif',ST,Math.max(LGX-tx-40,W*.45));x.fillText(ST,tx,SY);
  if(PO.stats!==false){const N=L.length,cnt=k=>L.filter(s=>pSt(s)===k).length,pc=n=>N?Math.round(n*100/N)+'%':'0%',rel=cnt('released');
    const parts=[[N,PT('ships in total','vaisseaux au total')],[rel,PT('released','sortis')+' ('+pc(rel)+')'],[N-rel,PT('not released','non sortis')+' ('+pc(N-rel)+')']];
    if(PO.cats.indev?.on)parts.push([cnt('indev'),PT('in dev','en dev')]);if(PO.cats.sq42?.on)parts.push([cnt('sq42'),PT('Squadron 42 only','Squadron 42 uniquement')]);
    let sx=tx;const fs=Math.max(26,PO.tx.sub.size);x.textBaseline='alphabetic';
    parts.forEach(([n,l],i)=>{if(i){x.font='600 '+fs+'px Inter,Saira,sans-serif';x.fillStyle='#ffffff40';x.fillText('/',sx+10,SY2);sx+=x.measureText('/').width+20}
      x.font='800 '+fs+'px Inter,Saira,sans-serif';x.fillStyle='#fff';const ns=String(n);x.fillText(ns,sx,SY2);sx+=x.measureText(ns).width+8;
      x.font='500 '+fs+'px Inter,Saira,sans-serif';x.fillStyle='#b9c7d9';x.fillText(l,sx,SY2);sx+=x.measureText(l).width})}
  x.shadowBlur=0;
  if(CARD){x.fillStyle='rgba(255,255,255,.10)';x.fillRect(40,TOP+6,W-80,1)}
  years.forEach((y,ri)=>{
    const ty=TOP+(CARD?36:0)+ri*(TH+G);
    if(CARD){x.save();x.fillStyle='#e8eef7';x.font='italic 800 40px Inter,Saira,sans-serif';x.textAlign='left';x.textBaseline='middle';x.shadowColor='#000a';x.shadowBlur=8;x.fillText(lab[y],34,ty+TH/2);x.restore()}
    else{x.save();x.translate(52,ty+TH/2);x.rotate(-Math.PI/5);x.fillStyle='#fff';x.font='700 44px "Saira Condensed",Saira,sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='#0008';x.shadowBlur=6;x.fillText(lab[y],0,0);x.restore()}
    by[y].forEach((s,i)=>{
      const tx0=LX+i*(TW+G);const st=pSt(s);
      const col=PO.cats[st]?.color||'#5b84b5',op=(PO.op??88)/100,ts=PO.ts||'glass';
      if(ts==='card'){const r=9;x.save();x.beginPath();x.roundRect(tx0+.5,ty+.5,TW-1,TH-1,r);x.clip();x.fillStyle='rgba(10,16,26,'+Math.max(.55,op)+')';x.fillRect(tx0,ty,TW,TH);
        const cx=tx0+TW/2,cy=ty+(TH-NB)/2,rg=x.createRadialGradient(cx,cy,2,cx,cy,TW*.7);rg.addColorStop(0,pA(col,.26));rg.addColorStop(1,pA(col,0));x.fillStyle=rg;x.fillRect(tx0,ty,TW,TH-NB);
        if(NB){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(tx0,ty+TH-NB,TW,NB);x.fillStyle=pA(col,.55);x.fillRect(tx0,ty+TH-NB,TW,1)}
        x.restore();x.beginPath();x.roundRect(tx0+.5,ty+.5,TW-1,TH-1,r);x.strokeStyle=col;x.lineWidth=1.2;x.stroke();x.lineWidth=1}
      else if(ts==='solid'){const nb0=PO.names?Math.round(PO.tx.names.size*2+10):0;x.save();x.globalAlpha=op;
        const gg=x.createLinearGradient(0,ty,0,ty+TH);gg.addColorStop(0,pShade(col,.22));gg.addColorStop(.5,col);gg.addColorStop(1,pShade(col,-.38));x.fillStyle=gg;x.fillRect(tx0,ty,TW,TH);
        const cx=tx0+TW/2,cy=ty+(TH-nb0)/2,rg=x.createRadialGradient(cx,cy,2,cx,cy,TW*.62);rg.addColorStop(0,'rgba(255,255,255,.20)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(tx0,ty,TW,TH-nb0);
        if(nb0){const ng=x.createLinearGradient(0,ty+TH-nb0,0,ty+TH);ng.addColorStop(0,'rgba(0,0,0,.18)');ng.addColorStop(1,'rgba(0,0,0,.42)');x.fillStyle=ng;x.fillRect(tx0,ty+TH-nb0,TW,nb0)}
        x.restore();x.fillStyle='rgba(255,255,255,.28)';x.fillRect(tx0,ty,TW,1);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.strokeRect(tx0+.5,ty+.5,TW-1,TH-1)}
      else{x.fillStyle='rgba(8,13,24,'+op+')';x.fillRect(tx0,ty,TW,TH);
        if(ts==='glass'){const gg=x.createLinearGradient(0,ty,0,ty+TH);gg.addColorStop(0,col+'00');gg.addColorStop(1,col+'55');x.fillStyle=gg;x.fillRect(tx0,ty,TW,TH);x.fillStyle=col;x.fillRect(tx0,ty+TH-4,TW,4)}
        else{x.strokeStyle=col;x.lineWidth=2;x.strokeRect(tx0+1,ty+1,TW-2,TH-2);x.lineWidth=1}}
      const im=pImgCache.get(s.imgHi||s.img);const nb=ts==='card'?NB:(PO.names?24:0);
      if(im&&ts==='card'){const bw=TW-14,bh=TH-nb-12,k=Math.min(bw/im.width,bh/im.height),w=im.width*k,h=im.height*k;x.save();x.beginPath();x.roundRect(tx0+1,ty+1,TW-2,TH-nb-1,[8,8,0,0]);x.clip();x.drawImage(im,tx0+(TW-w)/2,ty+6+(bh-h)/2,w,h);x.restore()}
      else if(im){const bw=TW-6,bh=TH-nb-4,k=Math.min(bw/im.width,bh/im.height),w=im.width*k,h=im.height*k;x.save();x.beginPath();x.rect(tx0,ty,TW,TH-nb);x.clip();x.drawImage(im,tx0+(TW-w)/2,ty+2+(bh-h)/2,w,h);x.restore()}
      if(PO.names){x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.font=pF('names');x.shadowColor='#000';x.shadowBlur=4;const nfs=PO.tx.names.size;
        const ls=wrap2(x,s.name,TW-10);if(ts==='card'){x.shadowBlur=0;x.textBaseline='middle';const my=ty+TH-NB/2+1;if(ls.length===2){x.fillText(ls[0],tx0+TW/2,my-nfs*.55);x.fillText(ls[1],tx0+TW/2,my+nfs*.55)}else x.fillText(ls[0],tx0+TW/2,my);x.textBaseline='alphabetic'}else if(ls.length===2){x.fillText(ls[0],tx0+TW/2,ty+TH-4-nfs*.92);x.fillText(ls[1],tx0+TW/2,ty+TH-4)}else x.fillText(ls[0],tx0+TW/2,ty+TH-6);
        x.shadowBlur=0;x.textAlign='left'}
    });
  });
  if(FOOT){const fy=H-FOOT+10;x.shadowColor='#0008';x.shadowBlur=6;x.textAlign='left';x.textBaseline='alphabetic';
    const lh=PO.tx.foot.size*1.35;let fx=40;
    const LH=FOOT-50,LY=fy+10,LC=LY+LH/2;
    if(PO.mbtc){const mi=await loadImg(MBTC);if(mi)fx+=pDrawT(x,mi,fx,LY,LH)+22;x.font=pF('foot','Saira,sans-serif');x.fillStyle='#c9d6e8';
      const ls=wrapN(x,pDisc(),Math.min(1300,W*0.5)).slice(0,Math.floor((FOOT-24)/lh));const y0=LC-((ls.length-1)*lh)/2+PO.tx.foot.size*.35;ls.forEach((l,i)=>x.fillText(l,fx,y0+i*lh))}
    if(PO.credit){x.font=pF('foot','Saira,sans-serif').replace(/^(italic )?(500|700)/,(m,i)=>(i||'')+'700');x.fillStyle='#fff';x.textAlign='right';let rx=W-40;
      const clsrc=PO.clk==='custom'?pCl:PO.clk==='full'?$('shfull').src:PO.clk==='mark'?$('shmark').src:null;if(clsrc){const ci=await loadImg(clsrc);if(ci){const t=pTrim(ci),ch=PO.clk==='full'||PO.clk==='custom'?LH*.72:LH,cw=ch*t.w/t.h;pDrawT(x,ci,rx-cw,LC-ch/2,ch);rx-=cw+20}}
      const ls=wrapN(x,pCred(),700);const y0=LC-((ls.length-1)*lh)/2+PO.tx.foot.size*.35;ls.forEach((l,i)=>x.fillText(l,rx,y0+i*lh));x.textAlign='left'}
    x.shadowBlur=0}
  return c;
}
let pvT=0,pvN=0,pvZ='fit';
function pPreview(){clearTimeout(pvT);pvT=setTimeout(async()=>{const n=++pvN;$('pstmsg').textContent=PT('Updating preview…','Mise à jour de l’aperçu…');const c=await drawPoster(pvZ==='100'?1:.6);if(n!==pvN)return;const pv=$('pstpv');pv.width=c.width;pv.height=c.height;pv.getContext('2d').drawImage(c,0,0);$('pstmsg').textContent=PT('Preview','Aperçu')+' · '+pList().length+' '+PT('ships','vaisseaux')},250)}
function pUI(){
  const d=$('pstd'),cats=PKEYS.map(k=>'<div class="pcat"><label class="pchk"><input type="checkbox" data-pc="'+k+'" '+(PO.cats[k].on?'checked':'')+'><span>'+esc(PDEF[k][lang==='fr'?2:1])+'</span></label>'+(MERGEABLE.includes(k)?'<label class="pmrg" title="'+esc(PT('Show these ships as In Concept','Afficher ces vaisseaux comme En concept'))+'"><input type="checkbox" data-pmrg="'+k+'" '+(PO.cats[k].merge?'checked':'')+'>'+esc(PT('→ In Concept','→ En concept'))+'</label>':'<span></span>')+'<input type="color" data-pcol="'+k+'" value="'+esc(PO.cats[k].color)+'" aria-label="'+esc(PT('Colour','Couleur'))+'"><input type="text" data-plab="'+k+'" value="'+esc(PO.cats[k].label)+'" placeholder="'+esc(PDEF[k][lang==='fr'?2:1])+'" aria-label="'+esc(PT('Legend text','Texte de légende'))+'"><input type="text" class="pnote" data-pnote="'+k+'" value="'+esc(PO.cats[k].note||'')+'" placeholder="'+esc(PT('Small note under the legend (optional)','Petite note sous la légende (facultatif)'))+'" aria-label="'+esc(PT('Legend note','Note de légende'))+'"></div>').join('');
  const BG=[['sherman','Sherman'],['blue',PT('Blue','Bleu')],['dark',PT('Dark','Sombre')],['steel',PT('Steel','Acier')],['red',PT('Crimson','Pourpre')],['custom',PT('My picture','Mon image')]];
  $('pstbody').innerHTML=
  '<section><h4>'+esc(PT('Sort by','Trier par'))+'</h4><div class="seg pq">'+[['rel',PT('Year released','Année de sortie')],['ann',PT('Year announced','Année d’annonce')]].map(([k,l])=>'<button type="button" data-psort="'+k+'" aria-pressed="'+((PO.sort||'ann')===k)+'">'+esc(l)+'</button>').join('')+'</div><p class="small">'+esc(PT('Year released puts ships not in the game yet on the last rows (TBA).','Année de sortie met les vaisseaux pas encore en jeu sur les dernières lignes (TBA).'))+'</p></section>'+
  '<section><h4>'+esc(PT('Background','Fond'))+'</h4><div class="pbgs">'+BG.map(([k,l])=>'<button type="button" class="pbg pbg-'+k+'" data-pbg="'+k+'" aria-pressed="'+(PO.bg===k)+'"'+(k==='custom'&&pBg?' style="background-image:url('+pBg+')"':'')+'><span>'+esc(l)+'</span></button>').join('')+'</div>'+
  '<label class="btn pup">'+esc(PT('Upload a background…','Importer un fond…'))+'<input type="file" accept="image/*" id="pbgf" hidden></label>'+
  ((PO.bg==='custom'||PO.bg==='sherman')?'<label class="prow">'+esc(PT('Darken','Assombrir'))+' <input type="range" id="pdim" min="0" max="85" value="'+PO.dim+'"><b id="pdimv">'+PO.dim+'%</b></label>':'<label class="prow"><input type="checkbox" id="pmark" '+(PO.mark?'checked':'')+'> '+esc(PT('Big logo watermark','Grand logo en filigrane'))+'</label>')+'</section>'+
  '<section><h4>'+esc(PT('Text','Texte'))+'</h4><label class="pfld">'+esc(PT('Title','Titre'))+'<input type="text" id="ptitle" value="'+esc(PO.title)+'" placeholder="'+esc(pAutoTitle())+'"></label><label class="pfld">'+esc(PT('Subtitle','Sous-titre'))+'<input type="text" id="psub" value="'+esc(PO.sub)+'" placeholder="'+esc(pAutoSub(pList().length))+'"></label><p class="small">'+esc(PT('Leave empty to use the automatic text (updates with the date and count).','Laisser vide pour le texte automatique (mis à jour avec la date et le nombre).'))+'</p>'+
  '<h4 style="margin-top:14px">'+esc(PT('Text style','Style du texte'))+'</h4>'+[['title',PT('Title','Titre'),30,110],['sub',PT('Subtitle','Sous-titre'),14,48],['names',PT('Ship names','Noms'),9,22],['foot',PT('Footer','Pied de page'),10,30]].map(([k,l,mn,mx])=>'<div class="ptx"><span>'+esc(l)+'</span><input type="range" min="'+mn+'" max="'+mx+'" step="0.5" value="'+PO.tx[k].size+'" data-ptxs="'+k+'" aria-label="'+esc(PT('Size','Taille'))+'"><b id="ptxv-'+k+'">'+PO.tx[k].size+'</b><button type="button" data-ptxb="'+k+'" aria-pressed="'+PO.tx[k].b+'" title="'+esc(PT('Bold','Gras'))+'">B</button><button type="button" class="it" data-ptxi="'+k+'" aria-pressed="'+PO.tx[k].i+'" title="'+esc(PT('Italic','Italique'))+'">I</button></div>').join('')+
  '<label class="prow"><input type="checkbox" id="pnames" '+(PO.names?'checked':'')+'> '+esc(PT('Ship names on tiles','Noms des vaisseaux sur les tuiles'))+'</label><label class="prow"><input type="checkbox" id="pfut" '+(PO.future?'checked':'')+'> '+esc(PT('Empty row for next year','Ligne vide pour l’année prochaine'))+'</label></section>'+
  '<section><h4>'+esc(PT('Tile look','Style des tuiles'))+'</h4><div class="seg pq">'+[['glass',PT('Glass + colour bar','Verre + barre de couleur')],['outline',PT('Outline','Contour')],['solid',PT('Solid colour','Couleur pleine')],['card',PT('Cards','Cartes')]].map(([k,l])=>'<button type="button" data-pts="'+k+'" aria-pressed="'+((PO.ts||'glass')===k)+'">'+esc(l)+'</button>').join('')+'</div>'+
  ((PO.ts||'glass')==='card'?'<label class="prow">'+esc(PT('Card width','Largeur des cartes'))+' <input type="range" id="pcw" min="120" max="200" step="2" value="'+(PO.cw||148)+'"><b id="pcwv">'+(PO.cw||148)+' px</b></label>':'')+'<label class="prow">'+esc(PT('Tile opacity','Opacité des tuiles'))+' <input type="range" id="pop" min="0" max="100" value="'+(PO.op??70)+'"><b id="popv">'+(PO.op??70)+'%</b></label>'+
  '<p class="small" style="margin:10px 0 6px">'+esc(PT('Colour palette','Palette de couleurs'))+'</p><div class="ppal">'+Object.entries(PPAL).map(([k,c])=>'<button type="button" data-ppal="'+k+'"><span>'+PKEYS.map(q=>'<i style="background:'+c[q]+'"></i>').join('')+'</span>'+esc({classic:PT('Classic','Classique'),neon:'Neon',deep:PT('Deep','Profond'),hud:'HUD',muted:PT('Muted','Doux'),mono:PT('Minimal','Minimal')}[k])+'</button>').join('')+'</div></section>'+
  '<section><h4>'+esc(PT('Categories and colours','Catégories et couleurs'))+'</h4><p class="small">'+esc(PT('Untick a category to leave its ships off the poster. “→ In Concept” keeps the ships but shows them as In Concept and removes the category from the legend. The text box renames it in the legend.','Décoche une catégorie pour retirer ses vaisseaux de l’affiche. « → En concept » garde les vaisseaux mais les affiche comme En concept et retire la catégorie de la légende. Le champ texte la renomme dans la légende.'))+'</p>'+cats+'</section>'+
  '<section><h4>'+esc(PT('Footer','Pied de page'))+'</h4><label class="prow"><input type="checkbox" id="pmbtc" '+(PO.mbtc?'checked':'')+'> '+esc(PT('“Made by the Community” logo and disclaimer','Logo « Made by the Community » et avertissement'))+'</label><label class="pfld">'+esc(PT('Disclaimer','Avertissement'))+'<textarea id="pdisc" placeholder="'+esc(DISC[lang==='fr'?'fr':'en'])+'">'+esc(PO.disc)+'</textarea></label>'+
  '<label class="prow"><input type="checkbox" id="pcredit" '+(PO.credit?'checked':'')+'> '+esc(PT('Credit line','Ligne de crédit'))+'</label><label class="pfld">'+esc(PT('Credit text','Texte du crédit'))+'<input type="text" id="pcred" value="'+esc(PO.cred)+'" placeholder="'+esc(CRED_DEF)+'"></label>'+
  '<div class="clk">'+[['mark',PT('Sherman icon','Icône Sherman'),$('shmark').src],['full',PT('Sherman full logo','Logo Sherman complet'),$('shfull').src],['custom',PT('My logo','Mon logo'),pCl],['none',PT('No logo','Aucun logo'),null]].map(([k,l,src])=>'<button type="button" data-clk="'+k+'" aria-pressed="'+(PO.clk===k)+'">'+(src?'<img alt="" src="'+src+'">':'')+esc(l)+'</button>').join('')+'</div>'+
  '<div class="clogo"><label class="btn pup">'+esc(pCl?PT('Change my logo…','Changer mon logo…'):PT('Upload my logo…','Importer mon logo…'))+'<input type="file" accept="image/*" id="pclf" hidden></label>'+(pCl?'<button type="button" class="btn" id="pclrm">'+esc(PT('Delete my logo','Supprimer mon logo'))+'</button>':'')+'</div></section>'+
  '<section><h4>'+esc(PT('Add ships','Ajouter des vaisseaux'))+'</h4><p class="small">'+esc(PT('Add single ships from a category you left off (for example a few SQ42 ships). Only for now, like removals.','Ajoute des vaisseaux d’une catégorie décochée (par exemple quelques vaisseaux SQ42). Temporaire, comme les retraits.'))+'</p><input type="search" id="pincq" class="search" autocomplete="off" placeholder="'+esc(PT('Search a ship to add…','Chercher un vaisseau à ajouter…'))+'"><div class="psug" id="psugi"></div><div class="pex pinc" id="pinc">'+pIncHTML()+'</div></section>'+
  '<section><h4>'+esc(PT('Remove ships','Retirer des vaisseaux'))+'</h4><p class="small">'+esc(PT('Search a ship and press Enter (or click it) to leave it off this sheet. Only for now: they come back when you reload the page.','Cherche un vaisseau et appuie sur Entrée (ou clique dessus) pour le retirer de la fiche. Temporaire : ils reviennent quand tu recharges la page.'))+'</p><input type="search" id="pexq" class="search" autocomplete="off" placeholder="'+esc(PT('Search a ship to remove…','Chercher un vaisseau à retirer…'))+'"><div class="psug" id="psug"></div><div class="pex" id="pex">'+pExHTML()+'</div></section>'+
  '<section><h4>'+esc(PT('Quality','Qualité'))+'</h4><div class="seg pq">'+[[1,PT('Standard','Standard')],[2,'HD'],[3,'Ultra']].map(([v,l])=>'<button type="button" data-pq="'+v+'" aria-pressed="'+(PO.scale==v)+'">'+esc(l)+'</button>').join('')+'</div></section>'+
  '<button type="button" class="btn" id="preset">'+esc(PT('Reset to default','Réinitialiser'))+'</button>';
  pPreview();
}
function pExHTML(){const A=allShips();return [...pEx].map(id=>{const s=A.find(x=>x.id===id);return '<button type="button" data-pexr="'+esc(id)+'" title="'+esc(PT('Put back','Remettre'))+'">'+esc(s?s.name:id)+' <b>×</b></button>'}).join('')+(pEx.size>1?'<button type="button" data-pexall="1">'+esc(PT('Put all back','Tout remettre'))+'</button>':'')}
function pSug(){const q=($('pexq').value||'').trim().toLowerCase();const box=$('psug');if(!q){box.innerHTML='';return}
  const L=allShips().filter(s=>!s.pipeOnly&&!pEx.has(s.id)&&!OFF.has(stOf(s))&&qMatch(s,q)).slice(0,8);
  box.innerHTML=L.map(s=>'<button type="button" data-pexa="'+esc(s.id)+'">'+esc(s.name)+'<small>'+esc(mfrOf(s))+(s.year?' · '+esc(s.year):'')+'</small></button>').join('')}
function pIncHTML(){const A=allShips();return [...pInc].map(id=>{const s=A.find(x=>x.id===id);return '<button type="button" data-pincr="'+esc(id)+'" title="'+esc(PT('Take off','Retirer'))+'">'+esc(s?s.name:id)+' <b>×</b></button>'}).join('')}
function pSugI(){const q=($('pincq').value||'').trim().toLowerCase();const box=$('psugi');if(!q){box.innerHTML='';return}
  const inL=new Set(pList().map(s=>s.id));
  const L=allShips().filter(s=>!s.pipeOnly&&!inL.has(s.id)&&!OFF.has(stOf(s))&&qMatch(s,q)).slice(0,8);
  box.innerHTML=L.length?L.map(s=>'<button type="button" data-pinca="'+esc(s.id)+'">'+esc(s.name)+'<small>'+esc(mfrOf(s))+' · '+esc(PO.cats[stOf(s)]?pLabel(stOf(s)):'')+'</small></button>').join(''):'<button type="button" disabled>'+esc(PT('Already on the sheet or not found','Déjà sur la fiche ou introuvable'))+'</button>'}
function pIncAdd(id){if(!id)return;pEx.delete(id);{const sh=allShips().find(x=>x.id===id);if(sh&&!PO.cats[stOf(sh)]?.on)pInc.add(id)}$('pincq').value='';$('psugi').innerHTML='';$('pinc').innerHTML=pIncHTML();$('pex').innerHTML=pExHTML();$('pincq').focus();pPreview()}
function pExAdd(id){if(!id)return;pEx.add(id);$('pexq').value='';$('psug').innerHTML='';$('pex').innerHTML=pExHTML();$('pexq').focus();pPreview()}
function openPoster(){if(!PO){poLoad();if(!PO.sort)PO.sort=sortMode}pUI();const d=$('pstd');if(!d.open)d.showModal()}
$('poster').addEventListener('click',openPoster);
$('pstx').addEventListener('click',()=>$('pstd').close());
document.querySelectorAll('[data-pz]').forEach(b=>b.addEventListener('click',()=>{pvZ=b.dataset.pz;document.querySelectorAll('[data-pz]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('pvsc').classList.toggle('z100',pvZ==='100');pPreview()}));
$('pstd').addEventListener('click',e=>{if(e.target===$('pstd'))$('pstd').close()});
$('pstbody').addEventListener('input',e=>{const t=e.target;if(t.id==='pexq'){pSug();return}if(t.id==='pincq'){pSugI();return}
  if(t.dataset.ptxs){PO.tx[t.dataset.ptxs].size=+t.value;$('ptxv-'+t.dataset.ptxs).textContent=t.value;poSave();pPreview();return}
  if(t.id==='pdisc'){PO.disc=t.value;poSave();pPreview();return}if(t.id==='pcred'){PO.cred=t.value;poSave();pPreview();return}
  if(t.dataset.pcol){PO.cats[t.dataset.pcol].color=t.value}else if(t.dataset.plab){PO.cats[t.dataset.plab].label=t.value}else if(t.dataset.pnote){PO.cats[t.dataset.pnote].note=t.value}
  else if(t.id==='ptitle')PO.title=t.value;else if(t.id==='psub')PO.sub=t.value;else if(t.id==='pdim'){PO.dim=+t.value;$('pdimv').textContent=t.value+'%'}else if(t.id==='pop'){PO.op=+t.value;$('popv').textContent=t.value+'%'}else if(t.id==='pcw'){PO.cw=+t.value;$('pcwv').textContent=t.value+' px'}else return;poSave();pPreview()});
$('pstbody').addEventListener('change',async e=>{const t=e.target;
  if(t.dataset.pc){PO.cats[t.dataset.pc].on=t.checked}else if(t.dataset.pmrg){PO.cats[t.dataset.pmrg].merge=t.checked}else if(t.id==='plogo')PO.logo=t.checked;else if(t.id==='pnames')PO.names=t.checked;else if(t.id==='pfut')PO.future=t.checked;else if(t.id==='pmark')PO.mark=t.checked;else if(t.id==='pmbtc')PO.mbtc=t.checked;else if(t.id==='pcredit')PO.credit=t.checked;else if(t.id==='pclogo')PO.clogo=t.checked;
  else if(t.id==='pclf'){const f=t.files[0];if(!f)return;try{const bm=await createImageBitmap(f);const k=Math.min(1,600/bm.height);const cv=document.createElement('canvas');cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);pCl=cv.toDataURL('image/png');try{localStorage.setItem('sct-poster-cl',pCl)}catch{}PO.clk='custom';poSave();pUI()}catch{}return}
  else if(t.id==='pbgf'){const f=t.files[0];if(!f)return;try{const bm=await createImageBitmap(f);const k=Math.min(1,3840/bm.width);const cv=document.createElement('canvas');cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);pBg=cv.toDataURL('image/jpeg',.9);try{localStorage.setItem('sct-poster-bg',pBg)}catch{try{localStorage.removeItem('sct-poster-bg')}catch{}}PO.bg='custom';poSave();pUI()}catch{}return}
  else return;poSave();pPreview()});
$('pstbody').addEventListener('keydown',e=>{if(e.target.id==='pincq'&&e.key==='Enter'){e.preventDefault();const f=$('psugi').querySelector('[data-pinca]');if(f)pIncAdd(f.dataset.pinca);return}if(e.target.id!=='pexq')return;if(e.key==='Enter'){e.preventDefault();const f=$('psug').querySelector('[data-pexa]');if(f)pExAdd(f.dataset.pexa)}else if(e.key==='ArrowDown'){const f=$('psug').querySelector('button');if(f){e.preventDefault();f.focus()}}});
$('pstbody').addEventListener('click',e=>{const ia=e.target.closest('[data-pinca]');if(ia){pIncAdd(ia.dataset.pinca);return}const ir=e.target.closest('[data-pincr]');if(ir){pInc.delete(ir.dataset.pincr);$('pinc').innerHTML=pIncHTML();pPreview();return}
  const tb=e.target.closest('[data-ptxb]');if(tb){const k=tb.dataset.ptxb;PO.tx[k].b=!PO.tx[k].b;tb.setAttribute('aria-pressed',PO.tx[k].b);poSave();pPreview();return}const ti=e.target.closest('[data-ptxi]');if(ti){const k=ti.dataset.ptxi;PO.tx[k].i=!PO.tx[k].i;ti.setAttribute('aria-pressed',PO.tx[k].i);poSave();pPreview();return}
  const ps=e.target.closest('[data-psort]');if(ps){PO.sort=ps.dataset.psort;poSave();pUI();pPreview();return}
  const ck=e.target.closest('[data-clk]');if(ck){if(ck.dataset.clk==='custom'&&!pCl){$('pclf').click();return}PO.clk=ck.dataset.clk;poSave();pUI();return}
  if(e.target.closest('#pclrm')){pCl=null;if(PO.clk==='custom')PO.clk='mark';try{localStorage.removeItem('sct-poster-cl')}catch{};poSave();pUI();pPreview();return}
  const pa=e.target.closest('[data-pexa]');if(pa){pExAdd(pa.dataset.pexa);return}const pr=e.target.closest('[data-pexr]');if(pr){pEx.delete(pr.dataset.pexr);$('pex').innerHTML=pExHTML();pPreview();return}if(e.target.closest('[data-pexall]')){pEx.clear();$('pex').innerHTML=pExHTML();pPreview();return}const b=e.target.closest('[data-pbg]');if(b){if(b.dataset.pbg==='custom'&&!pBg){$('pbgf').click();return}PO.bg=b.dataset.pbg;poSave();pUI();return}
  const tsb=e.target.closest('[data-pts]');if(tsb){PO.ts=tsb.dataset.pts;if(PO.ts==='solid'&&(PO.op??70)<80)PO.op=90;poSave();pUI();return}
  const pal=e.target.closest('[data-ppal]');if(pal){const c=PPAL[pal.dataset.ppal];PKEYS.forEach(k=>PO.cats[k].color=c[k]);poSave();pUI();return}
  const q=e.target.closest('[data-pq]');if(q){PO.scale=+q.dataset.pq;poSave();pUI();return}
  if(e.target.closest('#preset')){PO=poDefaults();poSave();pUI()}});
$('pstdl').addEventListener('click',async()=>{const b=$('pstdl'),old=b.textContent;b.disabled=true;b.textContent=PT('Building…','Création…');
  try{const c=await drawPoster(PO.scale);const blob=await new Promise(r=>c.toBlob(r,'image/png'));const n=new Date();
    const fn=((PO.title||'').trim()||pAutoTitle()).replace(/[\\/:*?"<>|]+/g,'').replace(/\s*–\s*/g,' ').trim()+'.png';
    if(dls){try{await dls.save({filename:fn,data:blob})}catch(e){}}else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;a.click()}
  }finally{b.disabled=false;b.textContent=old}});


document.getElementById('sqtog').addEventListener('click',()=>{noSq=!noSq;try{localStorage.setItem('sct-nosq',noSq?'1':'0')}catch{};render()});
document.querySelectorAll('.sortby button').forEach(b=>b.addEventListener('click',()=>{sortMode=b.dataset.sort;try{localStorage.setItem('sct-sort2',sortMode)}catch{};render()}));
['mchips','vchips'].forEach(id=>$(id).addEventListener('click',e=>{const b=e.target.closest('.mchip');if(!b)return;mf=mf===b.dataset.m?'':b.dataset.m;render()}));
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;filter=b.dataset.f;$('nopic').textContent=tr('nopic');document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
$('q').addEventListener('input',e=>{q=e.target.value;render()});
$('add').addEventListener('click',()=>openEdit(null));

/* ---- bulk picture import ---- */
const tok=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\.[A-Za-z0-9]+$/,'')
  .replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase()
  .replace(/\bmk\.?\s*(iii|ii|iv|v|i|[1-5])\b/g,(m,n)=>' mk'+({i:1,ii:2,iii:3,iv:4,v:5}[n]||n)+' ')
  .replace(/\b(f7c)([msr])\b/g,'$1 $2').replace(/\bbest\s*in\s*show\b/g,' bis ').replace(/\bbis(\d{4})\b/g,'bis $1').replace(/\bx[2-9]\b/g,' ')
  .split(/[^a-z0-9]+/).filter(Boolean);
/* words a file name may leave out, and extra names for some ships (by ship id) */
const OPT=new Set(['hornet','starlifter','mk1','mk4','ghost','tracker','super','edition','rover','star','fighter']);
const ALIAS={'hornet-f7c-m':['super hornet'],'hornet-f7c-m-mk-ii':['super hornet mk ii'],
  'f7c-m-super-hornet-heartseeker-mk-i':['f7c heartseeker'],'f7c-m-hornet-heartseeker-mk-ii':['f7c heartseeker mk ii'],'hornet-f7c-s':['ghost'],'hornet-f7c-r':['tracker'],
  'mpuv-personnel':['mpuv 1p','mpuv passenger'],'mpuv-cargo':['mpuv 1c'],'600i-explorer':['600i'],
  'kraken-privateer':['privateer'],'vanguard-warden':['warden'],'vanguard-sentinel':['sentinel'],
  'vanguard-harbinger':['harbinger'],'vanguard-hoplite':['hoplite'],'c8x-pisces-expedition':['c8x pisces'],
  'c8r-pisces-rescue':['c8r pisces'],'c8-pisces':['pisces'],'p-52-merlin':['merlin'],'p-72-archimedes':['archimedes'],
  'mercury-star-runner':['mercury'],'genesis-starliner':['genesis'],'san-tok-yai':['santokyai'],
  'scorpius-antares':['antares'],'constellation-mk-ii-centaurus':['centaurus'],'s65-stingray':['stingray'],
  'zeus-mk-ii-es':['zeus es'],'zeus-mk-ii-cl':['zeus cl'],'zeus-mk-ii-mr':['zeus mr'],'l-22-alpha-wolf':['alpha wolf'],'f8c-lightning':['f8c'],'battlecruiser':['battlecruiser'],'tylui':['tyilui'],'syulen':['syluen']};
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function findWord(w,ft){ // position of w in the file's words: exact, plural, or a small typo
  let i=ft.indexOf(w);if(i<0)i=ft.indexOf(w+'s');
  if(i<0&&w.length>=6&&!/\d/.test(w)){const lim=w.length>=9?2:1;i=ft.findIndex(x=>x.length>=5&&x[0]===w[0]&&!/\d/.test(x)&&lev(w,x)<=lim)}
  return i}
function bestShip(fname,st){
  const ft=tok(fname);let best=null;
  for(const x of st){
    let core=x.t.filter(w=>!OPT.has(w)),opt=x.t.filter(w=>OPT.has(w));if(!core.length){core=x.t;opt=[]}
    if(!core.length)continue;
    const pos=core.map(w=>findWord(w,ft));if(pos.some(p=>p<0))continue;
    const sc=[core.length+opt.filter(w=>findWord(w,ft)>=0).length,-Math.min(...pos),core.join('').length];
    if(!best||sc[0]>best.sc[0]||sc[0]===best.sc[0]&&(sc[1]>best.sc[1]||sc[1]===best.sc[1]&&sc[2]>best.sc[2]))best={s:x.s,sc};
  }
  return best&&best.s}
let plan=[],busy=false;
let imode='pic',mplan=[],mun=[];
function matchFiles(files){
  if(imode!=='pic')return matchMedia(files);
  const st=[];ships.forEach(s=>{st.push({s,t:tok(s.name)});(ALIAS[s.id]||[]).forEach(a=>st.push({s,t:tok(a)}))});
  const by=new Map(),un=[];
  for(const f of files){
    if(!/^image\//.test(f.type)&&!/\.(png|jpe?g|webp|gif)$/i.test(f.name)){continue}
    const s=bestShip(f.name,st);
    if(s){if(!by.has(s.id))by.set(s.id,[]);by.get(s.id).push(f)}else un.push(f);
  }
  plan=[...by.entries()].map(([id,fs])=>{fs.sort((a,b)=>b.size-a.size);return{id,files:fs,pick:0,on:true}})
    .sort((a,b)=>{const A=ships.find(s=>s.id===a.id),B=ships.find(s=>s.id===b.id);return A.year-B.year||(A.order??0)-(B.order??0)});
  renderPlan(un);
}
function renderPlan(un){
  const over=$('i-over').checked;
  plan.forEach(p=>{const s=ships.find(x=>x.id===p.id);p.has=!!s?.img;if(p.has&&!over)p.on=false;else if(!p.touched)p.on=true});
  const n=plan.filter(p=>p.on).length,missing=ships.length-plan.length;
  $('i-sum').textContent=plan.length+' ships matched · '+missing+' ships without a match'+(un?.length?' · '+un.length+' files not matched':'');
  $('i-list').innerHTML=plan.map((p,i)=>{const s=ships.find(x=>x.id===p.id);return '<div style="display:grid;grid-template-columns:28px minmax(0,1fr) minmax(0,1.4fr);gap:10px;align-items:center;background:#0a1222;border-radius:8px;padding:6px 10px">'+
    '<input type="checkbox" data-i="'+i+'" class="i-on" style="width:22px;height:22px"'+(p.on?' checked':'')+'>'+
    '<span><b>'+esc(s?.name)+'</b> <span class="small">'+esc(s?.year)+(p.has?' · has picture':'')+'</span></span>'+
    '<select data-i="'+i+'" class="i-pick" style="min-height:36px;padding:4px 8px">'+p.files.map((f,j)=>'<option value="'+j+'"'+(j===p.pick?' selected':'')+'>'+esc(f.name)+' ('+Math.round(f.size/1024)+' KB)</option>').join('')+'</select></div>'}).join('')
    +(un?.length?'<details><summary class="small" style="cursor:pointer;padding:6px">Files not matched ('+un.length+')</summary><p class="small">'+un.map(f=>esc(f.name)).join(' · ')+'</p></details>':'');
  $('i-go').disabled=busy||!n;$('i-go').textContent='Upload '+n+' picture'+(n===1?'':'s');
}
$('i-list').addEventListener('change',e=>{if(imode!=='pic')return;const i=+e.target.dataset.i;if(e.target.classList.contains('i-on')){plan[i].on=e.target.checked;plan[i].touched=true}else if(e.target.classList.contains('i-pick'))plan[i].pick=+e.target.value;
  const n=plan.filter(p=>p.on).length;$('i-go').disabled=busy||!n;$('i-go').textContent='Upload '+n+' picture'+(n===1?'':'s')});
$('i-over').addEventListener('change',()=>{plan.forEach(p=>p.touched=false);renderPlan()});
['i-dir','i-files'].forEach(id=>$(id).addEventListener('change',e=>{matchFiles([...e.target.files]);e.target.value=''}));
const dz=$('drop');
dz.addEventListener('dragover',e=>{e.preventDefault();dz.style.borderColor='var(--acc)'});
dz.addEventListener('dragleave',()=>dz.style.borderColor='');
dz.addEventListener('drop',async e=>{e.preventDefault();dz.style.borderColor='';
  const out=[],walk=en=>new Promise(res=>{if(en.isFile)en.file(f=>{out.push(f);res()},res);else if(en.isDirectory){const r=en.createReader(),all=[];const rd=()=>r.readEntries(async es=>{if(!es.length){for(const x of all)await walk(x);res()}else{all.push(...es);rd()}},res);rd()}else res()});
  const items=[...(e.dataTransfer.items||[])].map(i=>i.webkitGetAsEntry&&i.webkitGetAsEntry()).filter(Boolean);
  if(items.length){for(const en of items)await walk(en)}else out.push(...e.dataTransfer.files);
  matchFiles(out)});
async function shrink(file){
  try{const bm=await createImageBitmap(file);const k=Math.min(1,1000/bm.width);
    if(k===1&&file.size<1.5e6)return file;
    const c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);
    c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(b=>r(b||file),'image/webp',0.9));
  }catch{return file}
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function retry(fn){for(let a=0;;a++){try{return await fn()}catch(err){if(a>=4||!['resource_exhausted','unavailable','rate_limited','store_unavailable'].includes(err?.code))throw err;await sleep(1500*(a+1))}}}

const IM_HELP={pic:'Pick the whole <b>ship_images</b> folder, or drop files here. Each picture is matched to a ship by its file name; check the matches, then upload.',
  paint:'Drop paint pictures named like <b>Aegis Gladius Icebreak Livery.png</b>. The ship is found from the file name and the rest becomes the paint name (<b>Icebreak Livery</b>). A paint is added to every ship of the same chassis (Gladius, Gladius Valiant, Gladius Pirate…); untick any that don’t fit.',
  gal:'Drop promotional pictures (for example from the RSI website). Each picture is matched to a ship by its file name and added to its promotional gallery. Every file is kept, several per ship is fine.'};
function setImode(m){imode=m;document.querySelectorAll('[data-im]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.im===m));$('i-help').innerHTML=IM_HELP[m];$('i-overl').hidden=m!=='pic';$('i-listw').hidden=m!=='paint';plan=[];mplan=[];mun=[];$('i-list').innerHTML='';$('i-sum').textContent='';$('i-prog').textContent='';$('i-go').disabled=true;$('i-go').textContent='Upload'}
document.querySelectorAll('[data-im]').forEach(b=>b.addEventListener('click',()=>{if(!busy)setImode(b.dataset.im)}));
const famKey=s=>{let t=tok(s.name);if(['hm6'].includes(t[0]))t=t.slice(1);return (mfrOf(s)||'')+'|'+(t[0]||'')+'|'+(t.find(w=>/^mk\d$/.test(w))||'')};
try{const m=document.getElementById('shmark');if(m&&m.getAttribute('src'))document.getElementById('sblogo').src=m.getAttribute('src')}catch{}
let PNMAP=null;if(!window.SNAP)fetch('paintnames.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{PNMAP=j}).catch(()=>{});
function paintName(fname,s){
  {const o=PNMAP&&PNMAP[fkey(fname)];if(o)fname=o}
  const words=String(fname).replace(/\.[A-Za-z0-9]+$/,'').replace(/[_]+/g,' ').split(/[\s\-–]+/).filter(Boolean);
  const drop=new Set([...tok(s.name),...tok(mfrOf(s)||''),...(ALIAS[s.id]||[]).flatMap(a=>tok(a)),'mk','i','ii','iii','iv','v','mk1','mk2','mk3','mk4','mk5',...[...new Set(ships.map(x=>mfrOf(x)).filter(Boolean))].flatMap(m=>tok(m))]);
  let i=0;while(i<words.length-1&&tok(words[i]).length&&tok(words[i]).every(w=>drop.has(w)||OPT.has(w))&&!(i===words.length-2&&/^livery$/i.test(words[words.length-1])))i++;
  const rest=words.slice(i).join(' ').trim();return rest||'Paint'}

let PLIST=null,PLSHIP=new Set();
const fkey=n=>String(n||'').split(/[\\/]/).pop().replace(/\.[A-Za-z0-9]+$/,'').trim().toLowerCase();
const SHREF={'crusader ares star fighter inferno':'ares-inferno','crusader ares star fighter ion':'ares-ion','origin 600i':'600i-explorer','origin m50 interceptor':'m50','origin 85x limited':'85x','rsi bengal carrier':'bengal','anvil f7c-m hornet heartseeker mk i':'f7c-m-super-hornet-heartseeker-mk-i','anvil valkyrie liberator':'valkyrie-liberator-edition','drake caterpillar pirate':'caterpillar-pirate-edition','kruger s-65 stingray':'s65-stingray','vanduul mauler destroyer':'vanduul-mauler','rsi ursa fortuna':'ursa-rover-fortuna'};
const nrm=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function shipByRef(ref){ref=String(ref||'').trim();if(!ref)return null;const l=ref.toLowerCase();
  const hit=ships.find(s=>s.id===ref)||ships.find(s=>String(s.name).toLowerCase()===l)||ships.find(s=>(mfrOf(s)+' '+s.name).toLowerCase()===l)||(SHREF[l]&&ships.find(s=>s.id===SHREF[l]));if(hit)return hit;
  const n=nrm(ref);const mk=[...new Set(ships.map(x=>nrm(mfrOf(x))).filter(Boolean)),'c o','consolidated outland','argo','greys','grey s','aopoa','gatac','kruger','mirai','esperia','tumbril','greycat'];
  for(const m of mk){if(n.startsWith(m+' ')){const r=n.slice(m.length+1);const f=ships.find(s=>nrm(s.name)===r);if(f)return f}}
  return ships.find(s=>nrm(s.name)===n)||null}
function parseShermanJson(txt){let d;try{d=JSON.parse(txt.replace(/^\uFEFF/,''))}catch{return null}
  const list=Array.isArray(d)?d:(d&&d.ships);if(!Array.isArray(list))return null;const map=new Map(),ship=new Set();let n=0,bad=0;
  for(const sh of list){if(sh.file)ship.add(fkey(sh.file));const shp=shipByRef(sh.name||sh.ship||sh.ship_name||sh.class);if(!shp&&(sh.paints||[]).length)bad++;
    for(const p of (sh.paints||[])){if(!p||!p.file||!p.name)continue;n++;
      for(const k of [p.file,...(p.older_file_names||[])]){const f=fkey(k);if(!f)continue;let e=map.get(f);if(!e){e={name:p.name,ids:new Set()};map.set(f,e)}if(shp)e.ids.add(shp.id)}}}
  return{map,n,bad,ship}}
function parsePlist(txt){
  const lines=txt.replace(/^\uFEFF/,'').split(/\r?\n/).filter(l=>l.trim());if(!lines.length)return null;
  const sep=[';','\t',',','|'].map(c=>[c,(lines[0].match(new RegExp(c.replace('|','\\|'),'g'))||[]).length]).sort((a,b)=>b[1]-a[1])[0][0];
  const split=l=>{const out=[];let cur='',q=false;for(const ch of l){if(ch==='"'){q=!q;continue}if(ch===sep&&!q){out.push(cur);cur=''}else cur+=ch}out.push(cur);return out.map(x=>x.trim())};
  let head=split(lines[0]).map(h=>h.toLowerCase());let start=1;
  let iF=head.findIndex(h=>/file/.test(h)),iP=head.findIndex(h=>/paint|livery|name_paint/.test(h)),iS=head.findIndex(h=>/ship_id|^id$|ship$|^ship_?name$/.test(h)),iS2=head.findIndex(h=>/ship_name/.test(h));
  if(iF<0||iP<0){iF=0;iP=1;iS=2;start=0}
  const map=new Map();let bad=0,n=0;
  const ship=new Set();for(const l of lines.slice(start)){const c=split(l);const f=fkey(c[iF]);const pn=(c[iP]||'').trim();if(f&&!pn)ship.add(f);if(!f||!pn)continue;n++;
    const refs=[...(c[iS]||'').split('|'),...(iS2>=0&&iS2!==iS?[c[iS2]]:[])].map(x=>x.trim()).filter(Boolean);
    let e=map.get(f);if(!e){e={name:pn,ids:new Set()};map.set(f,e)}
    let found=false;for(const r of refs){const sh=shipByRef(r);if(sh){e.ids.add(sh.id);found=true;break}}if(refs.length&&!found)bad++}
  return{map,n,bad,ship}}
$('i-plist').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const tx=await f.text();const r=(/^\s*[\[{]/.test(tx.replace(/^\uFEFF/,''))&&parseShermanJson(tx))||parsePlist(tx);
  if(!r||!r.map.size){$('i-plmsg').textContent='Could not read that list: it needs file_name and paint_name columns.';return}
  PLIST=r.map;PLSHIP=r.ship||new Set();$('i-plmsg').textContent='List loaded: '+(r.n||r.map.size)+' paints'+(r.bad?' · '+r.bad+' lines with an unknown ship':'')+'.';
  if(mplan.length){mplan.forEach(applyPlist);renderMedia()}});
function applyPlist(row){if(!PLIST)return;const e=PLIST.get(fkey(row.f.name));if(!e)return;row.listed=true;
  if(e.ids.size){const fam=new Set(row.fam||[]);e.ids.forEach(i=>fam.add(i));row.fam=[...fam];row.tg=new Set(e.ids);if(!row.id||!e.ids.has(row.id))row.id=[...e.ids][0]}
  const sh=ships.find(x=>x.id===row.id);row.name=sh?paintName(e.name,sh):e.name;
  const fn=String(row.f.name).toLowerCase();row.have=[...row.tg].length>0&&[...row.tg].every(id=>(ships.find(x=>x.id===id)?.paints||[]).some(p=>String(p.file||'').toLowerCase()===fn));if(row.have)row.on=false}
function matchMedia(files){
  const st=[];ships.forEach(s=>{st.push({s,t:tok(s.name)});(ALIAS[s.id]||[]).forEach(a=>st.push({s,t:tok(a)}))});
  mplan=[];mun=[];
  for(const f of files){
    if(!/^image\//.test(f.type)&&!/\.(png|jpe?g|webp|gif)$/i.test(f.name))continue;
    if(imode==='paint'&&PLIST&&PLSHIP.has(fkey(f.name))&&!PLIST.has(fkey(f.name)))continue;
    let sh=bestShip(f.name,st);const le=imode==='paint'&&PLIST?PLIST.get(fkey(f.name)):null;
    if(!sh&&le&&le.ids.size)sh=ships.find(x=>x.id===[...le.ids][0]);
    if(!sh){mun.push(f);continue}
    const row={f,id:sh.id,on:true,url:URL.createObjectURL(f)};
    if(imode==='paint'){row.name=paintName(f.name,sh);const fk=famKey(sh);row.fam=ships.filter(x=>!x.pipeOnly&&famKey(x)===fk).sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(x=>x.id);row.tg=new Set(row.fam);applyPlist(row)}
    mplan.push(row);
  }
  renderMedia();
}
let mShow=150;
function renderMedia(){
  const nm=id=>ships.find(x=>x.id===id)?.name||id;
  const n=mplan.filter(r=>r.on).length;
  $('i-sum').textContent=mplan.length+' pictures matched'+(mun.length?' · '+mun.length+' not matched':'')+(imode==='paint'&&mplan.some(r=>r.have)?' · '+mplan.filter(r=>r.have).length+' already in the tracker':'');
  $('i-list').innerHTML=mplan.slice(0,mShow).map((r,i)=>{const s=ships.find(x=>x.id===r.id);const cur=imode==='paint'?(s?.paints||[]):(s?.gallery||[]);
    return '<div class="mrow"><input type="checkbox" class="m-on" data-i="'+i+'" style="width:22px;height:22px"'+(r.on?' checked':'')+'><img alt="" loading="lazy" src="'+r.url+'"><div>'+
    (imode==='paint'?'<input type="text" class="m-name" data-i="'+i+'" value="'+esc(r.name)+'" aria-label="Paint name"><div class="small" style="margin-top:4px">'+esc(r.f.name)+(r.listed?' · <b style="color:#3fbf6e">from list</b>':'')+(r.have?' · <b style="color:#c9a23a">already in the tracker</b>':'')+'</div><div class="mtg">'+r.fam.map(id=>'<label><input type="checkbox" class="m-tg" data-i="'+i+'" data-id="'+esc(id)+'"'+(r.tg.has(id)?' checked':'')+'>'+esc(nm(id))+'</label>').join('')+'</div>'
      :'<b>'+esc(s?.name)+'</b> <span class="small">'+cur.length+' already · '+esc(r.f.name)+'</span>')+
    '</div></div>'}).join('')+(mplan.length>mShow?'<button type="button" class="btn" id="i-more">Show more ('+(mplan.length-mShow)+' more, all are included in the upload)</button>':'')+(mun.length?'<details><summary class="small" style="cursor:pointer;padding:6px">Files not matched ('+mun.length+')</summary><p class="small">'+mun.map(f=>esc(f.name)).join(' · ')+'</p></details>':'');
  const k=imode==='paint'?'paint':'picture';$('i-go').disabled=busy||!n;$('i-go').textContent='Upload '+n+' '+k+(n===1?'':'s');
}
$('i-list').addEventListener('input',e=>{if(e.target.classList.contains('m-name'))mplan[+e.target.dataset.i].name=e.target.value});
$('i-list').addEventListener('change',e=>{const t=e.target;if(t.classList.contains('m-on')){mplan[+t.dataset.i].on=t.checked;renderMedia()}else if(t.classList.contains('m-tg')){const r=mplan[+t.dataset.i];t.checked?r.tg.add(t.dataset.id):r.tg.delete(t.dataset.id)}});
$('i-list').addEventListener('click',e=>{if(e.target.id==='i-more'){mShow+=300;renderMedia()}});
async function uploadMedia(){
  busy=true;$('i-go').disabled=true;const todo=mplan.filter(r=>r.on);let ok=0,bad=0;
  const cur=new Map();const get=id=>{if(!cur.has(id)){const s=ships.find(x=>x.id===id);cur.set(id,(imode==='paint'?(s?.paints||[]):(s?.gallery||[])).slice())}return cur.get(id)};
  const dirty=new Set();let flushing=Promise.resolve();
  const flush=()=>{const ids=[...dirty];dirty.clear();if(!ids.length)return flushing;
    flushing=flushing.then(()=>Promise.all(ids.map(id=>retry(()=>db.doc('ships/'+id).update(imode==='paint'?{paints:cur.get(id)}:{gallery:cur.get(id)})).catch(err=>{dirty.add(id);console.log('save failed',id,err)}))));return flushing};
  const up=async b=>{let last;for(let a=0;a<6;a++){try{return await assets.upload(b)}catch(err){last=err;if(err?.code==='rate_limited'||err?.code==='store_unavailable'||a<2){await sleep(800*(a+1));continue}break}}throw last||new Error('upload failed')};
  const one=async r=>{const b=await shrinkTo(r.f,640);const [th,hi]=await Promise.all([up(b),b!==r.f?up(r.f):Promise.resolve(null)]);
    const o={img:th.id};if(hi)o.hi=hi.id;
    const targets=imode==='paint'?[...r.tg]:[r.id];
    for(const id of targets){const L=get(id);
      if(imode==='paint'){const nm=(r.name||'').trim()||'Paint';const fn=String(r.f.name).toLowerCase();let j=L.findIndex(x=>String(x.file||'').toLowerCase()===fn);if(j<0)j=L.findIndex(x=>String(x.name||'').toLowerCase()===nm.toLowerCase());const it={name:nm,...o,file:r.f.name};if(j>=0)L[j]=it;else L.push(it)}
      else L.push(o);dirty.add(id)}};
  let k=0;const t0=Date.now();
  await Promise.all(Array.from({length:Math.min(6,todo.length)},async()=>{while(k<todo.length){const r=todo[k++];
    try{await one(r);ok++;r.on=false}catch(err){bad++;console.log('media import failed',r.f.name,err)}
    const d=ok+bad;if(d%30===0)flush();
    const eta=d?Math.round((Date.now()-t0)/d*(todo.length-d)/60000):0;
    $('i-prog').textContent='Uploading '+d+' of '+todo.length+'…'+(d>10&&eta?' about '+eta+' min left':'')}}));
  await flush();await flushing;if(dirty.size){await flush();await flushing}
  busy=false;$('i-prog').textContent='Done: '+ok+' uploaded'+(bad?', '+bad+' failed (try again)':'')+(dirty.size?' · some ships could not be saved, try again':'')+'.';renderMedia();
}
$('i-go').addEventListener('click',async()=>{
  if(busy||!assets||!db)return;if(imode!=='pic')return uploadMedia();busy=true;$('i-go').disabled=true;
  const todo=plan.filter(p=>p.on);let ok=0,bad=0;
  for(const p of todo){
    $('i-prog').textContent='Uploading '+(ok+bad+1)+' of '+todo.length+'…';
    try{const f0=p.files[p.pick];const blob=await shrink(f0);const r=await retry(()=>assets.upload(blob));let hi=null;if(blob!==f0){hi=(await retry(()=>assets.upload(f0))).id}
      await retry(()=>db.doc('ships/'+p.id).update({img:r.id,imgHi:hi}));ok++;p.on=false;p.has=true}
    catch(err){bad++;console.log('import failed',p.id,err)}
  }
  busy=false;$('i-prog').textContent='Done: '+ok+' uploaded'+(bad?', '+bad+' failed (try again)':'')+'.';
  renderPlan();
});
$('nopic').addEventListener('click',()=>{filter=filter==='nopic'?'all':'nopic';
  document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===filter));
  $('nopic').textContent=tr(filter==='nopic'?'showall':'nopic');$('more').open=false;render()});
document.addEventListener('click',e=>{if(!e.target.closest('#more'))$('more').open=false});
$('wfile').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';$('more').open=false;if(!f||!db)return;
  let data;try{data=JSON.parse(await f.text())}catch{$('wmsg').textContent='That file is not valid JSON.';return}
  if(!data||typeof data!=='object'){$('wmsg').textContent='That file has no ship data.';return}
  const S=v=>String(v??'').slice(0,300);
  const todo=ships.filter(s=>data[s.id]&&typeof data[s.id]==='object');let ok=0,bad=0;
  for(const s of todo){
    const w=data[s.id];
    const c=w.current&&typeof w.current==='object'?w.current:{};
    const clean={title:S(w.title),url:S(w.url),fetched:S(w.fetched),current:{standalone:S(c.standalone),warbond:S(c.warbond),availability:S(c.availability)},
      prices:(Array.isArray(w.prices)?w.prices:[]).slice(0,80).map(r=>({date:S(r.date),cost:S(r.cost),insurance:S(r.insurance),availability:S(r.availability),sale:S(r.sale)})),
      timeline:(Array.isArray(w.timeline)?w.timeline:[]).slice(0,120).map(t=>{const o={date:S(t.date),text:S(t.text).slice(0,1200)};if(t.textFr)o.textFr=S(t.textFr).slice(0,1400);return o})};
    $('wmsg').textContent='Importing wiki data '+(ok+bad+1)+' of '+todo.length+'…';
    try{await retry(()=>db.doc('ships/'+s.id).update({wiki:clean}));ok++}catch(err){bad++;console.log('wiki import failed',s.id,err)}
  }
  $('wmsg').textContent='Wiki data imported for '+ok+' ships'+(bad?', '+bad+' failed (import again to retry)':'')+'.';
});
$('clean').addEventListener('click',async()=>{
  $('more').open=false;$('cbox').hidden=true;
  if(!full){$('wmsg').textContent='Still loading the ship list, try again in a moment.';return}
  $('wmsg').textContent='Checking stored pictures…';
  try{
    const r=await assets.list();const used=usedAssetIds();
    unused=(r.assets||[]).filter(a=>a&&a.id&&!used.has(a.id));
    const mb=unused.reduce((t,a)=>t+(a.sizeBytes||0),0)/1048576;
    if(!unused.length){$('wmsg').textContent='No unused pictures: every stored picture is shown on a card.';return}
    $('wmsg').textContent=unused.length+' stored pictures ('+mb.toFixed(1)+' MB) are not used by any card. '+used.size+' pictures in use will be kept. Deleting is permanent.';
    $('cbox').hidden=false;
  }catch(err){$('wmsg').textContent='Could not list pictures ('+(err?.code||'error')+').'}
});
$('cno').addEventListener('click',()=>{$('cbox').hidden=true;$('wmsg').textContent='';unused=[]});
$('cgo').addEventListener('click',async()=>{
  $('cbox').hidden=true;const used=usedAssetIds();
  const todo=unused.filter(a=>!used.has(a.id));let ok=0,bad=0;
  for(const a of todo){
    $('wmsg').textContent='Deleting '+(ok+bad+1)+' of '+todo.length+'…';
    try{await retry(()=>assets.delete(a.id));ok++}catch(err){bad++;if(err?.code==='rate_limited')await sleep(3000)}
  }
  unused=[];$('wmsg').textContent='Deleted '+ok+' unused pictures'+(bad?', '+bad+' failed (run the clean-up again)':'')+'.';
});
$('pub').addEventListener('click',async()=>{
  $('more').open=false;
  if(!full){$('wmsg').textContent='Still loading the ship list, try again in a moment.';return}
  $('wmsg').textContent='Saving a public copy of '+ships.length+' ships…';
  try{
    const art=await claude.use('artifact');
    if(!art){$('wmsg').textContent='Updating the public copy is not available in this view.';return}
    const src=await (await fetch('index.html',{cache:'no-store'})).text();
    const keep=['name','mfr','year','status','eta','ry','patch','notes','img','imgHi','order','wiki','specs','ingame','insurance','paints','gallery','stage','prevStage','pipeNote','nextLabel','stageOut','stageNew','mia','pipeOnly','gate','pipeAt','desc'];
    const data=ships.map(s=>{const o={id:s.id};keep.forEach(k=>{if(s[k]!==undefined&&s[k]!==null&&s[k]!=='')o[k]=s[k]});return o});
    const json=JSON.stringify({at:new Date().toISOString().slice(0,10),ships:data}).replace(/</g,'\\u003c');
    const re=/(<script id="snap" type="application\/json">)[\s\S]*?(<\/script>)/;
    if(!re.test(src)){$('wmsg').textContent='Could not find the public copy slot in the page.';return}
    const out=src.replace(re,(m,a,b)=>a+json+b);
    await art.publish(out);
    $('wmsg').textContent='Public copy updated. The page will reload.';
  }catch(err){$('wmsg').textContent='Could not update the public copy ('+(err?.code||err?.message||'error')+').'}
});


/* ---- export website (.zip) ---- */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function makeZip(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
  for(const f of files){const nm=enc.encode(f.name),crc=crc32(f.data),sz=f.data.length;
    const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,sz,true);h.setUint32(22,sz,true);h.setUint16(26,nm.length,true);
    parts.push(h.buffer,nm,f.data);
    const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,sz,true);c.setUint32(24,sz,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    cen.push(c.buffer,nm);off+=30+nm.length+sz}
  const csz=cen.reduce((a,b)=>a+b.byteLength,0);const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,csz,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cen,e.buffer],{type:'application/zip'})}
const EXT={'image/webp':'webp','image/png':'png','image/jpeg':'jpg','image/jpg':'jpg','image/gif':'gif','image/avif':'avif'};
const fsafe=n=>String(n||'').replace(/[\\/:*?"<>|#%]+/g,'-').replace(/\s+/g,' ').trim().replace(/^\.+/,'')||'untitled';
$('expweb').addEventListener('click',async()=>{
  $('more').open=false;const say=t=>{$('wmsg').textContent=t};
  if(!full){say('Still loading the ship list, try again in a moment.');return}
  try{
    say('Preparing the website…');
    const man=await (await fetch('web/manifest.json',{cache:'no-store'})).json();
    const out=[];
    const ver=Date.now();for(const rel of man){const r=await fetch('web/'+rel,{cache:'no-store'});if(!r.ok)throw new Error('missing '+rel);let data=new Uint8Array(await r.arrayBuffer());if(rel==='index.html'){data=new TextEncoder().encode(new TextDecoder().decode(data).replace('src="data/ships.js"','src="data/ships.js?v='+ver+'"').replace('src="assets/js/app.js"','src="assets/js/app.js?v='+ver+'"').replace('href="assets/css/style.css"','href="assets/css/style.css?v='+ver+'"'))}out.push({name:rel,data})}
    const keep=['name','mfr','year','status','eta','ry','patch','notes','img','imgHi','order','wiki','specs','ingame','paints','gallery','stage','prevStage','pipeNote','nextLabel','stageOut','stageNew','mia','pipeOnly','gate','pipeAt','desc'];
    const want=new Map();const used=new Set();
    const plan=(id,dir,base)=>{if(!id||want.has(id))return;const nm=fsafe(base);let c=nm,n=2;while(used.has((dir+'/'+c).toLowerCase())){c=nm+' ('+n+')';n++}used.add((dir+'/'+c).toLowerCase());want.set(id,dir+'/'+c)};
    const data=ships.map(s=>{const o={id:s.id};keep.forEach(k=>{if(s[k]!==undefined&&s[k]!==null&&s[k]!=='')o[k]=s[k]});
      const sn=fsafe(((mfrOf(s)||'')+' '+s.name).trim());
      if(o.img)plan(o.img,'images/ships',sn);if(o.imgHi)plan(o.imgHi,'images/ships/hd',sn);
      if(Array.isArray(o.paints)){o.paints=o.paints.filter(p=>p&&p.img).map(p=>{plan(p.img,'images/paints/'+sn,p.name||'Paint');const q={img:p.img};if(p.hi){q.hi=p.hi;plan(p.hi,'images/paints/'+sn+'/hd',p.name||'Paint')}if(p.name)q.name=p.name;return q});if(!o.paints.length)delete o.paints}
      if(Array.isArray(o.gallery)){o.gallery=o.gallery.filter(p=>p&&p.img).map((p,i)=>{plan(p.img,'images/promo/'+sn,String(i+1));return {img:p.img}});if(!o.gallery.length)delete o.gallery}
      return o});
    let types={};try{const r=assets?await assets.list():null;(r?.assets||[]).forEach(a=>{if(a&&a.id)types[a.id]=a.contentType})}catch{}
    const list=[...want.keys()],files={};let k=0,done=0,bad=0;
    await Promise.all(Array.from({length:8},async()=>{while(k<list.length){const id=list[k++];
      try{const r=await fetch(blobURL(id));if(!r.ok)throw 0;const ct=(r.headers.get('content-type')||'').split(';')[0];const ext=EXT[types[id]]||EXT[ct]||'webp';
        const path=want.get(id)+'.'+ext;out.push({name:path,data:new Uint8Array(await r.arrayBuffer())});files[id]=path}catch{bad++}
      done++;if(done%10===0)say('Collecting pictures '+done+' of '+list.length+'…')}}));
    const day=new Date().toISOString().slice(0,10);
    const json=JSON.stringify({at:day,files,ships:data});
    const enc=new TextEncoder();
    out.push({name:'data/ships.js',data:enc.encode('window.SNAP='+json+';\n')},{name:'.nojekyll',data:new Uint8Array(0)},
      {name:'README.md',data:enc.encode("# Star Citizen Ship Tracker\n\nEvery Star Citizen ship and vehicle by release year, with development status, prices and paints.\n\n**Live site:** https://tomaerospace.github.io/Sherman-Ship-Tracker/\n\nLast export: "+day+" · "+data.length+" ships\n\n## Folders\n\n| Folder | What's inside |\n|---|---|\n| `index.html` | The page |\n| `assets/css/` | Styles |\n| `assets/js/` | Page code |\n| `assets/img/logos/` | Star Citizen, Squadron 42, community and Sherman logos |\n| `assets/img/logos/manufacturers/` | Manufacturer logos |\n| `data/ships.js` | Ship list (names, status, specs, prices, paint names) |\n| `images/ships/` | One picture per ship, named `Manufacturer Ship` |\n| `images/paints/<ship>/` | Paint pictures, one folder per ship |\n| `images/promo/<ship>/` | Promotional pictures, one folder per ship |\n\nThe site is updated by exporting it from the private tracker and replacing these files.\n\n---\n\nMade by Angtom – Powered by the Sherman Breaker Tools.\n\nMade by the Community: this is unofficial Star Citizen fan content, not approved by or associated with Cloud Imperium Games.\n")});
    say('Building the zip…');const zip=makeZip(out);const fn='star-citizen-ship-site.zip';
    if(dls)await dls.save({filename:fn,data:zip});else{const a=document.createElement('a');a.href=URL.createObjectURL(zip);a.download=fn;a.click()}
    say('Website exported: '+data.length+' ships, '+Object.keys(files).length+' pictures ('+(zip.size/1048576).toFixed(1)+' MB)'+(bad?', '+bad+' pictures could not be read':'')+'.');
  }catch(err){say('Could not export the website ('+(err?.code||err?.message||'error')+').')}
});
/* ---- image library ---- */
function usedAssetIds(){const u=new Set();for(const s of ships){if(s.img)u.add(s.img);if(s.imgHi)u.add(s.imgHi);for(const k of ['paints','gallery'])for(const p of (s[k]||[])){if(p?.img)u.add(p.img);if(p?.hi)u.add(p.hi)}}return u}
function assetUse(){const m=new Map();const add=(id,u)=>{if(!id)return;if(!m.has(id))m.set(id,[]);m.get(id).push(u)};
  for(const s of ships){add(s.img,{k:'main',s,t:'picture'});add(s.imgHi,{k:'main',s,t:'full-size picture'});
    for(const p of (s.paints||[])){add(p?.img,{k:'paint',s,t:p.name||'paint'});add(p?.hi,{k:'paint',s,t:(p.name||'paint')+' (full size)'})}
    for(const p of (s.gallery||[])){add(p?.img,{k:'gal',s,t:'promo'});add(p?.hi,{k:'gal',s,t:'promo (full size)'})}}return m}
let ALA=[],ALU=new Map(),alF='all',alN=240,alSel=new Set(),alLast=-1,alShown=[],alGone=new Set();
function alItems(){const q=($('alq').value||'').trim().toLowerCase();
  return ALA.filter(a=>!alGone.has(a.id)).filter(a=>{const u=ALU.get(a.id)||[];
    if(alF==='unused'&&u.length)return false;if(['main','paint','gal'].includes(alF)&&!u.some(x=>x.k===alF))return false;
    if(q&&!u.some(x=>String(x.s.name).toLowerCase().includes(q)||String(x.t).toLowerCase().includes(q)))return false;return true})}
function alRender(){
  alShown=alItems();const mb=ALA.reduce((t,a)=>t+(a.sizeBytes||0),0)/1048576;
  $('alsum').textContent=ALA.length+' images · '+mb.toFixed(0)+' MB · '+ALA.filter(a=>!(ALU.get(a.id)||[]).length).length+' not used'+(alShown.length!==ALA.length?' · '+alShown.length+' shown':'');
  $('algrid').innerHTML=alShown.slice(0,alN).map((a,i)=>{const u=ALU.get(a.id)||[];const tg=!u.length?'not used':u[0].k==='main'?'ship':u[0].k==='paint'?'paint':'promo';
    const desc=u.length?[...new Set(u.map(x=>x.s.name))].slice(0,2).join(', ')+(u.length>1?' +'+(u.length-1):'')+' · '+esc(u[0].t):'No ship uses it';
    return '<div class="alc'+(alSel.has(a.id)?' sel':'')+(u.length?'':' un')+'" data-ai="'+i+'" data-id="'+esc(a.id)+'"><img loading="lazy" alt="" src="'+blobURL(a.id)+'"><span class="ck">'+(alSel.has(a.id)?'✓':'')+'</span><span class="tg">'+tg+'</span><div class="m"><b>'+esc(desc.split(' · ')[0])+'</b><br>'+(desc.split(' · ')[1]||'')+' · '+Math.round((a.sizeBytes||0)/1024)+' KB</div></div>'}).join('');
  $('almore').hidden=alShown.length<=alN;$('almore').textContent='Show more ('+(alShown.length-alN)+' left)';alSelUI()}
function alSelUI(){$('alsel').textContent=alSel.size+' selected';$('aldel').disabled=!alSel.size;$('aldel').textContent='Delete '+(alSel.size||'')+' selected'}
async function alOpen(){$('more').open=false;$('ald').showModal();$('algrid').innerHTML='<p class="small">Loading stored images…</p>';alSel.clear();alGone.clear();alN=240;
  try{const r=await assets.list();ALA=(r.assets||[]).filter(a=>a&&a.id&&/^image\//.test(a.contentType||'image/'));ALA.reverse();ALU=assetUse();alRender()}catch(err){$('algrid').innerHTML='<p class="small">Could not list images ('+esc(err?.code||'error')+').</p>'}}
$('alib').addEventListener('click',alOpen);$('alx').addEventListener('click',()=>$('ald').close());
$('alq').addEventListener('input',()=>{alN=240;alRender()});
$('alf').addEventListener('click',e=>{const b=e.target.closest('[data-af]');if(!b)return;alF=b.dataset.af;$('alf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));alN=240;alLast=-1;alRender()});
$('almore').addEventListener('click',()=>{alN+=240;alRender()});
$('algrid').addEventListener('click',e=>{const c=e.target.closest('.alc');if(!c)return;const i=+c.dataset.ai;
  const setOne=(j,on)=>{const a=alShown[j];if(!a)return;on?alSel.add(a.id):alSel.delete(a.id);const el=$('algrid').querySelector('[data-ai="'+j+'"]');if(el){el.classList.toggle('sel',on);el.querySelector('.ck').textContent=on?'✓':''}};
  const on=!alSel.has(alShown[i].id);
  if(e.shiftKey&&alLast>=0){const [a,b]=[Math.min(alLast,i),Math.max(alLast,i)];for(let j=a;j<=b;j++)setOne(j,true)}else setOne(i,on);
  alLast=i;alSelUI()});
$('alall').addEventListener('click',()=>{alShown.forEach(a=>alSel.add(a.id));alRender()});
$('alnone').addEventListener('click',()=>{alSel.clear();alRender()});
$('aldel').addEventListener('click',async()=>{
  const ids=[...alSel];if(!ids.length)return;const usedN=ids.filter(id=>(ALU.get(id)||[]).length).length;
  if(!confirm('Delete '+ids.length+' image'+(ids.length>1?'s':'')+(usedN?' ('+usedN+' used by ships, paints or galleries: they will be removed there too)':'')+'? This can’t be undone.'))return;
  $('aldel').disabled=true;const del=new Set(ids);
  // 1) update ship documents first, in parallel
  const touched=ships.filter(s=>del.has(s.img)||del.has(s.imgHi)||(s.paints||[]).some(p=>del.has(p.img)||del.has(p.hi))||(s.gallery||[]).some(p=>del.has(p.img)||del.has(p.hi)));
  const upd=s=>{const o={};if(del.has(s.img)){o.img=null;o.imgHi=null}else if(del.has(s.imgHi))o.imgHi=null;
    if((s.paints||[]).some(p=>del.has(p.img)||del.has(p.hi)))o.paints=(s.paints||[]).filter(p=>!del.has(p.img)).map(p=>del.has(p.hi)?(({hi,...r})=>r)(p):p);
    if((s.gallery||[]).some(p=>del.has(p.img)||del.has(p.hi)))o.gallery=(s.gallery||[]).filter(p=>!del.has(p.img)).map(p=>del.has(p.hi)?(({hi,...r})=>r)(p):p);return o};
  let done=0,bad=0;const total=ids.length;
  const pool=async(items,fn,n)=>{let k=0;await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(k<items.length){const it=items[k++];await fn(it)}}))};
  $('alprog').textContent='Updating '+touched.length+' ships…';
  await pool(touched,async s=>{try{await retry(()=>db.doc('ships/'+s.id).update(upd(s)))}catch{}},6);
  // 2) delete files, 8 at a time, hide them as they go
  await pool(ids,async id=>{for(let a=0;a<5;a++){try{await assets.delete(id);alGone.add(id);alSel.delete(id);const el=$('algrid').querySelector('[data-id="'+CSS.escape(id)+'"]');if(el)el.classList.add('gone');break}catch(err){if(err?.code==='rate_limited'||err?.code==='store_unavailable'){await sleep(1200*(a+1));continue}bad++;break}}
    done++;if(done%10===0||done===total)$('alprog').textContent='Deleted '+(done-bad)+' of '+total+'…'},8);
  ALA=ALA.filter(a=>!alGone.has(a.id));setTimeout(()=>{ALU=assetUse();alRender();$('alprog').textContent='Deleted '+(total-bad)+' image'+(total-bad>1?'s':'')+(bad?', '+bad+' failed (try again)':'')+'.'},600)});
/* ---- paint manager ---- */
let pmN=60;
const PM_MAKERS=['aegis','anvil','drake','rsi','misc','origin','crusader','argo','aopoa','esperia','tumbril','greycat','kruger','consolidated','mirai','banu','gatac'];
function pmGroups(){const G=new Map();for(const s of ships){for(const p of (s.paints||[])){if(!p||!p.img)continue;let g=G.get(p.img);if(!g){g={img:p.img,hi:p.hi,name:p.name,file:p.file,names:new Set(),ids:[]};G.set(p.img,g)}g.names.add(p.name);g.ids.push(s.id)}}
  return [...G.values()].map(g=>{const nm=ships.filter(s=>g.ids.includes(s.id)).map(s=>s.name);const w=String(g.name||'').toLowerCase();
    const issues=[];if(g.names.size>1)issues.push('different names on different ships');if(/^(livery|paint)?$/.test(w.trim()))issues.push('no real name');
    if(/^(mk|i|ii|iii|iv|v)\b/.test(w)||PM_MAKERS.some(m=>w.startsWith(m+' ')))issues.push('name starts with a ship or maker word');
    if(nm.some(n=>w.split(/\s+/)[0]&&n.toLowerCase().split(/\s+/).includes(w.split(/\s+/)[0])))issues.push('name starts with a ship name');
    return{...g,shipNames:nm,issues}}).sort((a,b)=>String(a.shipNames[0]||'').localeCompare(String(b.shipNames[0]||''))||String(a.name).localeCompare(String(b.name)))}
function pmRender(){
  const q=($('pmq').value||'').trim().toLowerCase(),only=$('pmiss').checked;
  let L=pmGroups();const total=L.length,bad=L.filter(g=>g.issues.length).length;
  if(q)L=L.filter(g=>String(g.name).toLowerCase().includes(q)||g.shipNames.some(n=>n.toLowerCase().includes(q))||String(g.file||'').toLowerCase().includes(q));
  if(only)L=L.filter(g=>g.issues.length);
  $('pmsum').textContent=total+' paints · '+bad+' likely problems'+(q||only?' · '+L.length+' shown':'');
  $('pmlist').innerHTML=L.slice(0,pmN).map(g=>'<div class="pmr'+(g.issues.length?' warn':'')+'" data-img="'+esc(g.img)+'"><img loading="lazy" alt="" src="'+blobURL(g.img)+'" data-pmz="1"><div>'+
    '<input type="text" value="'+esc(g.name)+'" data-pmn="1" aria-label="Paint name">'+
    (g.issues.length?'<p class="small pmwarn">⚠ '+esc(g.issues.join(' · '))+'</p>':'')+(g.file?'<p class="small">'+esc(g.file)+'</p>':'')+
    '<div class="pmsh">'+g.ids.map(id=>'<span>'+esc(ships.find(s=>s.id===id)?.name||id)+'<button type="button" data-pmrm="'+esc(id)+'" title="Remove from this ship">×</button></span>').join('')+
    '<input type="text" list="pmships" placeholder="+ add to a ship…" data-pmadd="1"></div></div>'+
    '<div style="display:flex;flex-direction:column;gap:6px"><button type="button" class="btn" data-pmdel="1">Delete paint</button></div></div>').join('');
  $('pmmore').hidden=L.length<=pmN;$('pmmore').textContent='Show more ('+(L.length-pmN)+' left)';
}
async function pmEdit(img,fn){
  const touched=ships.filter(s=>(s.paints||[]).some(p=>p.img===img)||fn.add===s.id);
  for(const s of touched){let L=(s.paints||[]).slice();L=fn(L,s);if(L)await retry(()=>db.doc('ships/'+s.id).update({paints:L}))}
}
$('pman').addEventListener('click',()=>{$('more').open=false;pmN=60;$('pmships').innerHTML=ships.filter(s=>!s.pipeOnly).map(s=>'<option value="'+esc(s.name)+'">').join('');pmRender();$('pmd').showModal()});
$('pmx').addEventListener('click',()=>$('pmd').close());
$('pmq').addEventListener('input',()=>{pmN=60;pmRender()});$('pmiss').addEventListener('change',()=>{pmN=60;pmRender()});
$('pmmore').addEventListener('click',()=>{pmN+=60;pmRender()});
$('pmlist').addEventListener('change',async e=>{const row=e.target.closest('.pmr');if(!row||!db)return;const img=row.dataset.img;
  if(e.target.dataset.pmn){const nm=e.target.value.trim();if(!nm)return;e.target.disabled=true;
    try{await pmEdit(img,L=>L.map(p=>p.img===img?{...p,name:nm}:p))}catch{}e.target.disabled=false;setTimeout(pmRender,300)}
  else if(e.target.dataset.pmadd){const sh=shipByRef(e.target.value);e.target.value='';if(!sh)return;const g=pmGroups().find(x=>x.img===img);if(!g||g.ids.includes(sh.id))return;
    const it={name:g.name,img:g.img};if(g.hi)it.hi=g.hi;if(g.file)it.file=g.file;const L=(sh.paints||[]).slice();L.push(it);try{await retry(()=>db.doc('ships/'+sh.id).update({paints:L}))}catch{}setTimeout(pmRender,300)}});
$('pmlist').addEventListener('click',async e=>{const row=e.target.closest('.pmr');if(!row)return;const img=row.dataset.img;
  if(e.target.dataset.pmz){const g=pmGroups().find(x=>x.img===img);openZoom([{src:blobURL(g?.hi||img),cap:g?.name||'',id:g?.hi||img,fn:g?.name}],0);return}
  const rm=e.target.closest('[data-pmrm]');if(rm&&db){const id=rm.dataset.pmrm;const s=ships.find(x=>x.id===id);if(!s)return;try{await retry(()=>db.doc('ships/'+id).update({paints:(s.paints||[]).filter(p=>p.img!==img)}))}catch{}setTimeout(pmRender,300);return}
  if(e.target.closest('[data-pmdel]')&&db){const g=pmGroups().find(x=>x.img===img);if(!g||!confirm('Delete “'+g.name+'” from '+g.ids.length+' ship(s)?'))return;
    for(const id of g.ids){const s=ships.find(x=>x.id===id);if(s)try{await retry(()=>db.doc('ships/'+id).update({paints:(s.paints||[]).filter(p=>p.img!==img)}))}catch{}}setTimeout(pmRender,300)}});
$('imp').addEventListener('click',()=>{$('more').open=false;$('i-prog').textContent='';if(plan.length)renderPlan();$('idlg').showModal()});
$('i-close').addEventListener('click',()=>{if(!busy)$('idlg').close()});
$('idlg').addEventListener('cancel',e=>{if(busy)e.preventDefault()});

document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('sct-lang',lang)}catch{};applyLang();render();if(view==='bl')renderBL();if($('dlg').open&&editing!==undefined){const s=editing;if(s){$('dt').textContent=tr($('save').hidden?'details':'edit');renderWiki(s)}}}));
applyLang();
if(hasSnap){ships=snap.ships.map(s=>({...s,year:Number(s.year)||0}));render()}
function applyInfo(j){if(!j||!j.ships)return;for(const s of ships){const e=j.ships[s.id];if(!e)continue;const w=Object.assign({},e.wiki_extra||{});if(e.wiki_url)w.url=e.wiki_url;if(e.current_price&&Object.keys(e.current_price).length)w.current=e.current_price;if(Array.isArray(e.price_history))w.prices=e.price_history;if(Array.isArray(e.timeline))w.timeline=e.timeline.map(t=>({date:t.date||'',text:t.text||'',textFr:t.text_fr||''}));s.wiki=w;if(e.specs&&Object.keys(e.specs).length)s.specs=e.specs;if(e.gold_standard&&e.gold_standard.date)s.gold=e.gold_standard;{const r=String(e.release_type||'').toLowerCase();if(r)s.rtype=r.includes('concept')?'concept':r.includes('straight')||r==='stf'?'straight':s.rtype}if(e.ingame&&Object.keys(e.ingame).length)s.ingame=e.ingame}}
function applyPaints(j){if(!j||!j.ships)return;Object.assign(snap.files=snap.files||{},j.files||{});for(const s of ships)Object.assign(s,j.ships[s.id]||{})}
if(hasSnap)fetch('data/paints.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{applyPaints(j);try{if($('vw').open&&vcur)renderView()}catch{}}).catch(()=>{});
if(hasSnap)fetch('data/ships_info.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{applyInfo(j);render();try{if($('vw').open&&vcur){vcur=ships.find(x=>x.id===vcur.id)||vcur;renderView()}}catch{}}).catch(()=>{});
roKey='updated';roArg=snap&&snap.at||'';applyLang();$('imgctl').hidden=true;
if(!hasSnap)$('list').innerHTML='<p class="note">No ships yet.</p>';
}

(function(){
const $=id=>document.getElementById(id),q=s=>document.querySelector(s);
const bar=q('.bar'),chips=$('chips'),sortby=q('.sortby'),qrow=q('.qrow'),mfrs=q('.mfrs'),mtogs=q('.mtogs'),meter=$('meter'),more=$('more'),add=$('add');
if(!bar||q('.tbar'))return;
bar.after(meter);
const tb=document.createElement('div');tb.className='tbar';
meter.after(tb);{const mk=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};const fb=mk('<button type="button" id="fbtn" aria-expanded="false" aria-controls="fpanel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg><span id="fbtnt">Sort &amp; filter</span><span id="fbtnn" hidden></span><i class="car" aria-hidden="true">▾</i></button>'),gb=mk('<button type="button" id="goldtog" aria-pressed="false"><i aria-hidden="true">★</i>Gold Standard<b id="goldn"></b></button>'),cl=mk('<button type="button" id="fclear" hidden></button>'),fp=mk('<div id="fpanel" hidden><div class="frow"><div class="fgrp" id="fg-sort"><h3 id="fh-sort"></h3></div><div class="fgrp" id="fg-show"><h3 id="fh-show"></h3></div></div><div class="fgrp" id="fg-mf"></div><div class="fgrp" id="frt" hidden><h3 id="fh-rt"></h3><div class="fchips" id="frts"></div></div><div class="fgrp"><h3 id="fh-cat"></h3><div class="fchips" id="fcat"></div></div><div class="fgrp" id="frole" hidden><h3 id="froleh"></h3><div class="fchips" id="froles"></div></div></div>');
tb.append(qrow,fb,cl,fp);{const o=mk('<div class="sortby ordby" role="group"><div class="seg"><button type="button" data-ord="0"></button><button type="button" data-ord="1"></button></div></div>');fp.querySelector('#fg-sort').append(sortby,o)}fp.querySelector('#fg-show').append(mtogs);mtogs.append(gb);fp.querySelector('#fg-mf').append(mfrs)}
if(more)tb.append(more);if(add)tb.append(add);
{const cs=[...chips.querySelectorAll(':scope > .chip')];const g1=document.createElement('div'),g2=document.createElement('div');g1.className='cg';g2.className='cg';const g3=document.createElement('div');g3.className='cg';cs.forEach((c,i)=>(i<3?g1:i<9?g2:g3).append(c));[g1,g2,g3].forEach((g,i)=>{const w=document.createElement('div'),h=document.createElement('h3');w.className='cgw';h.id='cgt'+i;w.append(h,g);chips.append(w)})}
document.body.classList.add('ui2','ui2r');document.dispatchEvent(new Event('fpready'));
function fill(){const bigs=[...document.querySelectorAll('#stats > .stat')].map(e=>{const b=e.querySelector('.big');return b?b.textContent.trim():''});const vl=document.querySelector('[data-i=vmk]');if(vl)$('vchips').dataset.label=vl.textContent;
 [...chips.querySelectorAll('.chip')].forEach((c,i)=>{let b=c.querySelector('.cnt');if(!b){b=document.createElement('b');b.className='cnt';c.append(b)}b.textContent=bigs[i]||''})}
new MutationObserver(fill).observe($('stats'),{childList:true,subtree:true,characterData:true});fill();
})();

