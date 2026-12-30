/* =========================================================
   DATA
   ========================================================= */
  //iluaksdgj
const LEVELS = [
  {name:'Seedling', threshold:0,   desc:'Everyday basics — eggs, toast, and simple sides'},
  {name:'Sprout',   threshold:180, desc:'Building confidence — pastas, stir-fries, and weeknight wins'},
  {name:'Sprig',    threshold:360, desc:'Weeknight mains — curries, tacos, and one-pot meals'},
  {name:'Bloom',    threshold:540, desc:'Dinner-party starters — risotto, gnocchi, and fish'},
  {name:'Harvest',  threshold:720, desc:'Showpiece mains — roasts, braises, and layered bakes'},
  {name:'Sage',     threshold:900, desc:'Master-level dishes — confit, Wellington, and beyond'},
];
const KITCHEN_TOOLS = [
  {id:'skillet', name:'Skillet / Frying Pan', desc:'Your go-to pan for searing, sautéing, and frying on the stovetop.', tips:['Preheat before adding oil for a better sear.','Use medium-high for most sautéing; lower heat for delicate eggs.','Don\'t overcrowd — food steams instead of browning.'], keywords:['skillet','frying pan','nonstick pan','large pan','medium pan','heavy pan','dry pan','in a pan']},
  {id:'wok', name:'Wok', desc:'A curved pan built for high-heat stir-frying, tossing, and quick cooking.', tips:['Get the wok smoking-hot before adding oil.','Keep ingredients moving — stir-fry is fast.','Add aromatics first, then protein, then vegetables.'], keywords:['wok']},
  {id:'dutch-oven', name:'Dutch Oven', desc:'A heavy lidded pot for braising, stewing, and one-pot meals.', tips:['Great for low-and-slow cooking on the stovetop or in the oven.','The heavy lid traps moisture for tender braises.','Can go from stovetop to oven seamlessly.'], keywords:['dutch oven']},
  {id:'stockpot', name:'Stock Pot', desc:'A tall pot for boiling pasta, simmering soup, and cooking in volume.', tips:['Use plenty of salted water for pasta — it should taste like the sea.','Bring to a rolling boil before adding pasta.','Reserve pasta water before draining for silky sauces.'], keywords:['large pot','medium pot','pot of','stock pot','same pot','in a pot']},
  {id:'whisk', name:'Whisk', desc:'For blending, emulsifying, and smoothing sauces, eggs, and batters.', tips:['Whisk in one direction for even mixing.','Add liquids slowly when making roux-based sauces.','A balloon whisk works best for incorporating air.'], keywords:['whisk']},
  {id:'spatula', name:'Spatula', desc:'For flipping, folding, scraping, and moving food without scratching your pan.', tips:['Use a fish spatula for delicate proteins.','Silicone works on nonstick; metal for cast iron.','Scrape the fond (browned bits) when deglazing.'], keywords:['spatula']},
  {id:'cutting-board', name:'Cutting Board', desc:'A stable surface for chopping, slicing, and all your prep work.', tips:['Place a damp towel underneath to prevent slipping.','Use separate boards for raw meat and vegetables.','Keep your knife sharp — a dull blade is more dangerous.'], keywords:['cutting board']},
  {id:'knife', name:'Chef\'s Knife', desc:'The workhorse knife for most chopping, slicing, and mincing tasks.', tips:['Pinch the blade with thumb and index finger for control.','Use a rocking motion for herbs and garlic.','Keep fingers curled under (the claw grip) to stay safe.'], keywords:['knife','paring knife']},
  {id:'oven', name:'Oven', desc:'For roasting, baking, and finishing dishes at steady, even heat.', tips:['Always preheat — most recipes assume a hot oven.','Use the middle rack for even cooking.','An oven thermometer helps if yours runs hot or cold.'], keywords:['oven','preheat the oven','heat oven','heated oven','heat the oven']},
  {id:'broiler', name:'Broiler', desc:'Top-down intense heat for toasting, browning, and melting.', tips:['Watch closely — broilers go from golden to burnt fast.','Keep food 4–6 inches from the heating element.','Great for finishing cheese, melting, and quick toasts.'], keywords:['broiler']},
  {id:'griddle', name:'Griddle', desc:'A flat cooking surface ideal for pancakes, eggs, and batch cooking.', tips:['Low, steady heat prevents burning batters.','Wait until the surface is fully heated before ladling batter.','A light swipe of oil between batches prevents sticking.'], keywords:['griddle']},
  {id:'sheet-pan', name:'Sheet Pan', desc:'A rimmed baking tray for roasting vegetables and proteins together.', tips:['Spread ingredients in a single layer for browning.','Line with parchment for easy cleanup.','Rotate the pan halfway through for even roasting.'], keywords:['sheet pan','baking sheet','rimmed baking sheet','wire rack','sheet pan inside']},
  {id:'blender', name:'Blender', desc:'For puréeing soups, sauces, and smooth mixtures.', tips:['Let hot soup cool slightly before blending.','Blend in batches and never fill past the max line.','Start on low speed, then increase to avoid splashing.'], keywords:['blender','purée','puree']},
  {id:'grill', name:'Grill', desc:'Open-flame cooking for smoky char and outdoor flavor.', tips:['Oil the grates to prevent sticking.','Let meat rest after grilling for juicier results.','Keep the lid closed on a gas grill for even heat.'], keywords:['grill','grate','gas grill']},
  {id:'mixing-bowl', name:'Mixing Bowl', desc:'For combining ingredients before they hit the heat.', tips:['Use a wide, shallow bowl for whisking eggs.','Room-temperature ingredients mix more evenly.','Stainless steel stays cool for whipping cream.'], keywords:['mixing bowl','medium bowl','large bowl','shallow bowl','in a bowl']},
  {id:'wooden-spoon', name:'Wooden Spoon', desc:'For stirring, deglazing, and scraping without damaging cookware.', tips:['Perfect for deglazing — scrape up all the flavorful bits.','Won\'t scratch nonstick or enamel surfaces.','Use the flat edge to stir thick sauces and stews.'], keywords:['wooden spoon']},
];
 
const DISHES = window.DISHES || [];

const BADGES = [
  {id:'first', name:'First Bite', desc:'Cook your very first dish', check:s=>s.completed.length>=1},
  {id:'streak3', name:'Three in a Row', desc:'Reach a 3-day streak', check:s=>s.streak>=3},
  {id:'week',  name:'One Week Strong', desc:'Reach a 7-day streak', check:s=>s.streak>=7},
  {id:'month', name:'One Month Flame', desc:'Reach a 30-day streak', check:s=>s.streak>=30},
  {id:'ten', name:'Double Digits', desc:'Cook 10 recipes', check:s=>s.completed.length>=10},
  {id:'twentyfive', name:'Quarter Chef', desc:'Cook 25 recipes', check:s=>s.completed.length>=25},
  {id:'fifty', name:'Fifty Plates Club', desc:'Cook 50 recipes', check:s=>s.completed.length>=50},
  {id:'all54', name:'Menu Master', desc:'Cook all 54 recipes', check:s=>s.completed.length>=DISHES.length},
  {id:'lvl0', name:'Seedling Graduate', desc:'Finish every Seedling-level dish (9 recipes)', check:s=>DISHES.filter(d=>dishLevel(d)===0).every(d=>s.completed.includes(d.id))},
  {id:'lvl1', name:'Sprout Graduate', desc:'Finish every Sprout-level dish (9 recipes)', check:s=>DISHES.filter(d=>dishLevel(d)===1).every(d=>s.completed.includes(d.id))},
  {id:'lvl2', name:'Sprig Graduate', desc:'Finish every Sprig-level dish (9 recipes)', check:s=>DISHES.filter(d=>dishLevel(d)===2).every(d=>s.completed.includes(d.id))},
  {id:'lvl3', name:'Bloom Graduate', desc:'Finish every Bloom-level dish (9 recipes)', check:s=>DISHES.filter(d=>dishLevel(d)===3).every(d=>s.completed.includes(d.id))},
  {id:'lvl4', name:'Harvest Graduate', desc:'Finish every Harvest-level dish (9 recipes)', check:s=>DISHES.filter(d=>dishLevel(d)===4).every(d=>s.completed.includes(d.id))},
  {id:'lvl5', name:'Sage Graduate', desc:'Finish every Sage-level dish (9 recipes)', check:s=>DISHES.filter(d=>dishLevel(d)===5).every(d=>s.completed.includes(d.id))},
  {id:'vintner', name:'Master Sage', desc:'Reach the top level', check:s=>levelIndex(s.xp)>=LEVELS.length-1},
  {id:'xp500', name:'Rising Star', desc:'Earn 500 total XP', check:s=>s.xp>=500},
  {id:'xp1000', name:'XP All-Star', desc:'Earn 1,000 total XP', check:s=>s.xp>=1000},
  {id:'post1', name:'Recipe Contributor', desc:'Submit your first recipe for review', check:s=>(s.recipesPosted||0)>=1},
  {id:'post5', name:'Community Cook', desc:'Submit 5 recipes for review', check:s=>(s.recipesPosted||0)>=5},
  {id:'post15', name:'Recipe Powerhouse', desc:'Submit 15 recipes for review', check:s=>(s.recipesPosted||0)>=15},
  {id:'community1', name:'First Bite Together', icon:'🤝', desc:'Cook your first community recipe', check:s=>(s.communityCompletions||0)>=1},
  {id:'community5', name:'A Seat at Every Table', icon:'🍽️', desc:'Cook 5 community recipes', check:s=>(s.communityCompletions||0)>=5},
  {id:'scout5', name:'Recipe Scout', icon:'🔎', desc:'Explore 5 different community recipes', check:s=>(s.communityViewedRecipes||[]).length>=5},
  {id:'scout20', name:'Curious Palate', icon:'🧭', desc:'Explore 20 different community recipes', check:s=>(s.communityViewedRecipes||[]).length>=20},
  {id:'vote1', name:'First Cheer', icon:'👏', desc:'Cast your first challenge vote', check:s=>(s.challengeVotesCount||0)>=1},
  {id:'vote5', name:'Kitchen Supporter', icon:'💚', desc:'Vote in 5 weekly challenges', check:s=>(s.challengeVotesCount||0)>=5},
  {id:'entry1', name:'Into the Ring', icon:'🏁', desc:'Enter your first weekly challenge', check:s=>(s.challengeEntriesCount||0)>=1},
  {id:'entry3', name:'Challenge Regular', icon:'🏆', desc:'Enter 3 weekly challenges', check:s=>(s.challengeEntriesCount||0)>=3},
  {id:'crowd5', name:'Crowd Favorite', icon:'💫', desc:'Earn 5 votes on a challenge entry', check:s=>(s.challengeEntryVotes||0)>=5},
  {id:'crowd10', name:'People’s Choice', icon:'🌟', desc:'Earn 10 votes on a challenge entry', check:s=>(s.challengeEntryVotes||0)>=10},
];

const MASTERY_STYLES = [
  {id:'searing', name:'Searing & sautéing', icon:'🔥', test:t=>/\b(sear(?:ed|ing)?|saute(?:ed|ing)?|pan[- ]?fry|brown(?:ed|ing) in a pan)\b/.test(t)},
  {id:'roasting', name:'Roasting', icon:'🥘', test:t=>/\b(roast(?:ed|ing)?|sheet pan)\b/.test(t)},
  {id:'baking', name:'Baking', icon:'🥖', test:t=>/\b(bak(?:e|ed|ing)|bread|cake|pastry)\b/.test(t)},
  {id:'stirfry', name:'Stir-frying', icon:'🥢', test:t=>/\b(stir[- ]?fry|wok)\b/.test(t)},
  {id:'simmering', name:'Slow simmering', icon:'🍲', test:t=>/\b(simmer(?:ed|ing)?|brais(?:e|ed|ing)|stew(?:ed|ing)?)\b/.test(t)},
  {id:'grilling', name:'Grilling', icon:'🍢', test:t=>/\b(grill(?:ed|ing)?|barbecue|bbq)\b/.test(t)}
];
const MASTERY_STEPS = [
  {count:1, title:'Apprentice'},
  {count:3, title:'Confident'},
  {count:5, title:'Master'}
];
const THEME_OPTIONS = [
  ['green','Green','#2F9163','🌿'],['blue','Blue','#2F6BDB','🔵'],['violet','Violet','#7351D9','🟣'],['rose','Rose','#D1427A','🌸'],['orange','Orange','#D9691F','🟠'],['mono','Mono','#26251E','⚫'],['red','Red','#D64545','🔴'],['yellow','Yellow','#B78B12','🟡'],['teal','Teal','#168C85','🩵'],['pink','Pink','#D24D9A','💗'],['indigo','Indigo','#4C58B8','🔷'],['lime','Lime','#629B26','🟢']
];
const COSMETICS = [
  ...THEME_OPTIONS.map(([accent,name,color,icon])=>({id:'theme-'+accent,type:'theme',name,icon,cost:accent==='green'?0:45,desc:`A ${name.toLowerCase()} palette with its own soft ambient background.`,theme:{accent},color})),
  {id:'outline-chive', type:'outline', name:'Chive Stitch', icon:'🪴', cost:0, desc:'A simple green profile outline.'},
  {id:'outline-sprout', type:'outline', name:'Fresh Sprout', icon:'🌱', cost:0, desc:'A soft mint ring around your profile photo.'},
  {id:'outline-lavender', type:'outline', name:'Lavender Edge', icon:'🪻', cost:0, desc:'A gentle violet profile outline.'},
  {id:'outline-honey', type:'outline', name:'Honey Gold', icon:'✨', cost:50, desc:'A golden ring for your profile photo.'},
  {id:'outline-berry', type:'outline', name:'Berry Glaze', icon:'🍇', cost:70, desc:'A bright berry-colored outline.'},
  ...[['blue','#6394F0','🔹'],['rose','#E8789F','🌷'],['orange','#E7954B','🟠'],['teal','#53B9AD','🩵'],['violet','#9A7AE2','🟣'],['silver','#A9ADB7','⚪']].map(([name,color,icon])=>({id:'outline-'+name,type:'outline',name:name[0].toUpperCase()+name.slice(1)+' Ring',icon,cost:55,desc:`A clean ${name} ring around your profile photo.`,color})),
  {id:'effect-none', type:'effect', name:'No effect', icon:'○', cost:0, desc:'Keep your profile clean and simple.'},
  {id:'effect-petal', type:'effect', name:'Petal Pop', icon:'🌸', cost:0, desc:'A tiny floral accent on your profile photo.'},
  {id:'effect-glow', type:'effect', name:'Soft Glow', icon:'💡', cost:100, desc:'A warm halo around your profile photo.'},
  {id:'effect-sparkle', type:'effect', name:'Starlight', icon:'✦', cost:140, desc:'A subtle sparkle for your profile.'},
  {id:'completion-spark', type:'completion', name:'Spark Shower', icon:'✨', cost:55, desc:'A bright burst of stars when you finish a recipe.'},
  {id:'completion-petal', type:'completion', name:'Petal Burst', icon:'🌸', cost:75, desc:'Colorful petals float across your completion.'},
  {id:'completion-flame', type:'completion', name:'Golden Flame', icon:'🔥', cost:95, desc:'A warm flame and glowing embers celebrate each dish.'},
  ...[['ember','#E85C32','🔥'],['ocean','#4388E8','💧'],['violet','#A36BE8','💜'],['mint','#40AD78','🍃'],['rose','#E45D8D','💗']].map(([name,color,icon])=>({id:'streak-'+name,type:'streak',name:name[0].toUpperCase()+name.slice(1)+' Flame',icon,cost:35,desc:`Set your streak flame to ${name}.`,color})),
  {id:'streak-default',type:'streak',name:'Classic Flame',icon:'🔥',cost:0,desc:'The original warm streak flame.',color:'#F07832'}
];
 
/* =========================================================
   STATE  (in-memory only — see note in the UI)
   ========================================================= */
const users = {};      // { username: { username, email, password, xp, streak, completed:[], completionDates:[], badges:[], currentGroup:0, checks:{} } }
let currentUser = null;
let screen = 'landing';     // landing | login | signup | app
let appView = 'home';       // home | browse | path | schedule | shop | profile | leaderboard
let scheduleWeekOffset = 0;
let selectedScheduleDays = new Set();
let scheduleDragStart = -1;
let scheduleDragActive = false;
let scheduleDragListenerBound = false;
let scheduleBrowseMode = false;
let schedulePickerRecipeId = null;
let schedulePickerDays = new Set();
let rewardNotifications = [];
let activeThemeUser = '';
let avatarOpen = false;
let activeDishId = null;    // dish currently open in the recipe flow
let dishStage = 'overview'; // overview | cooking | checking | denied | completed
let lastCompletion = null;  // { dish, leveledUp, newLevelIdx, newBadges } for the completed page
let activeYieldAmount = null; // currently selected serving amount for the dish in the cooking page
let leaderboardRows = null;   // cached rows for the Leaderboard tab
let leaderboardLoading = false;
let socialIndex = {};         // username -> public card from Firestore index doc
let socialGroups = {};        // groupId -> group
let lbMode = 'alltime';       // weekly | alltime
let lbTieSeed = 1;
let viewingUser = null;
let profileOrigin = 'leaderboard';
let adminUsers = null;        // cached user list for the Admin page
let adminLoading = false;
let adminQuery = '';          // search text on the Admin page
let adminUserId = null;       // uid of the user whose completions the admin is viewing
let adminCompletions = null;  // that user's completion records (null = still loading)
let adminBusy = false;        // a ban / unban request is running
let adminError = '';
let recipeComments = [];
let recipeCommentsLoading = false;
let commentPhotoChecked = false;
let adminComments = null;
let groupFormOpen = false;
let joinCodeInput = '';
let activeGroupId = null;
let socialNotice = '';
let socialBusy = false;
let recipeDraftPhoto = '';
let completionPhoto = '';        // photo the user must attach before finishing a recipe
let checkRunId = 0;              // id of the latest photo check, so stale results get ignored
let checkResult = null;          // { complete, reason, error } from the last photo check
let recipeDraftName = '';
let recipeDraftIngredients = '';
let recipeDraftInstructions = '';
let recipeDraftTime = '';
let recipeDraftServings = '4';
let recipeDraftMacros = { calories:'', protein:'', carbs:'', fat:'', saturatedFat:'', fiber:'', sugar:'', sodium:'', cholesterol:'' };
let recipeMacroState = '';      // '' | 'loading' while the "Estimate macros" button is working
let recipeOutForReview = false;
let recipeUploadStage = 'form';   // form | checking | live | rejected | error
let recipeUploadResult = null;    // { reason, category, name } shown on the live / rejected / error pages
let recipeUploadRunId = 0;        // id of the latest moderation run, so stale results get ignored
let communityDishes = [];
let communityLoading = false;
let browseQuery = '';
let viewShouldAnimate = false;
let lastViewToken = '';
let challengeEntries = null;
let challengePastEntries = null;
let challengeOptions = [];
let challengeVote = null;
let challengeRecipeChoice = '';
let challengeLoading = false;
let challengeBusy = false;
let challengeNotice = '';
let challengeSettlementWeek = '';
let challengeSettlementPromise = null;
let xpWatchUid = '';
let xpWatchUnsubscribe = null;
let xpWatchQuietUntil = 0;
let xpVisualUid = '';
let xpVisualValue = null;
let xpVisualQueue = [];
let xpVisualRunning = false;
let lastClickPoint = { x: Math.round(window.innerWidth * 0.5), y: Math.round(window.innerHeight * 0.5) };
let lastClickAt = 0;

document.addEventListener('pointerdown', event => {
  lastClickPoint = { x: event.clientX, y: event.clientY };
  lastClickAt = Date.now();
}, true);

const WEEKLY_CHALLENGES = [
  'Best breakfast under $10',
  'Coziest one-pot meal',
  'Best 15-minute lunch',
  'Your best homemade pasta',
  'Best weeknight dinner for two',
  'Most colorful veggie dish',
  'Best comfort food remake',
  'Best sweet treat to share',
  'A satisfying meatless dinner',
  'Best dish with five ingredients',
  'Your signature sandwich',
  'Best soup for a chilly day',
  'A meal-prep lunch you look forward to',
  'Best crispy potatoes',
  'A bright citrus dish',
  'Your favorite family recipe',
  'Best dish made in one pan',
  'A fresh salad that eats like a meal',
  'Best homemade pizza night',
  'A budget-friendly dinner for four',
  'Best cozy baked pasta',
  'A dish inspired by your hometown',
  'Best savory breakfast',
  'Your best no-oven recipe',
  'A colorful rice bowl',
  'Best homemade dumplings or potstickers',
  'A meal that uses pantry staples',
  'Best chocolate dessert',
  'A quick dinner after a long day',
  'Best dish with fresh herbs',
  'Your favorite way to cook beans',
  'A picnic-ready recipe',
  'Best crispy chicken dish',
  'A comforting bowl of noodles',
  'Best brunch to share',
  'A dish with a little heat',
  'Best homemade dip and snack',
  'A simple fish or seafood dinner',
  'Best roasted vegetable dish',
  'A one-pot meal under $15',
  'Your best celebration cake',
  'A creative leftover makeover',
  'Best taco night',
  'A warming curry',
  'Best homemade bread or biscuits',
  'A fresh summer-inspired dish',
  'Best cozy winter dinner',
  'Your most colorful dessert',
  'A restaurant favorite made at home',
  'Best dish to bring to a potluck',
  'A simple recipe a beginner can nail',
  'Your best Sunday dinner'
];
const CHALLENGE_PLACEMENT_XP = [500, 400, 300, 250, 200, 175, 150, 125, 100, 75];
const CHALLENGE_PLACEMENT_COINS = [100, 80, 60, 45, 35, 30, 25, 20, 15, 10];
 
function levelIndex(xp){
  let idx = 0;
  for(let i=0;i<LEVELS.length;i++){ if(xp>=LEVELS[i].threshold) idx=i; }
  return idx;
}
function unlockedLevelIndex(s){
  let level = 0;
  while(level < LEVELS.length - 1){
    const tier = levelTier(level);
    const finalGroup = levelEndGroup(level);
    const finalRowHasCompletion = DISHES.some(d =>
      d.tier === tier && d.group === finalGroup && dishCompleted(s, d.id)
    );
    if(!finalRowHasCompletion) break;
    level++;
  }
  return level;
}
function currentPathGroup(s){
  const level = unlockedLevelIndex(s);
  const tier = levelTier(level);
  let group = levelStartGroup(level);
  while(group < levelEndGroup(level)){
    const rowHasCompletion = DISHES.some(d =>
      d.tier === tier && d.group === group && dishCompleted(s, d.id)
    );
    if(!rowHasCompletion) break;
    group++;
  }
  return group;
}
function maxGroupInTier(tier){
  const groups = DISHES.filter(d=>d.tier===tier).map(d=>d.group);
  return groups.length ? Math.max(...groups) : 0;
}
function todayStr(){ return new Date().toISOString().slice(0,10); }
function dayDiff(a,b){ return Math.round((new Date(b)-new Date(a))/86400000); }
 
/* Cloud sync uses only window.createUser, window.getUserData, and window.editUserData. */
const INDEX_ID = '__gv_index';
const GROUPS_ID = '__gv_groups';
const CIRCLE_GOAL = 'Most XP this week';
function circleDocId(code){
  return 'circle_' + String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function jsStr(s){
  return String(s == null ? '' : s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
}
function currentWeekId(){
  const d = new Date();
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return date.getUTCFullYear() + '-W' + String(weekNo).padStart(2, '0');
}
function mondayForWeekId(weekId){
  const match = String(weekId || '').match(/^(\d{4})-W(\d{2})$/);
  if(!match) return new Date();
  const jan4 = new Date(Date.UTC(Number(match[1]), 0, 4));
  const mondayOffset = (jan4.getUTCDay() + 6) % 7;
  jan4.setUTCDate(jan4.getUTCDate() - mondayOffset + (Number(match[2]) - 1) * 7);
  return jan4;
}
function weekIdForDate(date){
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return d.getUTCFullYear() + '-W' + String(weekNo).padStart(2, '0');
}
function previousWeekId(weekId){
  const monday = mondayForWeekId(weekId);
  monday.setUTCDate(monday.getUTCDate() - 7);
  return weekIdForDate(monday);
}
function challengeTitle(weekId){
  const anchor = mondayForWeekId('2026-W42');
  const current = mondayForWeekId(weekId);
  const n = Math.floor((current - anchor) / (7 * 86400000));
  return WEEKLY_CHALLENGES[((n % WEEKLY_CHALLENGES.length) + WEEKLY_CHALLENGES.length) % WEEKLY_CHALLENGES.length];
}
function awardXP(s, amount){
  const xp = Math.max(0, Math.round(Number(amount) || 0));
  if(!s || !xp) return;
  const previousXP = Number(s.xp) || 0;
  ensureWeek(s);
  s.xp = (Number(s.xp) || 0) + xp;
  s.weeklyXp = (Number(s.weeklyXp) || 0) + xp;
  animateXPGain(s, xp, previousXP);
}
function ensureProgressState(s){
  if(!s) return;
  s.completed = Array.isArray(s.completed) ? s.completed : [];
  s.completionDates = Array.isArray(s.completionDates) ? s.completionDates : [];
  s.coins = Math.max(0, Math.floor(Number(s.coins) || 0));
  s.badges = Array.isArray(s.badges) ? s.badges : [];
  s.mastery = s.mastery && typeof s.mastery === 'object' ? s.mastery : {};
  s.masteryMilestones = s.masteryMilestones && typeof s.masteryMilestones === 'object' ? s.masteryMilestones : {};
  s.communityViewedRecipes = Array.isArray(s.communityViewedRecipes) ? s.communityViewedRecipes : [];
  s.communityCompletions = Math.max(0, Number(s.communityCompletions) || 0);
  s.challengeVotesCount = Math.max(0, Number(s.challengeVotesCount) || 0);
  s.challengeEntriesCount = Math.max(0, Number(s.challengeEntriesCount) || 0);
  s.challengeEntryVotes = Math.max(0, Number(s.challengeEntryVotes) || 0);
  s.ownedCosmetics = Array.isArray(s.ownedCosmetics) ? s.ownedCosmetics : [];
  s.unlockedRecipes = Array.isArray(s.unlockedRecipes) ? s.unlockedRecipes : [];
  const legacyThemes = {'theme-garden':'theme-green','theme-midnight':'theme-green','theme-citrus':'theme-orange','theme-bluehour':'theme-blue','theme-berry':'theme-violet'};
  THEME_OPTIONS.forEach(([accent])=>{legacyThemes['theme-light-'+accent]='theme-'+accent;legacyThemes['theme-dark-'+accent]='theme-'+accent;});
  const priorThemeId = s.equippedCosmetics && s.equippedCosmetics.theme;
  if(!s.themeMode) s.themeMode = ['theme-midnight','theme-bluehour','theme-berry'].includes(priorThemeId) || String(priorThemeId||'').startsWith('theme-dark-') || (s.theme && s.theme.mode==='dark') ? 'dark' : 'light';
  s.themeMode = s.themeMode === 'dark' ? 'dark' : 'light';
  s.ownedCosmetics = s.ownedCosmetics.map(id=>legacyThemes[id]||id);
  ['theme-green','outline-chive','outline-sprout','outline-lavender','effect-none','effect-petal','streak-default'].forEach(id => {
    if(!s.ownedCosmetics.includes(id)) s.ownedCosmetics.push(id);
  });
  s.equippedCosmetics = s.equippedCosmetics && typeof s.equippedCosmetics === 'object' ? s.equippedCosmetics : {};
  if(legacyThemes[s.equippedCosmetics.theme]) s.equippedCosmetics.theme = legacyThemes[s.equippedCosmetics.theme];
  if(!s.equippedCosmetics.theme || !s.ownedCosmetics.includes(s.equippedCosmetics.theme)) s.equippedCosmetics.theme = 'theme-green';
  if(!s.equippedCosmetics.outline || !s.ownedCosmetics.includes(s.equippedCosmetics.outline)) s.equippedCosmetics.outline = 'outline-chive';
  if(!s.equippedCosmetics.effect || !s.ownedCosmetics.includes(s.equippedCosmetics.effect)) s.equippedCosmetics.effect = 'effect-none';
  if(!s.equippedCosmetics.completion) s.equippedCosmetics.completion = '';
  if(!s.equippedCosmetics.streak || !s.ownedCosmetics.includes(s.equippedCosmetics.streak)) s.equippedCosmetics.streak = 'streak-default';
  s.mealSchedule = s.mealSchedule && typeof s.mealSchedule === 'object' ? s.mealSchedule : {};
}
function applyUserTheme(s){
  if(!s) return;
  ensureProgressState(s);
  if(activeThemeUser === s.username && window.Theme) return;
  const selected = COSMETICS.find(item => item.id === s.equippedCosmetics.theme && item.type === 'theme');
  if(window.Theme) window.Theme.apply({mode:s.themeMode || 'light',accent:selected ? selected.theme.accent : 'green'});
  activeThemeUser = s.username || currentUser || '';
}
function awardCoins(s, amount){
  const coins = Math.max(0, Math.floor(Number(amount) || 0));
  if(!s || !coins) return 0;
  ensureProgressState(s);
  s.coins += coins;
  return coins;
}
function rewardNotification(kind, name, description, icon){
  return {kind, name, description, icon:icon || (kind === 'badge' ? '🏅' : '✨')};
}
function queueRewardNotifications(items){
  if(!Array.isArray(items) || !items.length) return;
  const first = rewardNotifications.length === 0;
  rewardNotifications = rewardNotifications.concat(items);
  if(first) spawnConfettiGlobal();
}
function awardEligibleBadges(s){
  if(!s) return [];
  ensureProgressState(s);
  const earned = BADGES.filter(b => !s.badges.includes(b.id) && b.check(s));
  earned.forEach(b => s.badges.push(b.id));
  queueRewardNotifications(earned.map(b => rewardNotification('badge', b.name, b.desc, b.icon || '🏅')));
  return earned;
}
function recipeTextForMastery(dish){
  return [dish && dish.name, dish && dish.desc, dish && dish.ingredients, dish && dish.steps, dish && dish.instructions].filter(Boolean).join(' ').toLowerCase();
}
function detectToolsForDish(dish){
  const text = recipeTextForMastery(dish);
  return KITCHEN_TOOLS.filter(tool => tool.keywords.some(keyword => text.includes(String(keyword).toLowerCase())));
}
function awardRecipeMastery(s, dish){
  if(!s || !dish) return [];
  ensureProgressState(s);
  const toolTargets = detectToolsForDish(dish).map(tool => ({id:'tool-'+tool.id,name:tool.name,icon:'🛠️'}));
  const text = recipeTextForMastery(dish);
  const styleTargets = MASTERY_STYLES.filter(style => style.test(text)).map(style => ({id:'style-'+style.id,name:style.name,icon:style.icon}));
  const earned = [];
  toolTargets.concat(styleTargets).forEach(target => {
    const count = Number(s.mastery[target.id] || 0) + 1;
    s.mastery[target.id] = count;
    const milestone = MASTERY_STEPS.find(step => step.count === count);
    const key = target.id + ':' + count;
    if(milestone && !s.masteryMilestones[key]){
      s.masteryMilestones[key] = true;
      earned.push(rewardNotification('mastery', target.name + ' · ' + milestone.title, count + ' recipes completed with this tool or technique.', target.icon));
    }
  });
  queueRewardNotifications(earned);
  return earned;
}
function getXPVisualValue(s){
  const uid = s && (s.uid || currentUser);
  if(uid && xpVisualUid === uid && Number.isFinite(xpVisualValue)) return xpVisualValue;
  return Number(s && s.xp) || 0;
}
function animateXPGain(s, amount, baseXP){
  const uid = s && (s.uid || currentUser);
  if(!uid) return;
  if(xpVisualUid !== uid){ xpVisualUid = uid; xpVisualValue = Number(baseXP) || 0; xpVisualQueue = []; }
  if(screen !== 'app') { xpVisualValue = Number(s.xp) || 0; return; }
  const points = Math.max(1, Math.round(Number(amount) || 0));
  const start = Date.now() - lastClickAt < 2500
    ? { ...lastClickPoint }
    : { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight * .58) };
  xpVisualQueue.push({ uid, earned: points, start });
  drainXPVisualQueue();
}
async function drainXPVisualQueue(){
  if(xpVisualRunning) return;
  xpVisualRunning = true;
  while(xpVisualQueue.length){
    const item = xpVisualQueue.shift();
    const live = users[currentUser];
    if(screen !== 'app' || !live || live.uid !== item.uid){
      if(xpVisualUid === item.uid) xpVisualValue = Number(live && live.xp) || xpVisualValue;
      continue;
    }
    let target = document.querySelector('.app-topbar .xp-bar-wrap');
    if(!target || target.getBoundingClientRect().width === 0) target = document.querySelector('.app-topbar .pill.level');
    if(!target){ xpVisualValue = Number(live.xp) || xpVisualValue; continue; }
    const rect = target.getBoundingClientRect();
    const end = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const particleCount = Math.min(item.earned, 18);
    const particles = Array.from({ length: particleCount }, (_, index) => {
      const particle = document.createElement('span');
      particle.className = 'xp-particle';
      particle.textContent = '+1 XP';
      particle.style.left = item.start.x + 'px';
      particle.style.top = item.start.y + 'px';
      document.body.appendChild(particle);
      return { particle, index };
    });
    await Promise.all(particles.map(({ particle, index }) => new Promise(resolve => {
      const angle = (Math.PI * 2 * index / particleCount) + Math.random() * .24;
      const burstDistance = 76 + Math.random() * 92;
      const burstX = Math.cos(angle) * burstDistance;
      const burstY = Math.sin(angle) * burstDistance;
      const dx = end.x - item.start.x, dy = end.y - item.start.y;
      const animation = particle.animate([
        { transform: 'translate(0,0) scale(.18)', opacity: 0 },
        { transform: `translate(${burstX}px,${burstY}px) scale(1.12)`, opacity: 1, offset: .24 },
        { transform: `translate(${burstX}px,${burstY}px) scale(1)`, opacity: 1, offset: .4 },
        { transform: `translate(${dx}px,${dy}px) scale(.16)`, opacity: .08 }
      ], { duration: 1250 + Math.random() * 250, delay: Math.random() * 100, easing: 'cubic-bezier(.18,.75,.22,1)', fill: 'forwards' });
      animation.onfinish = resolve;
      animation.oncancel = resolve;
    })));
    particles.forEach(({ particle }) => particle.remove());
    const current = users[currentUser];
    if(current && current.uid === item.uid && screen === 'app'){
      xpVisualValue = (Number(xpVisualValue) || 0) + item.earned;
      render(false);
      requestAnimationFrame(() => {
        let hitTarget = document.querySelector('.app-topbar .xp-bar-wrap');
        if(!hitTarget || hitTarget.getBoundingClientRect().width === 0) hitTarget = document.querySelector('.app-topbar .pill.level');
        if(!hitTarget) return;
        hitTarget.classList.remove('xp-bar-hit');
        void hitTarget.offsetWidth;
        hitTarget.classList.add('xp-bar-hit');
        const label = document.createElement('span');
        label.className = 'xp-gain-label';
        label.textContent = '+' + item.earned + ' XP';
        (hitTarget.classList.contains('pill') ? hitTarget : hitTarget.parentElement).appendChild(label);
        setTimeout(() => label.remove(), 850);
      });
    }
    await new Promise(resolve => setTimeout(resolve, 120));
  }
  xpVisualRunning = false;
}
function watchCurrentUserXP(s){
  if(!s || !s.uid || !window.watchUserXP || xpWatchUid === s.uid) return;
  if(xpWatchUnsubscribe) xpWatchUnsubscribe();
  xpWatchUid = s.uid;
  let initial = true;
  xpWatchUnsubscribe = window.watchUserXP(s.uid, cloud => {
    if(initial){ initial = false; return; }
    if(!currentUser || !users[currentUser] || users[currentUser].uid !== s.uid) return;
    const live = users[currentUser];
    const remoteXP = Number(cloud.xp) || 0;
    const delta = remoteXP - (Number(live.xp) || 0);
    live.weekId = cloud.weekId || live.weekId;
    live.weeklyXp = Number(cloud.weeklyXp) || 0;
    if(delta > 0){
      const oldXP = Number(live.xp) || 0;
      live.xp = remoteXP;
      if(Date.now() > xpWatchQuietUntil) animateXPGain(live, delta, oldXP);
      if(awardEligibleBadges(live).length) syncUserProfile(currentUser, live);
      persistLocal();
      publishPublicCard(live);
      render(false);
    }
  });
}
function ensureWeek(s){
  if(!s) return;
  const w = currentWeekId();
  if(s.weekId !== w){ s.weekId = w; s.weeklyXp = 0; }
}
function weekResetLabel(){
  const now = new Date();
  const day = now.getDay();
  const daysUntilMon = (8 - day) % 7 || 7;
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilMon, 0, 0, 0, 0);
  const ms = Math.max(0, next - now);
  const hrs = Math.floor(ms / 3600000);
  const days = Math.floor(hrs / 24);
  if(days >= 1) return days + ' day' + (days===1?'':'s') + ' left this week';
  return Math.max(1, hrs) + 'h left this week';
}
function hueFromName(name){
  const n = name || '?';
  let h = 0;
  for(let i=0;i<n.length;i++) h = (h * 31 + n.charCodeAt(i)) % 360;
  return h;
}
function safePhotoSrc(photo){
  const src = String(photo || '').trim();
  if(!src) return '';
  return /^data:image\//i.test(src) || /^blob:/i.test(src) || /^https?:\/\//i.test(src) ? src : '';
}
function avatarHTML(name, photo, cls, size){
  const label = (name || '?').slice(0,1).toUpperCase();
  const dim = size ? `width:${size}px;height:${size}px;` : '';
  const src = safePhotoSrc(photo);
  if(src){
    return `<div class="${cls}" style="${dim}background:hsl(${hueFromName(name)},42%,36%);"><img src="${src}" alt="${esc(label)}" onerror="this.style.display='none';this.parentElement.style.background='hsl(${hueFromName(name)},42%,36%)';this.parentElement.innerHTML='<span style=\'display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-weight:700;\'>${esc(label)}</span>';"></div>`;
  }
  return `<div class="${cls}" style="${dim}background:hsl(${hueFromName(name)},42%,36%);">${esc(label)}</div>`;
}
function persistLocal(){
  try{
    const out = {};
    if(currentUser && users[currentUser]){
      const { admin, ...safe } = users[currentUser];
      out[currentUser] = safe;
    }
    localStorage.setItem('gv_users', JSON.stringify(out));
    if(currentUser) localStorage.setItem('gv_session', currentUser);
    else localStorage.removeItem('gv_session');
  }catch(e){}
}
function isYou(name){
  return String(name || '').toLowerCase() === String(currentUser || '').toLowerCase();
}
function currentUserIsAdmin(){
  const s = currentUser && users[currentUser];
  return !!(s && s.admin === true);
}
function youChip(){
  return `<span class="you-chip">you</span>`;
}
function tieHash(name){
  let h = lbTieSeed || 1;
  const s = String(name || '');
  for(let i=0;i<s.length;i++) h = Math.imul(h, 31) + s.charCodeAt(i) | 0;
  return h;
}
function showNotice(msg){
  socialNotice = msg;
  render(false);
  setTimeout(()=>{ if(socialNotice===msg){ socialNotice=''; render(false);} }, 2800);
}
function waitFirestore(timeoutMs){
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      if(window.getUserData && window.editUserData && window.createUser) return resolve();
      if(Date.now() - start > (timeoutMs || 8000)) return reject(new Error('Cloud not ready'));
      setTimeout(tick, 50);
    };
    tick();
  });
}
function waitRecipes(timeoutMs){
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      if(window.createRecipe && window.editRecipeData && window.getRecipeData && window.listApprovedRecipes && window.incrementRecipeStat && window.getRecipeStats) return resolve();
      if(Date.now() - start > (timeoutMs || 8000)) return reject(new Error('Cloud not ready'));
      setTimeout(tick, 50);
    };
    tick();
  });
}
function parseIndex(data){
  const out = {};
  if(!data) return out;
  Object.keys(data).forEach(k => {
    if(k.indexOf('u_')!==0) return;
    const card = data[k];
    if(!card || typeof card !== 'object') return;
    const username = card.username || k.slice(2);
    out[username] = { ...card, username };
  });
  return out;
}
function parseGroups(data){
  const out = {};
  if(!data) return out;
  Object.keys(data).forEach(k => {
    if(k.indexOf('g_')!==0) return;
    const g = data[k];
    if(!g || typeof g !== 'object') return;
    out[g.id || k.slice(2)] = g;
  });
  return out;
}
function emailKey(email){
  return 'e_' + String(email||'').toLowerCase().replace(/[^a-z0-9]/g, '_');
}
async function refreshSocialIndex(){
  try{
    await waitFirestore();
    const res = await window.getUserData(INDEX_ID);
    socialIndex = parseIndex(res && res.data);
    const gres = await window.getUserData(GROUPS_ID);
    socialGroups = parseGroups(gres && gres.data);
  }catch(e){ console.log(e); }
}
function applyCloudUser(username, data, card){
  if(!username || !data) return;
  const incoming = { ...data };
  delete incoming.password;
  if(isYou(username) && users[currentUser]){
    users[currentUser] = { ...users[currentUser], ...incoming, username: currentUser, password: users[currentUser].password, admin: incoming.admin === true };
  } else {
    users[username] = { ...(users[username] || {}), ...incoming, username, password: undefined, admin: incoming.admin === true };
  }
  const live = users[username] || incoming;
  ensureProgressState(live);
  socialIndex[username] = {
    ...(card || socialIndex[username] || {}),
    uid: live.uid || (card && card.uid) || '',
    username,
    displayName: live.displayName || live.username || username,
    photo: live.photo || '',
    xp: live.xp || 0,
    weeklyXp: live.weeklyXp || 0,
    weekId: live.weekId,
    streak: live.streak || 0,
    cooked: (live.completed || []).length,
    bio: live.bio || '',
    badges: Array.isArray(live.badges) ? live.badges.length : (live.badges || 0),
    banned: live.banned === true && live.admin !== true
  };
}
async function hydrateAllUsersFromCloud(){
  await refreshSocialIndex();
  const cards = Object.values(socialIndex);
  await Promise.all(cards.map(async card => {
    if(!card || !card.uid) return;
    try{
      const r = await window.getUserData(card.uid);
      if(r && r.data) applyCloudUser(r.data.username || card.username, r.data, card);
    }catch(e){}
  }));
}
async function publishPublicCard(s){
  if(!s || !s.username) return;
  ensureWeek(s);
  try{
    await waitFirestore();
    const card = {
      uid: s.uid || '',
      username: s.username,
      displayName: s.displayName || s.username,
      photo: s.photo || '',
      xp: s.xp || 0,
      weeklyXp: s.weeklyXp || 0,
      weekId: s.weekId || currentWeekId(),
      streak: s.streak || 0,
      cooked: (s.completed || []).length,
      bio: s.bio || '',
      badges: (s.badges || []).length,
      updatedAt: Date.now()
    };
    const payload = { ['u_' + s.username]: card };
    if(s.email) payload[emailKey(s.email)] = s.username;
    await window.editUserData(INDEX_ID, payload);
    socialIndex[s.username] = card;
  }catch(e){ console.log(e); }
}
async function syncUserProfile(username, s){
  const u = s || users[username];
  if(!u) return;
  persistLocal();
  if(!u.uid){ await publishPublicCard(u); return; }
  try{
    await waitFirestore();
    ensureWeek(u);
    const { password, checks, admin, banned, bannedAt, bannedBy, ...rest } = u;
    await window.editUserData(u.uid, {
      ...rest,
      firestoresync: true,
      weeklyXp: u.weeklyXp || 0,
      weekId: u.weekId,
      photo: u.photo || '',
      bio: u.bio || '',
      groups: u.groups || []
    });
    await publishPublicCard(u);
  }catch(e){ console.log(e); }
}
function socialCardFor(name){
  const local = users[name];
  const cloud = socialIndex[name] || {};
  const week = currentWeekId();
  if(local){
    ensureWeek(local);
    return {
      username: name,
      uid: local.uid || cloud.uid || '',
      displayName: local.displayName || local.username || name,
      photo: local.photo || cloud.photo || '',
      xp: local.xp || 0,
      weeklyXp: local.weekId === week ? (local.weeklyXp || 0) : 0,
      weekId: local.weekId,
      streak: local.streak || 0,
      cooked: (local.completed || []).length,
      bio: local.bio || cloud.bio || '',
      badges: (local.badges || []).length
    };
  }
  return {
    username: name,
    uid: cloud.uid || '',
    displayName: cloud.displayName || name,
    photo: cloud.photo || '',
    xp: cloud.xp || 0,
    weeklyXp: cloud.weekId === week ? (cloud.weeklyXp || 0) : 0,
    weekId: cloud.weekId,
    streak: cloud.streak || 0,
    cooked: cloud.cooked || 0,
    bio: cloud.bio || '',
    badges: cloud.badges || 0
  };
}
/* ---------- Banned users are invisible to everyone ----------
   Hidden at READ time only (nothing is deleted), so unbanning brings back their rank,
   circle memberships, recipes and comments exactly as they were. Admins can't be banned. */
function isBannedCard(c){ return !!c && c.banned === true && c.admin !== true; }
function isBannedName(name){
  if(!name || isYou(name)) return false;
  const u = users[name];
  if(u && u.admin === true) return false;
  return isBannedCard(socialIndex[name]) || !!(u && u.banned === true);
}
function isBannedUid(uid){
  if(!uid) return false;
  const me = users[currentUser];
  if(me && me.uid === uid) return false;
  return Object.values(socialIndex).some(c => c && c.uid === uid && isBannedCard(c))
    || Object.values(users).some(u => u && u.uid === uid && u.banned === true && u.admin !== true);
}
function visibleMembers(g){
  return ((g && g.members) || []).filter(n => !isBannedName(n));
}
function visibleComments(){
  return recipeComments.filter(c => c.uid ? !isBannedUid(c.uid) : !isBannedName(c.username));
}
function visibleCommunityDishes(){
  return communityDishes.filter(d => !isBannedUid(d.authorUid) && !isBannedName(d.author));
}
// Admin just banned / unbanned someone: update what this tab already has cached.
function markBannedLocally(u, banned){
  if(!u || !u.username) return;
  if(users[u.username]) users[u.username].banned = banned;
  if(socialIndex[u.username]) socialIndex[u.username].banned = banned;
  leaderboardRows = null;
}
function allCookNames(){
  const set = {};
  Object.keys(socialIndex).forEach(n => set[n] = true);
  Object.keys(users).forEach(n => set[n] = true);
  return Object.keys(set).filter(n => !isBannedName(n)).sort((a,b)=>a.localeCompare(b));
}
function leaderboardEntries(mode){
  return allCookNames().map(n => {
    const c = socialCardFor(n);
    return { ...c, score: mode==='weekly' ? (c.weeklyXp||0) : (c.xp||0) };
  }).sort((a,b) => {
    const diff = (b.score||0) - (a.score||0);
    if(diff !== 0) return diff;
    return tieHash(a.username) - tieHash(b.username);
  });
}
 
/* =========================================================
   DATA DECODING
   Ingredients and steps are stored on each dish as a single
   template-literal string with a real line break (Enter)
   between each item, so a recipe can be edited or pasted in
   as a plain list. These two helpers detect those line breaks
   and split the string into the list the UI needs.
 
   Some dishes also list a "Yield:" line (and its amount, e.g.
   "4 servings") as the very first two lines of the ingredients
   block. parseIngredientsRaw() pulls those two lines out
   separately so they never show up as checkable ingredients —
   getYieldInfo() then turns that amount into data the cooking
   page can use to build a serving-size picker.
   ========================================================= */
function parseIngredientsRaw(dish){
  const lines = String(dish && dish.ingredients || '').split(/\n+/).map(s=>s.trim()).filter(Boolean);
  if(lines.length>=2 && /^yield:?$/i.test(lines[0])){
    const sections = parseRecipeSections(lines.slice(2).join('\n'));
    return { yieldLabel: lines[1], sections, list: sections.flatMap(section=>section.items) };
  }
  const sections = parseRecipeSections(lines.join('\n'));
  return { yieldLabel: null, sections, list: sections.flatMap(section=>section.items) };
}
function ingredientsList(dish){ return parseIngredientsRaw(dish).list; }
function recipeSectionTitle(line){
  const text = String(line || '').trim().replace(/^#{1,6}\s*/, '').replace(/^\*\*(.+)\*\*$/, '$1').trim();
  if(!text || text.length > 64) return null;
  const forMatch = text.match(/^for\s+(?:the\s+)?(.+?)[,;:]?$/i);
  const forWords = forMatch ? forMatch[1].trim().split(/\s+/).length : 0;
  const forTailHasInternalPunctuation = forMatch && /[,;:]/.test(forMatch[1]);
  if(forMatch && forWords <= 5 && (/[,:;]$/.test(text) || (forWords <= 4 && !forTailHasInternalPunctuation))) return forMatch[1].trim().replace(/[,;:]$/, '');
  const title = text.match(/^([\p{L}\p{N}][\p{L}\p{N}\s'’&()/-]{0,56})[:,]$/u);
  if(!title || title[1].trim().split(/\s+/).length > 5) return null;
  if(/^(add|bake|bring|chop|combine|cook|cut|drain|fold|garnish|heat|let|mix|place|pour|preheat|remove|return|season|serve|set|slice|spread|stir|toss|transfer|use|whisk)\b/i.test(title[1].trim())) return null;
  return title[1].trim();
}
function parseRecipeSections(text, filterItem){
  const sections = [];
  let current = { title: null, items: [] };
  String(text || '').split(/\n+/).forEach(rawLine=>{
    const line = rawLine.trim();
    if(!line) return;
    const title = recipeSectionTitle(line);
    if(title){
      if(current.items.length || current.title) sections.push(current);
      current = { title, items: [] };
      return;
    }
    if(!/^step\s+\d+/i.test(line) && (!filterItem || filterItem(line))) current.items.push(line);
  });
  if(current.items.length || current.title) sections.push(current);
  return sections;
}
function ingredientSections(dish){ return parseIngredientsRaw(dish).sections; }
function stepsSections(dish){ return parseRecipeSections(dish && dish.steps); }
function stepsList(dish){
  return stepsSections(dish).flatMap(section=>section.items);
}
function renderChecklistSections(dishId, field, sections, checks, readonly){
  let index = 0;
  return sections.map(section=>{
    const heading = section.title ? `<li class="check-section-heading">${esc(section.title)}</li>` : '';
    const items = section.items.map(text=>{
      const itemIndex = index++;
      return checklistItem(dishId, field, itemIndex, esc(text), checks[itemIndex], readonly);
    }).join('');
    return heading + items;
  }).join('');
}
 
/* =========================================================
   YIELD PARSING & INGREDIENT SCALING
   ========================================================= */
const yieldInfoCache = {};
function getYieldInfo(dish){
  if(Object.prototype.hasOwnProperty.call(yieldInfoCache, dish.id)) return yieldInfoCache[dish.id];
  const { yieldLabel } = parseIngredientsRaw(dish);
  let info = null;
  if(yieldLabel){
    const m = yieldLabel.match(/^(\d+(?:\.\d+)?)/);
    if(m) info = { amount: parseFloat(m[1]), label: yieldLabel };
  }
  yieldInfoCache[dish.id] = info;
  return info;
}
 
const UNICODE_FRACTIONS = { '¼':0.25, '½':0.5, '¾':0.75, '⅓':1/3, '⅔':2/3, '⅛':0.125, '⅜':0.375, '⅝':0.625, '⅞':0.875 };
const FRACTION_MAP = [ [0.125,'⅛'], [0.25,'¼'], [1/3,'⅓'], [0.375,'⅜'], [0.5,'½'], [0.625,'⅝'], [2/3,'⅔'], [0.75,'¾'], [0.875,'⅞'] ];
 
// Parses the leading whole-number / unicode-fraction quantity at the very
// start of an ingredient line (e.g. "2", "¾", "1 ½"). Returns null when the
// line doesn't start with a quantity (e.g. "Salt and black pepper").
function parseLeadingQuantity(str){
  const m = str.match(/^(\d+(?:\.\d+)?)?(?:\s*([¼½¾⅓⅔⅛⅜⅝⅞]))?/);
  if(!m) return null;
  const whole = m[1] ? parseFloat(m[1]) : 0;
  const frac = m[2] ? UNICODE_FRACTIONS[m[2]] : 0;
  if(whole === 0 && frac === 0) return null;
  return { value: whole + frac, matchLength: m[0].length };
}
// Turns a scaled decimal back into a friendly "2", "¾", or "1 ½" style string.
function decimalToFractionStr(value){
  if(value<=0) return '0';
  const whole = Math.floor(value+1e-6);
  const remainder = value-whole;
  if(remainder<0.03) return String(whole);
  let bestFrac=null, bestDiff=Infinity;
  for(const [dec,ch] of FRACTION_MAP){
    const diff = Math.abs(remainder-dec);
    if(diff<bestDiff){ bestDiff=diff; bestFrac=ch; }
  }
  if(bestFrac && bestDiff<0.06){
    return whole>0 ? whole+' '+bestFrac : bestFrac;
  }
  return String(Math.round(value*100)/100);
}
// Scales the leading quantity of an ingredient line by `factor`, leaving
// everything else (unit, name, notes) untouched. Lines with no leading
// quantity (e.g. "Salt and black pepper") are returned as-is.
function scaleIngredientText(text, factor){
  if(!factor || factor===1) return text;
  const q = parseLeadingQuantity(text);
  if(!q) return text;
  // First scaled value
  const scaledFirst = decimalToFractionStr(q.value*factor);
 
  // Look ahead for a " to <number>" range after the first quantity (e.g. "1 to 2 cups").
  const rest = text.slice(q.matchLength);
  const rangeMatch = rest.match(/^\s*(?:to)\s*(\d+(?:\.\d+)?|[¼½¾⅓⅔⅛⅜⅝⅞])/i);
  if(rangeMatch){
    // parse the second number (may be unicode fraction)
    const token = rangeMatch[1];
    let secondVal = null;
    if(Object.prototype.hasOwnProperty.call(UNICODE_FRACTIONS, token)) secondVal = UNICODE_FRACTIONS[token];
    else secondVal = parseFloat(token);
    if(!isNaN(secondVal)){
      const scaledSecond = decimalToFractionStr(secondVal*factor);
      // replace the leading "X to Y" with "scaledX to scaledY"
      const afterRange = rest.slice(rangeMatch[0].length);
      return scaledFirst + " to " + scaledSecond + afterRange;
    }
  }
 
  return scaledFirst + rest;
}
// Very small pluralizer for the yield unit word ("serving"/"servings",
// "sandwich"/"sandwiches", etc.) — good enough for the simple cases in
// this recipe set, not a general-purpose grammar engine.
function pluralizeUnit(word, amount){
  if(!word) return '';
  const singular = amount===1;
  const endsWithS = /s$/i.test(word);
  if(singular && endsWithS){
    if(/ies$/i.test(word)) return word.slice(0,-3)+'y';
    if(/(ches|shes|xes|ses)$/i.test(word)) return word.slice(0,-2);
    return word.slice(0,-1);
  }
  if(!singular && !endsWithS){
    if(/[^aeiou]y$/i.test(word)) return word.slice(0,-1)+'ies';
    if(/(ch|sh|x|s)$/i.test(word)) return word+'es';
    return word+'s';
  }
  return word;
}
function formatYieldLabel(dish, amount){
  const info = getYieldInfo(dish);
  if(!info) return '';
  let unit = info.label.replace(/^\d+(?:\.\d+)?\s*(to\s*\d+(?:\.\d+)?\s*)?/i,'').trim();
  if(!unit) unit = 'servings';
  return `${amount} ${pluralizeUnit(unit, amount)}`;
}
 
/* =========================================================
   RENDER
   ========================================================= */
function viewToken(){
  return [screen, appView, activeDishId||'', dishStage, viewingUser||'', adminUserId||'', activeGroupId||'', recipeOutForReview?'1':'0', recipeUploadStage].join('|');
}
function renderPrivacy(){
  return `<main class="privacy-page">
    <a href="/">Chyve home</a>
    <article>
<h1>Privacy Policy</h1>
<p class="dates">Effective Date: December 29, 2026<br>Last Updated: December 29, 2026</p>
<h2>1. Introduction</h2>
<p>Welcome to Chyve (&quot;Chyve,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). Chyve is a cooking education and community platform that allows users to learn cooking skills, discover and share recipes, complete cooking challenges, and track their progress.</p>
<p>We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains what information we collect, how we use it, how it is stored, and the circumstances under which it may be shared.</p>
<p>By using Chyve, you agree to the practices described in this Privacy Policy.</p>
<h2>2. Information We Collect</h2>
<p>We may collect the following categories of information:</p>
<h3>A. Account Information</h3>
<p>When you create an account or sign in using Google, we may collect:</p><ul>
<li>Name or display name.</li>
<li>Email address.</li>
<li>Profile picture, if provided.</li>
<li>Unique account identifiers.</li>
<li>Authentication information necessary to maintain your account.</li>
</ul>
<p>When using Google Sign-In, Chyve receives certain account information authorized by you through Google&#x27;s authentication process.</p>
<p>We do not collect or store your Google password.</p>
<h3>B. User-Generated Content</h3>
<p>When using Chyve, you may voluntarily provide:</p><ul>
<li>Recipes and cooking instructions.</li>
<li>Images and photographs of completed dishes.</li>
<li>Recipe descriptions and ingredient lists.</li>
<li>Comments, usernames, and other community contributions.</li>
<li>Other content you choose to submit.</li>
</ul>
<p>Content submitted publicly may be visible to other Chyve users.</p>
<h3>C. Activity and Progress Information</h3>
<p>To provide Chyve&#x27;s learning and gamification features, we may collect:</p><ul>
<li>XP and achievement progress.</li>
<li>Completed recipes and cooking challenges.</li>
<li>Leaderboard information.</li>
<li>User interactions and platform activity.</li>
</ul>
<h3>D. Technical Information</h3>
<p>We may automatically collect certain technical information, including:</p><ul>
<li>Device and browser information.</li>
<li>IP address and general connection information, where available.</li>
<li>Application usage and diagnostic information.</li>
<li>Log data and error reports.</li>
</ul>
<h2>3. How We Use Your Information</h2>
<p>We use collected information to:</p><ul>
<li>Create and manage user accounts.</li>
<li>Authenticate users and provide secure sign-in.</li>
<li>Display user profiles and community contributions.</li>
<li>Save recipes, cooking progress, XP, and achievements.</li>
<li>Operate leaderboards and community features.</li>
<li>Evaluate submitted recipes and cooking completions using AI-powered services.</li>
<li>Send account verification and other necessary service-related communications.</li>
<li>Maintain, troubleshoot, and improve Chyve.</li>
<li>Detect abuse, fraud, and violations of our platform rules.</li>
</ul>
<p>We do not sell your personal information.</p>
<h2>4. Google Sign-In and Google User Data</h2>
<p>Chyve offers Google Sign-In as an authentication option.</p>
<p>When you choose to sign in with Google, we may receive information such as your name, email address, profile picture, and Google account identifier, depending on the permissions you authorize.</p>
<p>This information is used exclusively for purposes related to providing and maintaining your Chyve account.</p>
<p>Our use of information received through Google APIs complies with the Google API Services User Data Policy, including its Limited Use requirements.</p>
<p>Specifically:</p><ul>
<li>We only request Google account information necessary to provide our services.</li>
<li>We do not sell Google user data.</li>
<li>We do not use Google user data for advertising.</li>
<li>We do not use Google user data for purposes unrelated to providing or improving Chyve&#x27;s user-facing features.</li>
<li>We do not transfer Google user data to third parties except as necessary to provide the service, comply with applicable law, or as otherwise permitted by Google&#x27;s policies.</li>
</ul>
<h2>5. Third-Party Services</h2>
<p>Chyve uses third-party services to operate its platform and provide certain features.</p>
<p>These services may include:</p><ul>
<li>Firebase (Google): Used for authentication, database storage, and other application infrastructure.</li>
<li>AI Processing Services: Used to evaluate recipes and cooking submissions and provide AI-powered functionality. Information submitted for evaluation may be processed by third-party AI providers.</li>
<li>Email Delivery Services: Used to send account verification and other necessary communications.</li>
</ul>
<p>These providers may process information on our behalf to perform their respective services. Their handling of information is subject to their own privacy policies and applicable contractual obligations.</p>
<p>We do not authorize third-party service providers to use personal information for unrelated purposes.</p>
<h2>6. Data Storage and Security</h2>
<p>We use third-party infrastructure providers, including Firebase, to store and manage information associated with Chyve accounts.</p>
<p>We implement reasonable technical and organizational safeguards designed to protect personal information against unauthorized access, disclosure, alteration, or destruction.</p>
<p>However, no online service or electronic storage system can guarantee absolute security.</p>
<h2>7. Data Retention and Deletion</h2>
<p>We retain personal information for as long as reasonably necessary to provide Chyve&#x27;s services, maintain account functionality, comply with legal obligations, and resolve disputes.</p>
<p>Users may request deletion of their Chyve accounts and associated personal information by contacting us at the email address listed below.</p>
<p>Upon receiving a verified deletion request, we will take reasonable steps to delete the associated personal information, subject to applicable legal requirements and legitimate retention needs.</p>
<p>Certain information may remain in backups for a limited period or where retention is legally required.</p>
<h2>8. Children&#x27;s Privacy</h2>
<p>Chyve is not intended to knowingly collect personal information from children in violation of applicable privacy laws.</p>
<p>If we become aware that we have collected personal information from a child in circumstances where parental consent is required but has not been obtained, we will take appropriate steps to address the situation, including deleting the information where required.</p>
<p>Parents or legal guardians who believe their child has provided personal information to Chyve may contact us using the information below.</p>
<h2>9. Your Privacy Rights</h2>
<p>Depending on your location and applicable laws, you may have the right to:</p><ul>
<li>Request access to personal information we hold about you.</li>
<li>Request correction of inaccurate personal information.</li>
<li>Request deletion of your personal information.</li>
<li>Withdraw consent where processing is based on consent.</li>
<li>Request information about how your information is used and shared.</li>
</ul>
<p>To exercise these rights, contact us using the information provided below.</p>
<h2>10. Third-Party Links</h2>
<p>Chyve may contain links to external websites or services. We are not responsible for the privacy practices or content of third-party websites.</p>
<p>We encourage users to review the privacy policies of any external services they visit.</p>
<h2>11. Changes to This Privacy Policy</h2>
<p>We may update this Privacy Policy periodically to reflect changes to Chyve&#x27;s services, technology, or legal requirements.</p>
<p>When changes are made, we will update the &quot;Last Updated&quot; date at the top of this document.</p>
<p>Continued use of Chyve after an updated policy becomes effective constitutes acceptance of the revised policy, to the extent permitted by applicable law.</p>
<h2>12. Contact Information</h2>
<p>If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us:</p>
<p>Service: Chyve<br>Website: https://chyve.app<br>Privacy Contact Email: [YOUR OFFICIAL SUPPORT EMAIL]</p>
    </article>
  </main>`;
}
function render(scrollTop){
  const token = viewToken();
  const navigated = token !== lastViewToken;
  lastViewToken = token;
  if(navigated) syncHistory();
  viewShouldAnimate = navigated;
  if(scrollTop === undefined) scrollTop = navigated;
  const root = document.getElementById('root');
  document.title = screen === 'privacy' ? 'Privacy Policy — Chyve' : 'Chyve — learn to cook, one dish a day';
  if(screen==='landing'){
    if(!window.ChyveLanding || !window.ChyveLanding.mount(root)) root.innerHTML = renderLanding();
  } else {
    if(window.ChyveLanding) window.ChyveLanding.unmount();
    if(screen==='privacy') root.innerHTML = renderPrivacy();
    else if(screen==='login') root.innerHTML = renderAuth('login');
    else if(screen==='signup') root.innerHTML = renderAuth('signup');
    else if(screen==='app') root.innerHTML = renderApp();
  }
  if(scrollTop) window.scrollTo(0,0);
}
/* =========================================================
   BROWSER HISTORY — makes the browser's Back / Forward buttons move between
   the app's pages. Whenever render() lands on a new page it records a small
   snapshot of the view (screen, tab, open recipe, profile…) with
   history.pushState, and the popstate handler puts that snapshot back.
   ========================================================= */
let restoringFromHistory = false;
let historyStarted = false;
const TRANSIENT_STAGES = ['checking', 'denied', 'completed'];
function navSnapshot(){
  return {
    chyve: 1,
    screen: screen,
    appView: appView,
    activeDishId: activeDishId,
    dishStage: dishStage === 'cooking' ? 'cooking' : 'overview',
    viewingUser: viewingUser,
    activeGroupId: activeGroupId,
    adminUserId: adminUserId,
    profileOrigin: profileOrigin
  };
}
const ROUTE_VIEWS = new Set(['home','path','browse','shop','schedule','challenges','leaderboard','groups','upload','profile','admin']);
function routeForSnapshot(snap){
  if(snap.screen === 'privacy') return '/privacy';
  if(snap.screen === 'login') return '/login';
  if(snap.screen === 'signup') return '/signup';
  if(snap.screen !== 'app') return '/';
  const view = ROUTE_VIEWS.has(snap.appView) ? snap.appView : 'home';
  if(view === 'profile') return '/profile' + (snap.viewingUser ? '/' + encodeURIComponent(snap.viewingUser) : '');
  return '/' + view;
}
function snapshotFromLocation(){
  const parts = location.pathname.split('/').filter(Boolean).map(part => {
    try { return decodeURIComponent(part); } catch(e) { return part; }
  });
  const route = (parts[0] || '').toLowerCase();
  if(!route) return { chyve:1, screen:'landing', appView:'home' };
  if(route === 'privacy') return { chyve:1, screen:'privacy', appView:'home' };
  if(route === 'login' || route === 'signup') return { chyve:1, screen:route, appView:'home' };
  if(ROUTE_VIEWS.has(route)) return {
    chyve:1, screen:'app', appView:route,
    viewingUser: route === 'profile' && parts[1] ? parts[1] : null
  };
  if(route === 'learn') return { chyve:1, screen:'app', appView:'home' };
  return { chyve:1, screen:'landing', appView:'home' };
}
function syncHistory(){
  if(restoringFromHistory || !window.history || !history.pushState) return;
  try{
    const snap = navSnapshot();
    const route = routeForSnapshot(snap);
    if(!historyStarted){ history.replaceState(snap, '', route); historyStarted = true; return; }
    // The photo-check and "recipe completed" pages share the cooking page's history entry.
    if(screen === 'app' && TRANSIENT_STAGES.indexOf(dishStage) > -1) return;
    const prev = history.state;
    if(prev && JSON.stringify(prev) === JSON.stringify(snap)) return;
    // Logging in replaces the login / sign-up entry instead of stacking the app on top of it.
    if(prev && screen === 'app' && (prev.screen === 'login' || prev.screen === 'signup')){
      history.replaceState(snap, '', route);
      return;
    }
    history.pushState(snap, '', route);
  }catch(e){}
}
function applyNavSnapshot(st){
  screen = st.screen || 'landing';
  appView = st.appView === 'learn' ? 'home' : (st.appView === 'recipe' ? 'path' : (st.appView || 'home'));
  activeDishId = st.activeDishId || null;
  dishStage = st.dishStage === 'cooking' ? 'cooking' : 'overview';
  viewingUser = st.viewingUser || null;
  activeGroupId = st.activeGroupId || null;
  profileOrigin = st.profileOrigin || profileOrigin;
  adminUserId = st.adminUserId || null;
  if(appView === 'admin' && !currentUserIsAdmin()){ appView = 'home'; adminUserId = null; }
  avatarOpen = false;
  completionPhoto = '';
  lastCompletion = null;
  window.__authError = '';
  const dish = activeDishId ? findDish(activeDishId) : null;
  const info = (dish && dishStage === 'cooking') ? getYieldInfo(dish) : null;
  activeYieldAmount = info ? info.amount : null;
}
window.addEventListener('popstate', function(e){
  let st = e.state;
  if(!st || !st.chyve) return;
  if(!currentUser && st.screen === 'app'){
    // Signed out: Back can't return to the signed-in app.
    st = { chyve: 1, screen: 'landing' };
    history.replaceState(st, '');
  } else if(currentUser && st.screen !== 'app' && st.screen !== 'privacy'){
    // Signed in: Back shouldn't drop you onto the landing / login pages.
    st = navSnapshot();
    st.screen = 'app';
    history.replaceState(st, '');
  }
  restoringFromHistory = true;
  try{
    applyNavSnapshot(st);
    render(true);
  } finally {
    restoringFromHistory = false;
  }
  if(screen === 'app'){
    if(activeDishId) loadCompletions(activeDishId);
    else if(appView === 'browse' && !communityDishes.length) loadApprovedRecipes();
    else if((appView === 'leaderboard' || appView === 'groups') && !leaderboardRows) loadLeaderboard();
    else if(appView === 'admin'){ adminLoad(); if(adminUserId) adminLoadCompletions(adminUserId); }
  }
});

function findDish(id){
  const sid = String(id);
  return DISHES.find(d => String(d.id) === sid) || communityDishes.find(d => String(d.id) === sid) || null;
}
function normalizeMacros(m){
  if(!m || typeof m !== 'object') return null;
  const n = v => { const x = Number(v); return isFinite(x) && x > 0 ? Math.round(x * 10) / 10 : 0; };
  const out = {
    servings: Math.max(1, Math.round(Number(m.servings) || 1)),
    calories: Math.round(n(m.calories)),
    protein: n(m.protein), carbs: n(m.carbs), fat: n(m.fat),
    saturatedFat: n(m.saturatedFat), fiber: n(m.fiber), sugar: n(m.sugar),
    sodium: Math.round(n(m.sodium)), cholesterol: Math.round(n(m.cholesterol))
  };
  if(!out.calories && !out.protein && !out.carbs && !out.fat) return null;
  return out;
}
function communityDishFromCloud(raw){
  let ingredients = typeof raw.ingredients === 'string'
    ? raw.ingredients
    : (Array.isArray(raw.ingredients) ? raw.ingredients.join('\n') : '');
  const macros = normalizeMacros(raw.macros && typeof raw.macros === 'object' ? { servings: raw.servings, ...raw.macros } : null);
  // The portion picker needs a "Yield:" line; build one from the servings the author entered.
  const servings = Math.round(Number(raw.servings) || Number(raw.macros && raw.macros.servings) || 0);
  if(servings > 0 && !/^\s*yield:?\s*(\n|$)/i.test(ingredients)){
    ingredients = 'Yield:\n' + servings + ' ' + (servings === 1 ? 'serving' : 'servings') + '\n' + ingredients;
  }
  const stepsSrc = raw.steps != null ? raw.steps : raw.instructions;
  const steps = typeof stepsSrc === 'string'
    ? stepsSrc
    : (Array.isArray(stepsSrc) ? stepsSrc.join('\n') : '');
  return {
    id: raw.id,
    name: raw.name || 'Untitled recipe',
    photo: raw.photo || '',
    time: raw.time || 'Community',
    cookTime: raw.cookTime || '',
    xp: 20,
    desc: raw.desc || (raw.author ? 'Shared by ' + raw.author : 'A cook from the Chyve community.'),
    ingredients,
    steps,
    community: true,
    author: raw.author || '',
    authorUid: raw.authorUid || '',
    createdAt: raw.createdAt && typeof raw.createdAt.toMillis === 'function' ? raw.createdAt.toMillis() : (Number(raw.createdAt || raw.createdAtMs || raw.created_at) || 0),
    approved: raw.approved === true,
    views: Number(raw.views) || 0,
    completions: Number(raw.completions) || 0,
    macros: macros
  };
}
function dishCompleted(s, id){
  const sid = String(id);
  return (s.completed || []).some(x => String(x) === sid);
}
 
/* =========================================================
   PLACEHOLDER PHOTOS — real photography goes here later.
   Every dish image is an empty <img src=""> so a real photo
   can be dropped in by simply setting its src attribute.
   ========================================================= */
function genericImageIconSVG(size){
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="8.5" cy="10" r="1.6" fill="currentColor"/>
    <path d="M4 16.5 L9 11.5 L13 15.5 L16 12.5 L20 16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}
function dishNodePhoto(dish, size){
  const iconSize = Math.max(16, Math.round(size*0.24));
  return `<div class="node-photo">
    <img src="${dish.photo}" alt="${dish.name}" class="node-photo-img" onerror="this.style.display='none'">
    <div class="node-photo-placeholder">${genericImageIconSVG(iconSize)}</div>
  </div>`;
}
function dishPhotoBanner(dish, compact){
  return `<div class="dish-banner${compact?' compact':''}">
    <img src="${dish.photo}" alt="${dish.name} photo" class="dish-banner-img" onerror="this.style.display='none'">
    <div class="dish-banner-placeholder">${genericImageIconSVG(compact?26:40)}<span>Photo coming soon</span></div>
  </div>`;
}
 
function dishNodeHTML(dish, opts){
  const size = opts.size;
  const PHOTO_ASPECT = 3/2; // width:height — thumbnails match photo aspect ratio
  const height = Math.round(size / PHOTO_ASPECT);
  const stateClass = opts.locked ? 'locked' : (opts.done ? 'done' : (opts.current ? 'current' : ''));
  const clickAttr = opts.clickable ? ` onclick="openDish('${jsStr(String(dish.id))}')"` : '';
  return `<div class="dish-node" style="width:${size}px;">
    <button ${opts.locked?'disabled':''}${clickAttr} class="dish-circle-btn ${stateClass}" style="width:${size}px;height:${height}px;">
      ${dishNodePhoto(dish, height)}
    </button>
    ${opts.done ? `<div class="done-badge">${checkIconSVG()}</div>` : ''}
    <div class="dish-node-name">${dish.name}</div>
    <div class="dish-node-meta">${dish.time} · ${dish.xp} XP${dish.community && (viewsText(dish.id) || completionsText(dish.id)) ? ' · ' + [viewsText(dish.id), completionsText(dish.id)].filter(Boolean).join(' · ') : ''}</div>
    ${opts.statusText ? `<div class="dish-node-status ${opts.statusClass||''}">${opts.statusText}</div>` : ''}
  </div>`;
}
 
/* =========================================================
   PAGE: LANDING / HOMEPAGE
   ========================================================= */
function renderLanding(){
  return `
  <nav class="landing-nav">
    <div class="nav-left">
      <div class="brand">${brandMarkSVG(24)}Chyve</div>
    </div>
    <div class="nav-actions">
      <button class="link-btn" onclick="goTo('login')">Log in</button>
      <button class="btn btn-primary btn-small" onclick="goTo('signup')">Sign up</button>
    </div>
  </nav>
 
  <section class="hero">
    <div class="hero-backdrop">${heroBackdropSVG()}</div>
    <div>
      <div class="hero-eyebrow">Your daily dish awaits</div>
      <h1>Grow your cooking, <em>one dish</em> at a time.</h1>
      <p class="sub">Chyve hands you a small, doable dish every day. Cook it, build your streak, and watch your skills grow from scrambled eggs to beef Wellington — a little sharper every day, like a fresh-snipped bunch of chives.</p>
      <div class="hero-ctas">
        <button class="btn btn-primary" onclick="goTo('signup')">Start growing — it's free</button>
        <button class="btn btn-ghost" onclick="goTo('login')">I already have an account</button>
      </div>
      <p class="hero-note">No cookbook to wade through — just 54 recipes, one at a time.</p>
    </div>
    <div class="hero-art">${chiveHeroSVG()}</div>
  </section>
 
  <div class="section-divider">${sectionDividerSVG()}</div>
 
  <section class="section">
    <div class="section-head">
      <div class="eyebrow">How it grows</div>
      <h2>Small dishes. Real momentum.</h2>
      <p>Every feature is built around one idea: showing up today matters more than any single fancy dinner.</p>
    </div>
    <div class="feature-grid">
      <div class="feature-card">
        <div class="icon">${iconDaily()}</div>
        <h3>A new dish, daily</h3>
        <p>Each day unlocks one achievable recipe suited to your level — never a full cookbook to wade through, just tonight's dinner.</p>
      </div>
      <div class="feature-card">
        <div class="icon">${iconStreak()}</div>
        <h3>Streaks that build habits</h3>
        <p>Cook today, keep your streak alive. Miss a day and it resets — the same simple pressure that makes habits stick.</p>
      </div>
      <div class="feature-card">
        <div class="icon">${iconLevels()}</div>
        <h3>Levels &amp; badges</h3>
        <p>Earn XP for every dish and grow from Seedling to Sage, unlocking badges for milestones along the way.</p>
      </div>
      <div class="feature-card">
        <div class="icon">${iconStreak()}</div>
        <h3>Weekly boards &amp; circles</h3>
        <p>Race friends on a global weekly leaderboard, peek into other kitchens, and join private competition circles.</p>
      </div>
    </div>
  </section>
 
  <div class="section-divider">${sectionDividerSVG()}</div>
 
  <section class="section">
    <div class="path-preview">
      <div class="path-preview-visual">${chivePathPreviewSVG()}</div>
      <div class="path-preview-copy">
        <h3>Follow your path from Seedling to Sage</h3>
        <p>Every dish you cook adds XP and nudges you further along the path. Work through six levels of nine recipes each, until you're cooking duck confit instead of scrambled eggs.</p>
        <div class="tier-chip-row">
          <span class="tier-chip">Seedling — everyday basics</span>
          <span class="tier-chip">Sprout — building confidence</span>
          <span class="tier-chip">Sprig — weeknight mains</span>
          <span class="tier-chip">Bloom — dinner-party dishes</span>
          <span class="tier-chip">Harvest — showpiece mains</span>
          <span class="tier-chip">Sage — master-level cooking</span>
        </div>
      </div>
    </div>
  </section>
 
  <footer>
    <div class="brand" style="font-size:1.05rem;">${brandMarkSVG(20)}Chyve</div>
    <span>Grow your cooking, one dish at a time.</span>
  </footer>
  `;
}
 
/* ---------- Landing / decorative SVGs ---------- */
function heroBackdropSVG(){
  let rows = '';
  const rowCount = 9;
  for(let i=0;i<rowCount;i++){
    const ry = 560 + (140/rowCount)*i;
    rows += '<path d="M0 '+ry+' L1200 '+(ry-26)+'" stroke="#2E7854" stroke-width="2" opacity="0.3"/>';
  }
  return `<svg viewBox="0 0 1200 700" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
    <defs>
      <linearGradient id="skyGlow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#E7A93D" stop-opacity="0"/>
        <stop offset="100%" stop-color="#E7A93D" stop-opacity="0.09"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="700" fill="url(#skyGlow)"/>
    <path d="M0 470 Q150 410 300 460 T600 450 T900 470 T1200 440 L1200 700 L0 700 Z" fill="#2F2B24" opacity="0.85"/>
    <path d="M0 540 Q200 500 400 528 T800 520 T1200 538 L1200 700 L0 700 Z" fill="#3A352D" opacity="0.95"/>
    ${rows}
  </svg>`;
}
function sectionDividerSVG(){
  return `<svg viewBox="0 0 1200 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 40 C 150 8, 300 72, 450 40 S 750 8, 900 40 S 1150 72, 1200 40" stroke="#2E7854" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.65"/>
    <circle cx="140" cy="22" r="5" fill="#A24E82" opacity="0.7"/>
    <circle cx="430" cy="58" r="5" fill="#CE7CB3" opacity="0.7"/>
    <circle cx="760" cy="22" r="5" fill="#A24E82" opacity="0.7"/>
    <circle cx="1050" cy="58" r="5" fill="#CE7CB3" opacity="0.7"/>
  </svg>`;
}
function iconDaily(){
  return `<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">
    <circle cx="13" cy="13" r="10" fill="none" stroke="#7ED1A0" stroke-width="2"/>
    <path d="M13 6 C15.2 9 15.2 11.4 13 13.4 C10.8 11.4 10.8 9 13 6Z" fill="#4FA97C"/>
    <path d="M6.5 17 Q13 21.5 19.5 17" stroke="#4FA97C" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}
function iconStreak(){
  return `<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2 C9 8 6 11 8 16 C9.5 19.5 13 20 13 20 C13 20 16.5 19.5 18 16 C20 11 17 8 13 2Z" fill="#E7A93D"/>
    <path d="M13 10 C11.5 13 12 15 13 16.5" stroke="#A24E82" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}
function iconLevels(){
  return `<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2 L13 7.5" stroke="#4FA97C" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="13" cy="15" rx="6" ry="4" fill="#4FA97C" transform="rotate(-15 13 15)"/>
  </svg>`;
}
function iconSparkle(){
  return `<svg width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1 L8.3 5.2 L12.5 6.5 L8.3 7.8 L7 12 L5.7 7.8 L1.5 6.5 L5.7 5.2 Z" fill="currentColor"/>
  </svg>`;
}
function brandMarkSVG(size){
  const s = size || 22;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="flex:0 0 auto;">
    <path d="M7 22 C5.8 15.5 8 9.5 6.3 3.2" stroke="var(--vine-dark)" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M12 22.5 C11.2 14.5 12.9 8 12 1.8" stroke="var(--vine-light)" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M17 22 C18.2 15.5 16 9.5 17.7 3.2" stroke="var(--vine)" stroke-width="1.7" stroke-linecap="round"/>
    <circle cx="6.3" cy="3.2" r="2.1" fill="var(--grape-light)"/>
    <circle cx="12" cy="1.8" r="2.4" fill="var(--grape)"/>
    <circle cx="17.7" cy="3.2" r="2.1" fill="var(--grape-light)"/>
  </svg>`;
}
function chiveHeroSVG(){
  const blades = [
    {x1:70,  y1:500, x2:55,  y2:60,  c1x:40, c1y:340, c2x:90, c2y:160, w:9, color:'#2E7854'},
    {x1:120, y1:510, x2:135, y2:40,  c1x:150,c1y:350, c2x:100,c2y:150, w:10,color:'#4FA97C'},
    {x1:175, y1:505, x2:170, y2:90,  c1x:150,c1y:340, c2x:195,c2y:180, w:9, color:'#7ED1A0'},
    {x1:225, y1:512, x2:240, y2:120, c1x:255,c1y:360, c2x:210,c2y:200, w:8, color:'#4FA97C'},
    {x1:270, y1:500, x2:255, y2:170, c1x:235,c1y:350, c2x:280,c2y:240, w:7, color:'#2E7854'},
  ];
  const stems = blades.map(b => `<path d="M${b.x1} ${b.y1} C ${b.c1x} ${b.c1y}, ${b.c2x} ${b.c2y}, ${b.x2} ${b.y2}" stroke="${b.color}" stroke-width="${b.w}" stroke-linecap="round" fill="none" filter="url(#heroShadow)"/>`).join('');
  const blossom = (cx,cy,r,fill) => {
    let dots = `<circle cx="${cx}" cy="${cy}" r="${r*0.62}" fill="${fill}" filter="url(#heroShadow)"/>`;
    for(let i=0;i<8;i++){
      const ang = (Math.PI*2/8)*i;
      dots += `<circle cx="${(cx+Math.cos(ang)*r).toFixed(1)}" cy="${(cy+Math.sin(ang)*r).toFixed(1)}" r="${(r*0.38).toFixed(1)}" fill="${fill}" opacity="0.9"/>`;
    }
    return dots;
  };
  return `
  <svg viewBox="0 0 340 540" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="heroShadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity="0.4"/>
      </filter>
    </defs>
    ${stems}
    ${blossom(55,60,17,'#CE7CB3')}
    ${blossom(135,40,20,'#A24E82')}
    ${blossom(170,90,16,'#CE7CB3')}
    ${blossom(240,120,14,'#A24E82')}
  </svg>`;
}
function chivePathPreviewSVG(){
  return `
  <svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pathGradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#2E7854;stop-opacity:1" />
        <stop offset="50%" style="stop-color:#4FA97C;stop-opacity:0.9" />
        <stop offset="100%" style="stop-color:#7ED1A0;stop-opacity:0.8" />
      </linearGradient>
      <filter id="pathShadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-opacity="0.35"/>
      </filter>
    </defs>
    <path d="M30 240 C 10 190, 70 190, 60 140 S 10 90, 60 50 S 170 30, 160 10" stroke="url(#pathGradient)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" filter="url(#pathShadow)"/>
    <circle cx="30" cy="240" r="14" fill="#4FA97C" filter="url(#pathShadow)" stroke="#7ED1A0" stroke-width="2"/>
    <circle cx="60" cy="140" r="14" fill="#4FA97C" filter="url(#pathShadow)" stroke="#7ED1A0" stroke-width="2"/>
    <circle cx="60" cy="50" r="14" fill="#E7A93D" filter="url(#pathShadow)" stroke="#EFC469" stroke-width="2"/>
    <circle cx="160" cy="10" r="14" fill="#E7A93D" filter="url(#pathShadow)" stroke="#EFC469" stroke-width="2"/>
    <circle cx="105" cy="95" r="6" fill="#A24E82" opacity="0.9"/>
    <circle cx="118" cy="86" r="4" fill="#CE7CB3" opacity="0.85"/>
    <circle cx="94" cy="86" r="4" fill="#CE7CB3" opacity="0.85"/>
  </svg>`;
}
function tierIconSVG(){
  return `<svg class="tier-icon" width="20" height="24" viewBox="0 0 20 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 22 L10 8" stroke="#4FA97C" stroke-width="2" stroke-linecap="round"/>
    <circle cx="10" cy="5" r="3.4" fill="#A24E82"/>
  </svg>`;
}
function pathBackgroundDecorSVG(){
  const width=200, segH=170, segments=9, totalH=segH*segments;
  let d = 'M100 '+totalH;
  for(let i=0;i<segments;i++){
    const yTop = totalH - (i+1)*segH;
    const yMid = totalH - i*segH - segH/2;
    const xCtrl = i%2===0 ? 24 : 176;
    d += ' C '+xCtrl+' '+(yMid+42)+', '+xCtrl+' '+(yMid-42)+', 100 '+yTop;
  }
  let blossoms='';
  for(let i=0;i<segments;i++){
    const y = totalH - i*segH - segH/2;
    const x = i%2===0 ? 58 : 142;
    const fill = i%2===0 ? '#A24E82' : '#CE7CB3';
    blossoms += '<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+fill+'" opacity="0.6"/>';
  }
  return '<svg viewBox="0 0 '+width+' '+totalH+'" preserveAspectRatio="none" style="width:100%;height:100%;" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="'+d+'" stroke="#2E7854" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    blossoms +
  '</svg>';
}
 
/* =========================================================
   PAGE: LOGIN / SIGNUP
   ========================================================= */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function findAccount(identifier){
  const raw = (identifier || '').trim();
  if(!raw) return null;
  if(EMAIL_PATTERN.test(raw.toLowerCase())){
    const email = raw.toLowerCase();
    const username = Object.keys(users).find(id => (users[id].email || '').toLowerCase() === email);
    return username ? { username, account: users[username] } : null;
  }
  return users[raw] ? { username: raw, account: users[raw] } : null;
}

/* ---------- Step 2 of password login: 6-digit email code ----------
   After the password is accepted, the user is NOT let in yet. requireLoginCode()
   emails a code (POST /api/email) and shows the code screen; only when
   /api/verify accepts the code is the stored finish() callback run, which is
   what actually signs the user in. */
function maskEmail(email){
  const parts = String(email || '').split('@');
  if(parts.length !== 2) return '';
  const name = parts[0];
  return name.slice(0, 1) + '***@' + parts[1];
}
function focusCodeInput(){
  setTimeout(function(){ const el = document.getElementById('auth-code'); if(el) el.focus(); }, 0);
}
function requireLoginCode(username, email, finish, isResend){
  const prev = window.__codeStep;
  window.__codeStep = { username: username, email: email, finish: finish, token: (isResend && prev && prev.token) || '' };
  window.__authBusy = true;
  window.__authError = '';
  window.__authStatus = '';
  render();
  const fail = function(message){
    window.__authBusy = false;
    window.__authError = message;
    if(!isResend) window.__codeStep = null;
    render();
    if(window.__codeStep) focusCodeInput();
  };
  if(typeof window.apiSendLoginCode !== 'function'){
    fail('Verification is still loading. Please try again in a moment.');
    return;
  }
  window.apiSendLoginCode(email).then(function(r){
    if(!window.__codeStep) return;
    window.__codeStep.token = r.token;
    window.__authBusy = false;
    window.__authError = '';
    window.__authStatus = (isResend ? 'New code sent to ' : 'We emailed a 6-digit code to ') + maskEmail(email) + '.';
    render();
    focusCodeInput();
  }).catch(function(err){
    console.error('Could not send login code:', err);
    fail((err && err.message) || 'Could not send the verification code. Please try again.');
  });
}
function requireSignupCode(username, email, password, token){
  window.__codeStep = { username, email, token: token || '', signup: true, finish: async function(){
    try{
      await waitFirestore();
      const weekId = currentWeekId();
      const profile = { username, displayName: username, email, xp: 0, weeklyXp: 0, weekId, streak: 0, completed: [], completionDates: [], badges: [], checks: {}, coins: 0, mastery: {}, masteryMilestones: {}, communityViewedRecipes: [], ownedCosmetics: [], equippedCosmetics: {} };
      ensureProgressState(profile);
      const created = await window.createUser(email, password, profile);
      users[username] = { ...profile, uid: created.uid, password };
      await publishPublicCard(users[username]);
      currentUser = username;
      screen = 'app'; appView = 'home'; activeDishId = null; dishStage = 'overview';
      window.__authBusy = false; window.__codeStep = null;
      persistLocal(); render();
    }catch(err){
      console.error('Could not create verified account:', err);
      window.__authBusy = false;
      window.__authError = (err && err.message) || 'Could not create your account. Please try again.';
      render();
    }
  }};
  window.__authBusy = false; window.__authError = '';
  window.__authStatus = 'We emailed a 6-digit code to ' + maskEmail(email) + '.';
  screen = 'signup'; render(); focusCodeInput();
}
function renderCodeStep(){
  const s = window.__codeStep || {};
  return `
  <div class="auth-wrap">
    <div class="auth-card">
      <button class="auth-back" onclick="cancelLoginCode()">← Back</button>
      <div class="brand">Chyve</div>
      <p class="auth-sub">Enter the 6-digit verification code we sent to ${esc(maskEmail(s.email))}.</p>
      ${window.__authError ? `<div class="auth-error">${esc(window.__authError)}</div>` : ''}
      ${window.__authStatus ? `<div class="auth-error" style="border-color:rgba(126,209,160,0.65);color:var(--vine-light);background:rgba(79,169,124,0.12);">${esc(window.__authStatus)}</div>` : ''}
      ${window.__authBusy ? `<div class="auth-error" style="border-color:rgba(126,209,160,0.35);color:var(--vine-light);background:rgba(79,169,124,0.12);">Reaching the Chyve…</div>` : ''}
      <form onsubmit="return handleCodeSubmit(event)">
        <div class="field">
          <label for="auth-code">Verification code</label>
          <input id="auth-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="123456" style="letter-spacing:8px;text-align:center;font-size:1.4rem;" required>
        </div>
        <button type="submit" class="btn btn-primary btn-block" ${window.__authBusy ? 'disabled' : ''}>Verify</button>
      </form>
      <div class="auth-switch">
        Didn't get it? <button onclick="resendLoginCode()">Resend code</button>
      </div>
    </div>
  </div>`;
}
async function handleCodeSubmit(e){
  e.preventDefault();
  const s = window.__codeStep;
  if(!s || window.__authBusy || !s.token) return false;
  const input = document.getElementById('auth-code');
  const code = String((input && input.value) || '').replace(/\D/g, '');
  if(code.length !== 6){
    window.__authError = 'Enter the 6-digit code.';
    window.__authStatus = '';
    render();
    focusCodeInput();
    return false;
  }
  window.__authBusy = true;
  window.__authError = '';
  window.__authStatus = '';
  render();
  try{
    const r = await window.apiVerifyLoginCode(s.email, code, s.token);
    window.__authBusy = false;
    if(r.verified){
      window.__codeStep = null;
      window.__authError = '';
      window.__authStatus = '';
      s.finish();
      return false;
    }
    window.__authError = r.error || 'Incorrect code. Try again.';
  }catch(err){
    console.error('Code verification failed:', err);
    window.__authBusy = false;
    window.__authError = 'Could not verify the code. Please try again.';
  }
  render();
  focusCodeInput();
  return false;
}
function resendLoginCode(){
  const s = window.__codeStep;
  if(!s || window.__authBusy) return;
  if(s.signup){
    window.__authBusy = true; window.__authError = ''; window.__authStatus = '';
    render();
    window.sendVerificationEmail(s.email).then(function(r){
      if(window.__codeStep !== s) return;
      s.token = r.token; window.__authBusy = false;
      window.__authStatus = 'New code sent to ' + maskEmail(s.email) + '.';
      render(); focusCodeInput();
    }).catch(function(err){
      window.__authBusy = false; window.__authError = (err && err.message) || 'Could not send the verification code.';
      render(); focusCodeInput();
    });
    return;
  }
  requireLoginCode(s.username, s.email, s.finish, true);
}
function cancelLoginCode(){
  window.__codeStep = null;
  window.__authBusy = false;
  window.__authError = '';
  window.__authStatus = '';
  render();
}

function renderAuth(mode){
  const isLogin = mode==='login';
  if(window.__codeStep && (isLogin || window.__codeStep.signup)) return renderCodeStep();
  return `
  <div class="auth-wrap">
    <div class="auth-card">
      <button class="auth-back" onclick="goTo('landing')">← Back</button>
      <div class="brand">Chyve</div>
      <p class="auth-sub">${isLogin ? 'Welcome back — log in with your username or email.' : 'Create an account with a username, email, and password.'}</p>
      ${window.__authError ? `<div class="auth-error">${window.__authError}</div>` : ''}
      ${window.__authStatus ? `<div class="auth-error" style="border-color:rgba(126,209,160,0.65);color:var(--vine-light);background:rgba(79,169,124,0.12);">${window.__authStatus}</div>` : ''}
      ${window.__authBusy ? `<div class="auth-error" style="border-color:rgba(126,209,160,0.35);color:var(--vine-light);background:rgba(79,169,124,0.12);">Reaching the Chyve…</div>` : ''}
      <form onsubmit="return handleAuthSubmit(event,'${mode}')">
        ${isLogin ? `
        <div class="field">
          <label for="auth-id">Username or email</label>
          <input id="auth-id" type="text" autocomplete="username" placeholder="username or you@example.com" required>
        </div>` : `
        <div class="field">
          <label for="auth-username">Username</label>
          <input id="auth-username" type="text" autocomplete="username" required>
        </div>
        <div class="field">
          <label for="auth-email">Email</label>
          <input id="auth-email" type="email" autocomplete="email" placeholder="you@example.com" required>
        </div>`}
        <div class="field">
          <label for="auth-password">Password</label>
          <input id="auth-password" type="password" autocomplete="${isLogin?'current-password':'new-password'}" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary btn-block">${isLogin ? 'Log in' : 'Create account'}</button>
      </form>
      <div class="auth-divider">or</div>
      <button type="button" class="btn btn-google btn-block" ${window.__authBusy?'disabled':''} onclick="handleGoogleSignIn()">${isLogin ? 'Continue with Google' : 'Sign in with Google'}</button>
      <div class="auth-switch">
        ${isLogin
          ? `New here? <button onclick="goTo('signup')">Create an account</button>`
          : `Already growing something? <button onclick="goTo('login')">Log in</button>`}
      </div>
    </div>
  </div>`;
}

function handleAuthSubmit(e, mode){
  e.preventDefault();
  window.__authError = '';
  window.__authStatus = '';
  const isLogin = mode==='login';
  const password = document.getElementById('auth-password').value;

  if(isLogin){
    const identifier = document.getElementById('auth-id').value.trim();
    const found = findAccount(identifier);
    if(found && found.account.password===password){
      if(found.account.uid){
        // Cloud account: confirm it hasn't been banned before letting it in.
        window.__authBusy = true;
        render();
        loginLocalAfterBanCheck(found.username);
        return false;
      }
      if(found.account.email){
        // Local account with an email: password alone isn't enough, ask for the emailed code.
        const localName = found.username;
        requireLoginCode(localName, found.account.email, function(){
          currentUser = localName;
          screen='app'; appView='home'; activeDishId=null; dishStage='overview';
          persistLocal();
          render();
        });
        return false;
      }
      currentUser = found.username;
    } else {
      window.__authBusy = true;
      window.__authError = '';
      render();
      loginFromCloud(identifier, password);
      return false;
    }
  } else {
    const username = document.getElementById('auth-username').value.trim();
    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    if(username.length<3){ window.__authError='Username must be at least 3 characters.'; render(); return false; }
    if(username.includes('@')){ window.__authError='Username cannot contain @.'; render(); return false; }
    if(!EMAIL_PATTERN.test(email)){ window.__authError='Enter a valid email address.'; render(); return false; }
    if(password.length<4){ window.__authError='Password must be at least 4 characters.'; render(); return false; }
    if(users[username]){ window.__authError='That username is already taken.'; render(); return false; }
    if(Object.values(users).some(u => (u.email || '').toLowerCase() === email)){
      window.__authError='An account with that email already exists.'; render(); return false;
    }

    window.__authBusy = true;
    window.__authError = '';
    window.__authStatus = '';
    render();
    window.sendVerificationEmail(email)
      .then((result) => {
        requireSignupCode(username, email, password, result.token);
      })
      .catch((error) => {
        console.error('Verification email error:', error);
        window.__authBusy = false;
        window.__authStatus = '';
        window.__authError = error.message || 'Could not send the verification code. Please try again.';
        render();
      });
    return false;
  }
  screen='app'; appView='home'; activeDishId=null; dishStage='overview';
  persistLocal();
  render();
  return false;
}
 
function goTo(where){
  window.__authError='';
  window.__codeStep = null;
  screen = where;
  render();
}
 
 
function logout(){
  currentUser = null;
  activeThemeUser = '';
  rewardNotifications = [];
  avatarOpen = false;
  viewingUser = null;
  screen = 'landing';
  persistLocal();
  render();
}

function googleUsernameFromUser(gUser){
  const email = String((gUser && gUser.email) || '');
  const fromEmail = email.split('@')[0] || '';
  const fromName = String((gUser && gUser.displayName) || '');
  let base = (fromName || fromEmail || 'cook').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18);
  if(base.length < 3) base = ('cook' + String((gUser && gUser.uid) || 'user').slice(0, 6)).toLowerCase();
  let username = base;
  let n = 2;
  while(users[username] && users[username].uid !== (gUser && gUser.uid)){
    username = (base.slice(0, 16) + n).slice(0, 20);
    n += 1;
  }
  return username;
}

async function enterWithGoogleUser(gUser){
  await waitFirestore();
  let wrap = null;
  try{ wrap = await window.getUserData(gUser.uid); }catch(e){}
  let data = wrap && wrap.data;
  if(!data || !data.username){
    await refreshSocialIndex();
    let username = googleUsernameFromUser(gUser);
    try{
      const idx = await window.getUserData(INDEX_ID);
      const idxData = (idx && idx.data) || {};
      const existingName = gUser.email ? idxData[emailKey(gUser.email)] : '';
      if(typeof existingName === 'string' && existingName){
        username = existingName;
        const card = socialIndex[username];
        if(card && card.uid){
          const existing = await window.getUserData(card.uid);
          if(existing && existing.data) data = existing.data;
        }
      }
    }catch(e){}
    if(!data || !data.username){
      data = {
        username,
        email: (gUser.email || '').toLowerCase(),
        password: '',
        xp: 0,
        streak: 0,
        completed: [],
        completionDates: [],
        badges: [],
        currentGroup: 0,
        checks: {},
        visitedLearn: false,
        uid: gUser.uid,
        weeklyXp: 0,
        weekId: currentWeekId(),
        photo: gUser.photoURL || '',
        bio: '',
        groups: [],
        displayName: gUser.displayName || username,
        google: true,
        admin: false
      };
      ensureProgressState(data);
      await window.editUserData(gUser.uid, data);
    }
  }
  if(window.isBannedData && window.isBannedData(data)){
    if(window.signOutFirebase) await window.signOutFirebase();
    const banErr = new Error('This account has been banned.');
    banErr.code = 'chyve/banned';
    throw banErr;
  }
  const username = data.username;
  users[username] = {
    username,
    email: data.email || (gUser.email || '').toLowerCase(),
    password: data.password || '',
    xp: data.xp || 0,
    streak: data.streak || 0,
    completed: data.completed || [],
    completionDates: data.completionDates || [],
    badges: data.badges || [],
    currentGroup: data.currentGroup || 0,
    checks: data.checks || {},
    visitedLearn: !!data.visitedLearn,
    uid: data.uid || gUser.uid,
    weeklyXp: data.weeklyXp || 0,
    weekId: data.weekId || currentWeekId(),
    photo: data.photo || gUser.photoURL || '',
    bio: data.bio || '',
    groups: data.groups || [],
    displayName: data.displayName || gUser.displayName || username,
    google: true,
    admin: data.admin === true
  };
  ensureProgressState(users[username]);
  currentUser = username;
  ensureWeek(users[username]);
  persistLocal();
  await publishPublicCard(users[username]);
  window.__authBusy = false;
  window.__authError = '';
  screen = 'app';
  appView = 'home';
  activeDishId = null;
  dishStage = 'overview';
  render();
}

async function handleGoogleSignIn(){
  if(window.__authBusy) return;
  if(typeof window.SignInWithGoogle !== 'function'){
    console.error('Google auth is not ready yet.');
    window.__authError = 'Google sign-in is still loading. Please try again in a moment.';
    render();
    return;
  }

  window.__authBusy = true;
  window.__authError = '';
  render();
  try{
    const result = await window.SignInWithGoogle();
    const user = result && result.user;
    console.log(user);
    console.log(result);
    if(!user) throw new Error('Google sign-in did not return a user.');
    await enterWithGoogleUser(user);
    window.location.replace('https://chyve.app/');
    console.log('redirecting to chyve.app after Google sign-in');
  }catch(error){
    const code = error && error.code;
    console.error('Google sign-in error:', { code, error });
    window.__authBusy = false;
    if(code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request'){
      window.__authError = '';
    } else if(code === 'chyve/banned'){
      window.__authError = 'This account has been banned.';
    } else {
      window.__authError = 'Google sign-in did not finish. Please try again.';
    }
    render();
  }
}

async function loginFromCloud(identifier, password){
  try{
    await refreshSocialIndex();
    const raw = (identifier || '').trim();
    let username = null;
    if(EMAIL_PATTERN.test(raw.toLowerCase())){
      try{
        await waitFirestore();
        const idx = await window.getUserData(INDEX_ID);
        const data = (idx && idx.data) || {};
        const mapped = data[emailKey(raw)];
        if(typeof mapped === 'string') username = mapped;
      }catch(e){}
    } else if(socialIndex[raw]){
      username = raw;
    }
    if(!username){
      window.__authError = 'Incorrect username/email or password.';
      window.__authBusy = false;
      render();
      return;
    }
    const card = socialIndex[username] || {};
    if(!card.uid){
      window.__authError = 'Could not reach that cook\'s profile yet.';
      window.__authBusy = false;
      render();
      return;
    }
    const res = await window.getUserData(card.uid);
    const data = res && res.data;
    if(!data || data.password !== password){
      window.__authError = 'Incorrect username/email or password.';
      window.__authBusy = false;
      render();
      return;
    }
    if(window.isBannedData && window.isBannedData(data)){
      window.__authError = 'This account has been banned.';
      window.__authBusy = false;
      render();
      return;
    }
    users[username] = { ...data, username: data.username || username, admin: data.admin === true };
    const finishLogin = function(){
      currentUser = username;
      window.__authBusy = false;
      window.__authError = '';
      screen = 'app'; appView = 'home'; activeDishId = null; dishStage = 'overview';
      persistLocal();
      render();
    };
    const accountEmail = data.email || users[username].email;
    if(accountEmail){
      requireLoginCode(username, accountEmail, finishLogin);
      return;
    }
    finishLogin();
  }catch(e){
    window.__authError = 'Could not reach the cloud. Try again.';
    window.__authBusy = false;
    render();
  }
}
 
/* =========================================================
   PAGE: COOKING APP
   ========================================================= */
function renderApp(){
  const s = users[currentUser];
  ensureProgressState(s);
  applyUserTheme(s);
  if(s && s.uid && xpVisualUid !== s.uid){ xpVisualUid = s.uid; xpVisualValue = Number(s.xp) || 0; xpVisualQueue = []; }
  watchCurrentUserXP(s);
  if(s && s.uid) settlePreviousChallengePlacements().catch(err => console.error('Could not settle challenge placements:', err));
  const visibleXP = getXPVisualValue(s);
  const lvl = levelIndex(visibleXP);
  const levelInfo = LEVELS[lvl];
  const nextInfo = LEVELS[lvl+1];
  const pct = nextInfo ? Math.round(((visibleXP - levelInfo.threshold)/(nextInfo.threshold-levelInfo.threshold))*100) : 100;
 
  return `
  <div class="app-shell">
    <aside class="app-sidebar">
      <div class="sidebar-brand" onclick="switchAppView('home')"><span class="sidebar-brand-mark">✳</span><b>chyve</b></div>
      <div class="sidebar-caption">YOUR KITCHEN</div>
      <nav class="sidebar-nav" aria-label="Main navigation">
        <button type="button" class="side-link ${appView==='home'?'active':''}" onclick="switchAppView('home')"><span>⌂</span><b>Home</b></button>
        <button type="button" class="side-link ${appView==='browse'||appView==='upload'?'active':''}" onclick="switchAppView('browse')"><span>⌕</span><b>Browse</b></button>
        <button type="button" class="side-link ${appView==='path'?'active':''}" onclick="switchAppView('path')"><span>⌁</span><b>Path</b></button>
        <button type="button" class="side-link ${appView==='schedule'?'active':''}" onclick="switchAppView('schedule')"><span>▦</span><b>Schedule</b></button>
        <button type="button" class="side-link ${appView==='shop'?'active':''}" onclick="switchAppView('shop')"><span>✦</span><b>Shop</b><small>🪙 ${s.coins}</small></button>
        <button type="button" class="side-link ${appView==='challenges'?'active':''}" onclick="switchAppView('challenges')"><span>♧</span><b>Challenges</b></button>
        <button type="button" class="side-link ${appView==='leaderboard'||appView==='groups'?'active':''}" onclick="switchAppView('leaderboard')"><span>♙</span><b>Leaderboard</b></button>
        ${currentUserIsAdmin() ? `<button type="button" class="side-link ${appView==='admin'?'active':''}" onclick="switchAppView('admin')"><span>⚙</span><b>Admin</b></button>` : ''}
      </nav>
      <div class="sidebar-bottom"><button type="button" class="sidebar-user" onclick="openProfile('${jsStr(currentUser)}')"><span class="sidebar-user-avatar">${s.photo?`<img src="${s.photo}" alt="">`:esc(currentUser.slice(0,1).toUpperCase())}</span><span><b>${esc(s.displayName||currentUser)}</b><small>${levelInfo.name} · ${s.streak} day streak</small></span><span class="sidebar-user-more">···</span></button></div>
    </aside>
    <section class="app-window">
    <header class="app-topbar">
      <div class="app-topbar-brand">
        <div class="brand" style="cursor:pointer;" title="Your profile" onclick="openProfile('${jsStr(currentUser)}')">Chyve</div>
      </div>
      <div class="stat-pills">
        <div class="pill streak"><span class="streak-flame" style="--streak-color:${(COSMETICS.find(c=>c.id===s.equippedCosmetics.streak)||{}).color||'#F07832'}">${s.streak}</span><span>${s.streak===1?'day':'days'}</span></div>
        <div class="pill level">${levelInfo.name}
          <div class="xp-bar-wrap"><div class="xp-bar-fill" style="width:${pct}%;"></div></div>
        </div>
        <button type="button" class="pill coin-pill" title="Open the coin shop" onclick="switchAppView('shop')">🪙 ${s.coins}</button>
        <div class="avatar-menu">
          <button type="button" class="avatar-btn${appView==='profile' && !viewingUser?' active':''}" title="Profile" aria-label="Open profile" onclick="openProfile('${jsStr(currentUser)}')">${s.photo ? `<img src="${s.photo}" alt="">` : esc(currentUser.slice(0,1).toUpperCase())}</button>
        </div>
      </div>
    </header>
    <div class="app-main">
      <div class="view-enter${viewShouldAnimate?' anim':''}">
      ${activeDishId && (appView==='path' || appView==='browse') ? renderDishFlow(s) : (
        appView==='home' ? renderHome(s) :
        appView==='browse' ? renderBrowse(s) :
        appView==='path' ? renderPath(s) :
        appView==='shop' ? renderShop(s) :
        appView==='schedule' ? renderSchedule(s) :
        appView==='challenges' ? renderChallenges(s) :
        appView==='leaderboard' ? renderLeaderboard(s) :
        appView==='groups' ? renderGroups(s) :
        appView==='upload' ? renderUpload(s) :
        appView==='admin' && currentUserIsAdmin() ? renderAdmin() :
        renderProfile(s)
      )}
      </div>
    </div>
    </section>
    ${renderRewardOverlay()}
    ${renderScheduleRecipeModal()}
    ${socialNotice ? `<div class="social-toast">${esc(socialNotice)}</div>` : ''}
  </div>
  `;
}
function openHomeRecipe(id){const dish=findDish(id);if(!dish)return;switchAppView(dish.community?'browse':'path');openDish(id);}
function renderHome(s){
  ensureProgressState(s);
  const name=s.displayName||currentUser;
  const recentCooked=s.completed.slice().reverse().map(id=>findDish(id)).filter(Boolean).slice(0,4);
  const recentUploads=communityDishes.filter(d=>d.community&&((s.uid&&String(d.authorUid)===String(s.uid))||String(d.author||'').toLowerCase()===String(currentUser||'').toLowerCase())).sort((a,b)=>(Number(b.createdAt)||0)-(Number(a.createdAt)||0)).slice(0,4);
  const avatar=s.photo?`<img src="${esc(safePhotoSrc(s.photo))}" alt="">`:esc(String(name||'?').slice(0,1).toUpperCase());
  const recipeCards=(rows,empty,emptyAction,emptyLabel='Explore recipes')=>rows.length?`<div class="home-recipe-grid">${rows.map((dish,i)=>`<button type="button" class="home-recipe-card" onclick="openHomeRecipe('${jsStr(String(dish.id))}')"><span class="home-recipe-image">${dish.photo?`<img src="${esc(safePhotoSrc(dish.photo))}" alt="" loading="lazy">`:`<span>${dish.emoji||'🍽️'}</span>`}<i>${String(i+1).padStart(2,'0')}</i></span><span class="home-recipe-copy"><b>${esc(dish.name)}</b><small>${esc(dish.time||'Recipe')}</small></span><span class="home-recipe-arrow">↗</span></button>`).join('')}</div>`:`<div class="home-empty"><span>${empty}</span><button type="button" onclick="${emptyAction}">${emptyLabel} <b>→</b></button></div>`;
  const totalCooked=s.completed.length;
  const level=LEVELS[levelIndex(s.xp)];
  return `<div class="home-page">
    <section class="home-welcome"><div class="home-welcome-glow"></div><div class="home-welcome-copy"><span class="action-eyebrow">YOUR KITCHEN, AT A GLANCE</span><h1>Welcome back, ${esc(name)}.</h1><p>Every meal is a little progress. See what you’ve been cooking lately.</p><div class="home-quick-stats"><div><span>✦</span><b>${Number(s.xp)||0}</b><small>total XP</small></div><div><span>◉</span><b>${Number(s.coins)||0}</b><small>coins</small></div><div><span class="home-stat-flame" aria-hidden="true"></span><b>${s.streak}</b><small>day streak</small></div></div></div><button type="button" class="home-profile-card" onclick="openProfile('${jsStr(currentUser)}')"><span class="home-avatar ${equippedAvatarClass(s)}" style="${equippedAvatarStyle(s)}">${avatar}</span><span class="home-profile-info"><small>YOUR PROFILE</small><b>${esc(name)}</b><i>${esc(level.name)} · ${totalCooked} cooked</i></span><span class="home-profile-arrow">↗</span></button></section>
    <section class="home-section"><div class="home-section-head"><div><span class="action-eyebrow">FROM YOUR KITCHEN</span><h2>Recently cooked</h2></div><button type="button" class="home-section-link" onclick="switchAppView('path')">View your path <b>→</b></button></div>${recipeCards(recentCooked,'Your first dish is waiting.','switchAppView(\'browse\')')}</section>
    <section class="home-section home-upload-section"><div class="home-section-head"><div><span class="action-eyebrow">SHARED WITH THE COMMUNITY</span><h2>Recently uploaded</h2></div><button type="button" class="home-section-link" onclick="switchAppView('upload')">Share a recipe <b>→</b></button></div>${recipeCards(recentUploads,'Your published recipes will show up here.','switchAppView(\'upload\')','Share a recipe')}</section>
  </div>`;
}
function renderShop(s){ return `<div class="shop-page"><div class="shop-hero"><div><span class="action-eyebrow">CHYVE STUDIO</span><h2>Make it feel like yours.</h2><p>Preview each style in your kitchen before you spend a coin.</p></div><div class="coin-wallet"><span>🪙</span><b>${s.coins}</b><small>coins to spend</small></div></div>${renderCosmeticStore(s)}</div>`; }
function scheduleWeekStart(){
  const now=new Date();const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  start.setDate(start.getDate()-((start.getDay()+6)%7)+(scheduleWeekOffset*7));return start;
}
function localDateKey(date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
function changeScheduleWeek(delta){scheduleWeekOffset+=delta;selectedScheduleDays.clear();render(false);}
function openScheduledRecipe(id){const s=users[currentUser],dish=findDish(id);if(s&&dish&&!dishCompleted(s,dish.id)&&isDishPathLocked(s,dish)){switchAppView('path');showNotice('That recipe is planned. It will open as you progress along your path.');return;}switchAppView('path');openDish(id);}
function refreshScheduleSelection(){document.querySelectorAll('.schedule-day').forEach(card=>card.classList.toggle('selected',selectedScheduleDays.has(card.dataset.date)));}
function startScheduleDrag(event,index){
  if((event.button!==undefined&&event.button!==0)||event.target.closest('button,a,select,input'))return;
  scheduleDragActive=true;scheduleDragStart=index;
  const cards=[...document.querySelectorAll('.schedule-day')];selectedScheduleDays=new Set(cards[index]?[cards[index].dataset.date]:[]);refreshScheduleSelection();
}
function extendScheduleDrag(index){
  if(!scheduleDragActive)return;const cards=[...document.querySelectorAll('.schedule-day')];
  const lo=Math.min(scheduleDragStart,index),hi=Math.max(scheduleDragStart,index);
  selectedScheduleDays=new Set(cards.slice(lo,hi+1).map(card=>card.dataset.date));refreshScheduleSelection();
}
function finishScheduleDrag(){if(!scheduleDragActive)return;scheduleDragActive=false;scheduleDragStart=-1;render(false);}
function clearScheduleSelection(){selectedScheduleDays.clear();render(false);}
function toggleScheduleDay(dateKey){if(selectedScheduleDays.has(dateKey))selectedScheduleDays.delete(dateKey);else selectedScheduleDays.add(dateKey);render(false);}
function browseForSchedule(){scheduleBrowseMode=true;switchAppView('browse');}
function leaveScheduleBrowse(){scheduleBrowseMode=false;switchAppView('schedule');}
function openScheduleRecipePicker(id){
  schedulePickerRecipeId=String(id);schedulePickerDays=new Set(selectedScheduleDays);
  if(!schedulePickerDays.size)schedulePickerDays.add(localDateKey(scheduleWeekStart()));render(false);
}
function toggleSchedulePickerDay(dateKey){if(schedulePickerDays.has(dateKey))schedulePickerDays.delete(dateKey);else schedulePickerDays.add(dateKey);render(false);}
function closeScheduleRecipePicker(){schedulePickerRecipeId=null;schedulePickerDays.clear();render(false);}
function saveScheduleRecipeSelection(){
  const s=users[currentUser],id=String(schedulePickerRecipeId||'');
  if(!s||!id||!schedulePickerDays.size){showNotice('Choose at least one day for this recipe.');return;}
  ensureProgressState(s);schedulePickerDays.forEach(date=>{s.mealSchedule[date]=id;});
  const count=schedulePickerDays.size;syncUserProfile(currentUser,s);schedulePickerRecipeId=null;schedulePickerDays.clear();
  selectedScheduleDays.clear();scheduleBrowseMode=false;switchAppView('schedule');
  const dish=findDish(id);showNotice(`${dish?dish.name:'Recipe'} scheduled for ${count} day${count===1?'':'s'}.`);
}
function renderSchedule(s){
  if(!scheduleDragListenerBound){window.addEventListener('pointerup',finishScheduleDrag);window.addEventListener('pointercancel',finishScheduleDrag);scheduleDragListenerBound=true;}
  ensureProgressState(s);
  const start=scheduleWeekStart();
  const days=Array.from({length:7},(_,i)=>{const date=new Date(start);date.setDate(start.getDate()+i);const key=localDateKey(date);return{date,key,recipe:findDish(s.mealSchedule[key])};});
  const planned=days.filter(d=>d.recipe).length;
  const end=days[6].date;
  const range=start.toLocaleDateString(undefined,{month:'short',day:'numeric'})+' – '+end.toLocaleDateString(undefined,{month:'short',day:'numeric'});
  const todayKey=localDateKey(new Date()),selectedCount=selectedScheduleDays.size;
  return `<div class="schedule-page">
    <header class="schedule-heading"><div><span class="action-eyebrow">Weekly meal plan</span><h2>What’s cooking?</h2><p>Drag across days to plan several at once. Choose your recipe in Browse.</p></div><div class="schedule-progress"><b>${planned}/7</b><small>days planned</small></div></header>
    <section class="schedule-calendar">
      <div class="schedule-calendar-head"><div><span class="schedule-kicker">YOUR WEEK</span><h3>${range}</h3></div><div class="schedule-week-controls"><button type="button" aria-label="Previous week" onclick="changeScheduleWeek(-1)">←</button><button type="button" onclick="scheduleWeekOffset=0;selectedScheduleDays.clear();render(false)" ${scheduleWeekOffset===0?'disabled':''}>This week</button><button type="button" aria-label="Next week" onclick="changeScheduleWeek(1)">→</button></div></div>
      <div class="schedule-actions"><span>${selectedCount?`${selectedCount} day${selectedCount===1?'':'s'} selected`:'Select one day or drag across several'}</span><div>${selectedCount?'<button type="button" class="btn btn-ghost btn-small" onclick="clearScheduleSelection()">Clear</button>':''}<button type="button" class="btn btn-primary" onclick="browseForSchedule()">${selectedCount?'Choose a recipe for '+selectedCount+' days':'Browse recipes'} <span>↗</span></button></div></div>
      <div class="schedule-grid">${days.map(({date,key,recipe},i)=>`<article class="schedule-day${key===todayKey?' today':''}${recipe?' has-recipe':''}${selectedScheduleDays.has(key)?' selected':''}" data-date="${key}" tabindex="0" aria-label="${date.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}${recipe?`, ${recipe.name}`:''}" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();toggleScheduleDay('${key}')}" onpointerdown="startScheduleDrag(event,${i})" onpointerenter="extendScheduleDrag(${i})"><div class="schedule-day-head"><span>${date.toLocaleDateString(undefined,{weekday:'short'}).toUpperCase()}</span><b>${date.getDate()}</b></div>${recipe?`<div class="schedule-recipe-photo">${recipe.photo?`<img src="${esc(safePhotoSrc(recipe.photo))}" alt="">`:`<span>${recipe.emoji||'🍽️'}</span>`}</div><div class="schedule-recipe-name">${esc(recipe.name)}</div><small class="schedule-recipe-meta">${esc(recipe.time||'')} · ${recipe.xp||0} XP</small><button type="button" class="schedule-open-recipe" onclick="event.stopPropagation();openScheduledRecipe('${jsStr(String(recipe.id))}')">View recipe <span>↗</span></button>`:`<div class="schedule-empty"><span>＋</span><small>Choose a dish</small></div><div class="schedule-day-empty-label">No recipe planned</div>`}</article>`).join('')}</div>
    </section><p class="schedule-note">Plans are saved to your account. Drag over dates, then pick one recipe to fill them together.</p>
  </div>`;
}
function renderScheduleRecipeModal(){
  if(!schedulePickerRecipeId)return '';const dish=findDish(schedulePickerRecipeId);if(!dish)return '';
  const start=scheduleWeekStart();const days=Array.from({length:7},(_,i)=>{const date=new Date(start);date.setDate(start.getDate()+i);return{date,key:localDateKey(date)};});
  const count=schedulePickerDays.size;
  return `<div class="schedule-picker-backdrop" role="presentation" onclick="if(event.target===this)closeScheduleRecipePicker()"><section class="schedule-picker-modal" role="dialog" aria-modal="true" aria-labelledby="schedule-picker-title"><button type="button" class="schedule-picker-close" aria-label="Close" onclick="closeScheduleRecipePicker()">×</button><span class="action-eyebrow">Add to your week</span><h2 id="schedule-picker-title">Schedule ${esc(dish.name)}</h2><p>Choose the days you want to make this recipe.</p><div class="schedule-picker-days">${days.map(({date,key})=>`<button type="button" class="schedule-picker-day${schedulePickerDays.has(key)?' selected':''}" onclick="toggleSchedulePickerDay('${key}')"><span>${date.toLocaleDateString(undefined,{weekday:'short'}).toUpperCase()}</span><b>${date.getDate()}</b></button>`).join('')}</div><div class="schedule-picker-footer"><span>${count} day${count===1?'':'s'} selected</span><button type="button" class="btn btn-primary" onclick="saveScheduleRecipeSelection()" ${count?'':'disabled'}>Schedule for ${count} day${count===1?'':'s'}</button></div></section></div>`;
}

function renderRewardOverlay(){
  if(!rewardNotifications.length) return '';
  const rows = rewardNotifications;
  const headline = rows.length === 1
    ? (rows[0].kind === 'mastery' ? 'Mastery unlocked!' : rows[0].kind === 'badge' ? 'Badge earned!' : rows[0].kind === 'cosmetic' ? 'New style unlocked!' : 'Challenge reward!')
    : 'A little kitchen celebration!';
  return `<div class="reward-overlay" role="dialog" aria-modal="true" aria-labelledby="reward-title">
    <div class="reward-card"><div class="reward-sparkle" aria-hidden="true">✦</div>
      <p class="action-eyebrow">A new milestone</p><h2 id="reward-title">${headline}</h2>
      <div class="reward-list">${rows.map(item=>`<article class="reward-row"><span class="reward-icon">${esc(item.icon)}</span><div><b>${esc(item.name)}</b><small>${esc(item.description)}</small></div></article>`).join('')}</div>
      <button type="button" class="btn btn-primary reward-dismiss" onclick="dismissRewardNotifications()">Lovely · keep going</button>
    </div>
  </div>`;
}
function dismissRewardNotifications(){
  rewardNotifications = [];
  render(false);
}
function purchaseCosmetic(id){
  const s = users[currentUser];
  const item = COSMETICS.find(c => c.id === id);
  if(!s || !item) return;
  ensureProgressState(s);
  if(s.ownedCosmetics.includes(id)){ showNotice('You already own this style.'); return; }
  if(s.coins < item.cost){ showNotice('You need ' + (item.cost - s.coins) + ' more coins for this style.'); return; }
  s.coins -= item.cost;
  s.ownedCosmetics.push(id);
  syncUserProfile(currentUser, s);
  queueRewardNotifications([rewardNotification('cosmetic', item.name + ' unlocked!', 'Your new style is ready to equip.', item.icon)]);
  render(false);
}
function equipCosmetic(id){
  const s = users[currentUser];
  const item = COSMETICS.find(c => c.id === id);
  if(!s || !item) return;
  ensureProgressState(s);
  if(!s.ownedCosmetics.includes(id)) return;
  s.equippedCosmetics[item.type] = id;
  if(item.type === 'theme'){
    s.theme = {mode:s.themeMode || 'light',accent:item.theme.accent};
    if(window.Theme) window.Theme.apply(s.theme);
    activeThemeUser = s.username || currentUser || '';
  }
  if(item.type === 'streak') s.equippedCosmetics.streak = id;
  syncUserProfile(currentUser, s);
  showNotice(item.name + ' equipped.');
  render(false);
}
function equippedAvatarClass(person){
  const equipped = person && person.equippedCosmetics || {};
  const outline = COSMETICS.find(c => c.id === equipped.outline);
  const effect = COSMETICS.find(c => c.id === equipped.effect);
  return [outline && outline.type === 'outline' ? 'avatar-' + outline.id : '', effect && effect.type === 'effect' ? 'avatar-' + effect.id : ''].filter(Boolean).join(' ');
}
function equippedAvatarStyle(person){
  const item=COSMETICS.find(c=>c.id===(person&&person.equippedCosmetics||{}).outline);
  return item&&item.color?`--outline-color:${item.color};`:'';
}
function cosmeticPreview(item,s){
  if(item.type==='theme')return `<div class="cosmetic-preview theme-preview ${s.themeMode==='dark'?'dark':'light'}" style="--preview-accent:${item.color}"><div class="theme-preview-sidebar"><i></i><i></i><i></i><i></i></div><div class="theme-preview-main"><div class="theme-preview-top"><i></i><i></i><i></i></div><div class="theme-preview-welcome"><b>Good evening, Cook</b><span>Your kitchen, your rhythm.</span></div><div class="theme-preview-stats"><i><b>1,240</b><small>XP</small></i><i><b>86</b><small>COINS</small></i><i><b>4</b><small>STREAK</small></i></div><div class="theme-preview-recipes"><i></i><i></i><i></i></div></div><span class="theme-preview-mode">${s.themeMode==='dark'?'DARK':'LIGHT'} HOME</span></div>`;
  if(item.type==='outline')return `<div class="cosmetic-preview outline-preview"><span class="outline-preview-avatar ${'avatar-'+item.id}" style="--outline-color:${item.color||'var(--accent)'}">${s.photo?`<img src="${esc(safePhotoSrc(s.photo))}" alt="">`:esc(String(s.displayName||currentUser||'C').slice(0,1).toUpperCase())}</span><span><b>Your profile</b><small>Level · XP · badges</small></span><i>↗</i></div>`;
  if(item.type==='streak')return `<div class="cosmetic-preview streak-preview"><div class="streak-preview-label">YOUR CURRENT STREAK</div><span class="shop-streak-flame" style="--streak-color:${item.color||'#F07832'}"><b>12</b></span><strong>12 days</strong><small>Keep the flame going</small></div>`;
  if(item.type==='completion'){
    const effect=item.id==='completion-flame'?'flame':item.id==='completion-petal'?'petal':'spark';
    return `<div class="cosmetic-preview completion-preview ${effect}"><span class="completion-preview-particle p1"></span><span class="completion-preview-particle p2"></span><span class="completion-preview-particle p3"></span><span class="completion-preview-particle p4"></span><div class="completion-preview-check">✓</div><b>Dish complete</b><small>+20 XP · beautifully done</small><i>+20 XP</i></div>`;
  }
  return '';
}
function renderCosmeticStore(s){
  if(!s || s.username !== currentUser) return '';
  ensureProgressState(s);
  const activeTheme = COSMETICS.find(c=>c.id===s.equippedCosmetics.theme);
  const groups = [
    ['Themes', 'theme'],
    ['Profile outlines', 'outline'],
    ['Completion effects', 'completion'],
    ['Streak flames', 'streak']
  ];
  return `<section class="cosmetic-store">
    <div class="cosmetic-store-head"><div><h3>See it in your kitchen</h3><p>Every preview shows how this style looks when it’s yours. Themes preview your whole home in the current display mode.</p><p class="coin-earn-note">Earn 20 coins for each recipe, 8 for each challenge vote, and 15 for each challenge entry. Challenge placements add even more.</p></div></div>
    <div class="theme-controls"><div><b>Display mode</b><small>Your chosen theme follows this setting.</small></div><button type="button" role="switch" aria-checked="${s.themeMode==='dark'}" class="theme-switch${s.themeMode==='dark'?' on':''}" onclick="setThemeMode('${s.themeMode==='dark'?'light':'dark'}')"><span class="theme-switch-track"><i></i></span><b>Dark mode</b><small>${s.themeMode==='dark'?'On':'Off'}</small></button><span class="theme-active-label"><i style="--theme-dot:${activeTheme&&activeTheme.color||'#2F9163'}"></i>${esc(activeTheme&&activeTheme.name||'Green')} theme</span></div>
    ${groups.map(([label,type])=>`<h4>${label}</h4><div class="cosmetic-grid">${COSMETICS.filter(item=>item.type===type).map(item=>{
      const owned = s.ownedCosmetics.includes(item.id);
      const equipped = (s.equippedCosmetics[type] || (type==='streak' ? 'streak-default' : '')) === item.id;
      const action = equipped ? `<button type="button" class="btn btn-ghost" disabled>Equipped ✓</button>` : owned
        ? `<button type="button" class="btn btn-primary" onclick="equipCosmetic('${item.id}')">Equip</button>`
        : `<button type="button" class="btn ${s.coins>=item.cost?'btn-gold':'btn-ghost'}" onclick="purchaseCosmetic('${item.id}')">${item.cost===0?'Free':'🪙 '+item.cost+' · Unlock'}</button>`;
      return `<article class="cosmetic-card${equipped?' equipped':''}">${cosmeticPreview(item,s)}<div class="cosmetic-card-copy"><b>${esc(item.name)}</b><small>${esc(item.desc)}</small></div>${action}</article>`;
    }).join('')}</div>`).join('')}
  </section>`;
}
function setThemeMode(mode){
  if(mode!=='light'&&mode!=='dark')return;
  const s=users[currentUser]; if(!s)return; ensureProgressState(s); s.themeMode=mode;
  const item=COSMETICS.find(c=>c.id===s.equippedCosmetics.theme&&c.type==='theme');
  s.theme={mode,accent:item?item.theme.accent:'green'};
  if(window.Theme)window.Theme.apply(s.theme);
  activeThemeUser=s.username||currentUser||''; syncUserProfile(currentUser,s); render(false);
}
function renderMasteryProgress(person){
  const mastery = person && person.mastery || {};
  const entries = KITCHEN_TOOLS.map(tool=>({id:'tool-'+tool.id,name:tool.name,icon:'🛠️'})).concat(MASTERY_STYLES.map(style=>({id:'style-'+style.id,name:style.name,icon:style.icon})));
  return `<section class="mastery-section"><div class="mastery-section-head"><div><h3>Kitchen mastery</h3><p>Each completed recipe sharpens the tools and techniques you use.</p></div><span class="mastery-milestone-note">1 · 3 · 5 recipes</span></div><div class="mastery-grid">${entries.map(entry=>{
    const count = Math.max(0, Number(mastery[entry.id]) || 0);
    const rank = MASTERY_STEPS.filter(step=>count>=step.count).slice(-1)[0];
    const next = MASTERY_STEPS.find(step=>count<step.count);
    const progress = next ? Math.min(100, Math.round(count/next.count*100)) : 100;
    return `<article class="mastery-card${rank?' mastered':''}"><span>${entry.icon}</span><div class="mastery-card-copy"><b>${esc(entry.name)}</b><small>${rank?rank.title:count+' recipe'+(count===1?'':'s')+' completed'}${next?' · '+next.count+' for '+next.title:''}</small><div class="mastery-progress"><i style="width:${progress}%"></i></div></div></article>`;
  }).join('')}</div></section>`;
}
 
function switchAppView(v){
  if(v === 'admin' && !currentUserIsAdmin()) return;   // admin page is for admins only
  appView = v;
  avatarOpen = false;
  adminUserId = null;
  if(v === 'admin'){
    activeDishId = null;
    dishStage = 'overview';
    adminLoad();
  }
  if(v === 'profile') viewingUser = null;
  if(v === 'shop' || v === 'schedule') { activeDishId = null; dishStage = 'overview'; }
  if(v === 'groups') activeGroupId = null;
  if(v === 'upload'){
    recipeOutForReview = false;
    recipeUploadRunId++;          // drop any check still running for an earlier visit
    recipeUploadStage = 'form';
    recipeUploadResult = null;
  }
  if(v === 'path' || v === 'profile'){
    activeDishId = null;
    dishStage = 'overview';
  } else if(v === 'leaderboard' || v === 'groups'){
    activeDishId = null;
    dishStage = 'overview';
    loadLeaderboard();
  } else if(v === 'challenges'){
    activeDishId = null;
    dishStage = 'overview';
    loadChallengeData();
  } else if(v === 'browse'){
    activeDishId = null;
    dishStage = 'overview';
    loadApprovedRecipes();
  } else if(v === 'upload'){
    activeDishId = null;
    dishStage = 'overview';
  } else if(v === 'home'){
    activeDishId = null;
    dishStage = 'overview';
    if(!communityDishes.length&&!communityLoading)loadApprovedRecipes();
  }
  render();
}
function getCurrentGroupRecipes(s){
  const level = unlockedLevelIndex(s);
  const tier = levelTier(level);
  const group = currentPathGroup(s);
  return DISHES.filter(d => d.tier === tier && d.group === group);
}
function getSuggestedDish(s){
  const pool = getCurrentGroupRecipes(s);
  return pool.find(d => !s.completed.includes(d.id)) || null;
}
 
document.addEventListener('click', function(e){
  const btn = e.target.closest('button');
  if(btn && !btn.getAttribute('type')) btn.setAttribute('type', 'button');
  if(avatarOpen && !e.target.closest('.avatar-menu')){ avatarOpen=false; render(false); }
});
document.addEventListener('submit', function(e){
  e.preventDefault();
});
 
/* ---------- Dish flow: overview -> cooking -> completed ---------- */
function openDish(id){
  completionPhoto = '';
  loadCompletions(id);
  recordDishView(id).then(recorded => { if(recorded) loadCompletions(id); });
  activeDishId = id;
  commentPhotoChecked = false;
  const openedDish = findDish(id);
  if(openedDish && openedDish.community) loadRecipeComments(id);
  else recipeComments = [];
  dishStage = 'overview';
  avatarOpen = false;
  activeYieldAmount = null;
  render();
}
function closeDish(){
  completionPhoto = '';
  activeDishId = null;
  dishStage = 'overview';
  activeYieldAmount = null;
  render();
}
function startCooking(){
  completionPhoto = '';
  loadCompletions(activeDishId);
  dishStage = 'cooking';
  const dish = findDish(activeDishId);
  const info = dish ? getYieldInfo(dish) : null;
  activeYieldAmount = info ? info.amount : null;
  render();
}
function backToOverview(){
  dishStage = 'overview';
  render();
}
function setYield(amount){
  activeYieldAmount = amount;
  render(false);
}
function cookAnotherRecipe(){
  completionPhoto = '';
  const goBrowse = !!(lastCompletion && lastCompletion.dish && lastCompletion.dish.community);
  activeDishId = null;
  dishStage = 'overview';
  lastCompletion = null;
  activeYieldAmount = null;
  appView = goBrowse ? 'browse' : 'path';
  render();
}
function backToChyve(){
  completionPhoto = '';
  activeDishId = null;
  dishStage = 'overview';
  lastCompletion = null;
  activeYieldAmount = null;
  appView = 'path';
  render();
}
function openChallengesAfterCompletion(){
  completionPhoto = '';
  activeDishId = null;
  dishStage = 'overview';
  lastCompletion = null;
  activeYieldAmount = null;
  appView = 'challenges';
  render();
}
 
function renderDishFlow(s){
  if(dishStage==='completed' && lastCompletion) return renderCompletedPage(s);
  const dish = findDish(activeDishId);
  if(!dish) return '';
  if(dishStage==='checking') return renderCheckingPage(dish);
  if(dishStage==='denied') return renderDeniedPage(dish);
  if(dishStage==='cooking') return renderCookingPage(dish, s);
  return renderOverviewPage(dish, s);
}
 
/* ---------- Recipe overview page ---------- */
function renderOverviewPage(dish, s){
  const done = dishCompleted(s, dish.id);
  const eyebrow = dish.community
    ? (dish.author ? 'Community · ' + esc(dish.author) : 'Community recipe')
    : LEVELS[Math.min(dishLevel(dish),LEVELS.length-1)].name;
  return `
    <button type="button" class="back-btn" onclick="closeDish()">← Back</button>
    <div class="recipe-page">
      ${dishPhotoBanner(dish)}
      <div class="recipe-header">
        <div class="eyebrow">${eyebrow}</div>
        <h2>${esc(dish.name)}</h2>
        <div class="today-meta">
          <span>Total time: ${esc(dish.time)}</span>
          <span>${dish.xp} XP</span>
          <span>${ingredientsList(dish).length} ingredients</span>
          <span>${stepsList(dish).length} steps</span>
          ${viewsText(dish.id) ? `<span>${viewsText(dish.id)}</span>` : ''}
          ${completionsText(dish.id) ? `<span>${completionsText(dish.id)}</span>` : ''}
        </div>
        ${done ? '<p class="done-note">You have cooked this before — feel free to make it again.</p>' : ''}
        ${renderMacroCard(dish)}
        <button type="button" class="btn btn-ghost recipe-schedule-action" onclick="openScheduleRecipePicker('${jsStr(String(dish.id))}')">Schedule for ${Math.max(1,selectedScheduleDays.size)} day${Math.max(1,selectedScheduleDays.size)===1?'':'s'} <span>▦</span></button>
        <button type="button" class="btn btn-gold" onclick="startCooking()">${done ? 'View recipe again' : 'Start cooking'} →</button>
        ${currentUserIsAdmin() && dish.community ? `<button type="button" class="btn btn-ghost btn-take-down" onclick="takeDownRecipe('${jsStr(String(dish.id))}')">Take down recipe</button>` : ''}
      </div>
      ${dish.community ? renderRecipeComments(dish) : ''}
    </div>
  `;
}

function renderRecipeComments(dish){
  const canAttachRecipePhoto = !!(safePhotoSrc(dish.photo) && users[currentUser] && users[currentUser].uid && users[currentUser].uid === dish.authorUid);
  return `<section class="recipe-comments">
    <h3>Community comments</h3>
    ${currentUser ? `<form class="comment-form" onsubmit="submitRecipeComment(event, '${jsStr(String(dish.id))}')">
      <label for="recipe-comment-text">Add a comment</label>
      <textarea id="recipe-comment-text" maxlength="1000" required placeholder="What did you think of this recipe?"></textarea>
      ${canAttachRecipePhoto ? `<label class="comment-photo-option"><input id="comment-attach-photo" type="checkbox" ${commentPhotoChecked ? 'checked' : ''} onchange="commentPhotoChecked=this.checked"> Attach the recipe photo you uploaded</label>` : ''}
      <button class="btn btn-ghost btn-small" type="submit">Post comment</button>
    </form>` : `<p class="comment-login-note">Sign in to leave a comment.</p>`}
    ${recipeCommentsLoading ? '<p class="admin-empty">Loading comments…</p>' : ''}
    ${!recipeCommentsLoading && !visibleComments().length ? '<p class="comment-login-note">No comments yet.</p>' : ''}
    <div class="recipe-comment-list">${visibleComments().map(c => `<article class="recipe-comment">
      <div class="recipe-comment-head"><b>${esc(c.username || 'Cook')}</b><time>${esc(c.createdAt ? new Date(c.createdAt).toLocaleString() : '')}</time></div>
      <p>${esc(c.text)}</p>${(c.photoUrl || c.photoData) ? `<img class="comment-photo" src="${esc(safePhotoSrc(c.photoUrl || c.photoData))}" alt="Recipe photo attached by ${esc(c.username || 'cook')}" loading="lazy">` : ''}
    </article>`).join('')}</div>
  </section>`;
}
async function loadRecipeComments(recipeId){
  recipeCommentsLoading = true; recipeComments = [];
  try{ await waitRecipes(); const [list] = await Promise.all([window.listRecipeComments(recipeId), refreshSocialIndex()]); recipeComments = list; }
  catch(e){ console.error('Could not load comments:', e); }
  recipeCommentsLoading = false;
  if(String(activeDishId) === String(recipeId) && dishStage === 'overview') render(false);
}
async function submitRecipeComment(e, recipeId){
  e.preventDefault();
  const text = document.getElementById('recipe-comment-text')?.value || '';
  try{
    await waitRecipes();
    const dish = findDish(recipeId);
    const comment = await window.addRecipeComment({ recipeId, recipeName: dish && dish.name, text, attachPhoto: !!document.getElementById('comment-attach-photo')?.checked });
    recipeComments.push(comment); commentPhotoChecked = false; render(false);
  }catch(err){ showNotice(err.message || 'Could not post your comment.'); }
}
 
/* ---------- Cooking page: checkable ingredients + instructions ---------- */
function checkIconSVG(){
  return `<svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 7.5L5.5 11L12 3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function checklistItem(dishId, field, idx, text, checked, readonly){
  const cls = `check-item${checked?' checked':''}${readonly?' readonly':''}`;
  const onclick = readonly ? '' : ` onclick="toggleCheck('${jsStr(String(dishId))}', '${field}', ${idx})"`;
  const badgeContent = checked ? checkIconSVG() : (field==='steps' ? (idx+1) : '');
  return `<li class="${cls}"${onclick}>
    <span class="check-badge ${field==='steps'?'step-badge':''}">${badgeContent}</span>
    <span class="check-text">${text}</span>
  </li>`;
}
function getChecks(s, dish){
  if(!s.checks) s.checks = {};
  const saved = s.checks[dish.id] || {};
  const steps = stepsList(dish);
  const ingredients = ingredientsList(dish);
  if(!Array.isArray(saved.steps) || saved.steps.length !== steps.length) saved.steps = steps.map(()=>false);
  if(!Array.isArray(saved.ingredients) || saved.ingredients.length !== ingredients.length) saved.ingredients = ingredients.map(()=>false);
  s.checks[dish.id] = saved;
  return saved;
}
function toggleCheck(dishId, field, idx){
  const s = users[currentUser];
  const dish = findDish(dishId);
  if(!dish) return;
  const c = getChecks(s, dish);
  c[field][idx] = !c[field][idx];
  // The ingredient/instruction boxes are their own small scrollable panes.
  // A full re-render recreates them from scratch, which would normally reset
  // each one back to its top — so capture their scroll position first and
  // restore it right after, on top of never scrolling the outer page.
  const scrollLists = Array.from(document.querySelectorAll('.scroll-list'));
  const positions = scrollLists.map(el => el.scrollTop);
  render(false);
  const newScrollLists = document.querySelectorAll('.scroll-list');
  newScrollLists.forEach((el, i) => { if(positions[i] !== undefined) el.scrollTop = positions[i]; });
}
 
function renderYieldControl(dish, currentYield){
  const options = [1,2,4,8];
  return `
    <div class="yield-control">
      <span class="yield-current">Yield: <b>${formatYieldLabel(dish, currentYield)}</b></span>
      <div class="yield-options" role="group" aria-label="Adjust yield">
        ${options.map(n => `<button type="button" class="yield-opt ${currentYield===n?'active':''}" onclick="setYield(${n})">${n}</button>`).join('')}
      </div>
    </div>
  `;
}
 
function renderCookingPage(dish, s){
  const done = dishCompleted(s, dish.id);
  const rawIngredients = ingredientsList(dish);
  const ingredientGroups = ingredientSections(dish);
  const steps = stepsList(dish);
  const stepGroups = stepsSections(dish);
  const yieldInfo = getYieldInfo(dish);
  const currentYield = yieldInfo ? (activeYieldAmount || yieldInfo.amount) : null;
  const factor = (yieldInfo && currentYield) ? (currentYield / yieldInfo.amount) : 1;
  const ingredients = yieldInfo ? rawIngredients.map(t => scaleIngredientText(t, factor)) : rawIngredients;
  let ingredientIndex = 0;
  const scaledIngredientGroups = ingredientGroups.map(section=>({
    title: section.title,
    items: section.items.map(()=>ingredients[ingredientIndex++])
  }));
  const c = done ? {steps: steps.map(()=>true), ingredients: rawIngredients.map(()=>true)} : getChecks(s, dish);
  const checkedSteps = c.steps.filter(Boolean).length;
  const checkedIngredients = c.ingredients.filter(Boolean).length;
  const tools = detectToolsForDish(dish);
 
  return `
    <button class="back-btn" onclick="backToOverview()">← Back to recipe</button>
    <div style="max-width:900px;margin:0 auto;">${dishPhotoBanner(dish, true)}</div>
    <div class="cooking-header">
      <h2>${dish.name}</h2>
      ${(viewsText(dish.id) || completionsText(dish.id)) ? `<div class="steps-progress">${[viewsText(dish.id), completionsText(dish.id)].filter(Boolean).join(' · ')}</div>` : ''}
      ${!done ? `<div class="steps-progress"><b>${checkedSteps}/${steps.length}</b> instructions checked off</div>` : ''}
    </div>
    <div class="dish-detail">
      ${tools.length ? `
      <div class="tool-links">
        <span class="tool-links-label">Tools you'll need:</span>
        ${tools.map(t=>`<span class="tool-link-btn">${t.name}</span>`).join('')}
      </div>` : ''}
      <div>
        ${yieldInfo ? renderYieldControl(dish, currentYield) : ''}
        <h3>Ingredients <span style="color:var(--text-dim);font-weight:400;font-size:0.8rem;">(${checkedIngredients}/${ingredients.length} checked)</span></h3>
        <ul class="check-list scroll-list">
          ${renderChecklistSections(dish.id,'ingredients',scaledIngredientGroups,c.ingredients,done)}
        </ul>
      </div>
      <div>
        <h3>Instructions</h3>
        <ul class="check-list scroll-list">
          ${renderChecklistSections(dish.id,'steps',stepGroups,c.steps,done)}
        </ul>
      </div>
      ${renderMacroCard(dish, factor, yieldInfo ? formatYieldLabel(dish, currentYield) : '')}
      ${!done ? completionPhotoCard() : ''}
      <div class="complete-btn-row">
        ${done
          ? `<div class="cooked-chip">${checkIconSVG()} Already cooked</div><button class="btn btn-ghost" onclick="closeDish()">Back to choices</button>`
          : `<button type="button" class="btn btn-gold completion-submit-btn" ${completionPhoto ? '' : 'disabled'} onclick="completeDish('${jsStr(String(dish.id))}')"><span>${completionPhoto ? 'Finish this recipe' : 'Add a photo to finish'}</span><b>+${dish.xp} XP</b></button>`
        }
      </div>
    </div>
  `;
}
 
/* =========================================================
   NUTRITION ESTIMATES
   Macros are estimated by the server (Gemini) from the ingredient
   list ONLY. Uploaded recipes get theirs at upload time and store
   them on the recipe; built-in dishes have theirs saved in dishes.js.
   Nothing is estimated when a dish is merely viewed.
   ========================================================= */
function waitForFn(name, timeoutMs){
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      if(typeof window[name] === 'function') return resolve();
      if(Date.now() - start > (timeoutMs || 8000)) return reject(new Error(name + ' not ready'));
      setTimeout(tick, 50);
    };
    tick();
  });
}
function dishHasRealIngredients(dish){
  return !!dish && ingredientsList(dish).length > 0 && !/\[PLACEHOLDER\]/i.test(String(dish.ingredients || ''));
}
function getDishMacros(dish){
  if(!dish) return null;
  if(dish.macros && typeof dish.macros === 'object') return dish.macros;
  return null;
}
function scaleMacros(m, factor){
  const f = factor > 0 ? factor : 1;
  if(f === 1) return m;
  const g = v => Math.round(v * f * 10) / 10;
  return {
    ...m,
    calories: Math.round(m.calories * f),
    protein: g(m.protein), carbs: g(m.carbs), fat: g(m.fat),
    saturatedFat: g(m.saturatedFat), fiber: g(m.fiber), sugar: g(m.sugar),
    sodium: Math.round(m.sodium * f), cholesterol: Math.round(m.cholesterol * f)
  };
}
/* scale = selected portion ÷ default portion (1 = the recipe's default portion).
   Every value is multiplied by it, so the protein / carb / fat split stays identical. */
function macroCardHTML(baseMacros, scale, scaleLabel){
  const m = scaleMacros(baseMacros, scale);
  const isScaled = !!(scale && scale !== 1);
  const pCal = m.protein * 4, cCal = m.carbs * 4, fCal = m.fat * 9;
  const total = (pCal + cCal + fCal) || 1;
  const pct = v => Math.round((v / total) * 100);
  const per = isScaled ? ('Scaled ' + (Math.round(scale * 100) / 100) + '× for ' + (scaleLabel || 'this portion')) : m.servings > 1 ? ' \u00b7 recipe makes ' + m.servings + ' servings' : '';
  return `
  <div class="macro-card">
    <div class="macro-head"><h3>Estimated nutrition</h3><span class="macro-sub">${isScaled ? '' : 'Per serving'}${per}</span></div>
    <div class="macro-main">
      <div class="macro-tile cal"><div class="val">${m.calories}<small>kcal</small></div><div class="lbl">Calories</div></div>
      <div class="macro-tile"><div class="val">${m.protein}<small>g</small></div><div class="lbl">Protein</div></div>
      <div class="macro-tile"><div class="val">${m.carbs}<small>g</small></div><div class="lbl">Carbs</div></div>
      <div class="macro-tile"><div class="val">${m.fat}<small>g</small></div><div class="lbl">Fat</div></div>
    </div>
    <div class="macro-split" aria-hidden="true">
      <span class="p" style="width:${pct(pCal)}%"></span><span class="c" style="width:${pct(cCal)}%"></span><span class="f" style="width:${pct(fCal)}%"></span>
    </div>
    <div class="macro-legend">
      <span><i style="background:var(--vine)"></i>Protein ${pct(pCal)}%</span>
      <span><i style="background:var(--gold)"></i>Carbs ${pct(cCal)}%</span>
      <span><i style="background:var(--grape-light)"></i>Fat ${pct(fCal)}%</span>
    </div>
    <div class="macro-more">
      <div><span>Saturated fat</span><b>${m.saturatedFat} g</b></div>
      <div><span>Fiber</span><b>${m.fiber} g</b></div>
      <div><span>Sugar</span><b>${m.sugar} g</b></div>
      <div><span>Sodium</span><b>${m.sodium} mg</b></div>
      <div><span>Cholesterol</span><b>${m.cholesterol} mg</b></div>
    </div>
    <p class="macro-note">Estimate — real values vary with brands and portion sizes.</p>
  </div>`;
}
function renderMacroCard(dish, scale, scaleLabel){
  if(!dishHasRealIngredients(dish)) return '';
  const m = normalizeMacros(getDishMacros(dish));
  return m ? macroCardHTML(m, scale, scaleLabel) : '';
}
 
/* ---------- Completion photo + completion counts ---------- */
/* Views + completions live on the community recipe document in Firestore.
   Built-in path dishes are not in that collection, so they never record or show them. */
function loadCompletions(dishId){
  const first = findDish(dishId);
  if(!first || !first.community) return;
  const key = String(first.id);
  waitRecipes().then(() => window.getRecipeStats(key)).then(stats => {
    const dish = findDish(key);
    if(!stats || !dish) return;
    dish.views = stats.views;
    dish.completions = stats.completions;
    render(false);
  }).catch(e => console.error('Could not load recipe stats:', e));
}
function recordDishView(dishId){
  if(!currentUser) return Promise.resolve(false);
  const dish = findDish(dishId);
  if(!dish || !dish.community) return Promise.resolve(false);
  const key = String(dish.id);
  dish.views = (Number(dish.views) || 0) + 1;
  const s = users[currentUser];
  ensureProgressState(s);
  let progressChanged = false;
  if(!s.communityViewedRecipes.includes(key)){
    s.communityViewedRecipes.push(key);
    awardEligibleBadges(s);
    progressChanged = true;
  }
  if(progressChanged){ syncUserProfile(currentUser, s); render(false); }
  return waitRecipes()
    .then(() => window.incrementRecipeStat(key, 'views'))
    .then(() => true)
    .catch(e => { console.error('Could not record view:', e); return false; });
}
function viewsText(dishId){
  const dish = findDish(dishId);
  if(!dish || !dish.community) return '';
  const n = Number(dish.views) || 0;
  return n + ' view' + (n === 1 ? '' : 's');
}
function completionsText(dishId){
  const dish = findDish(dishId);
  if(!dish || !dish.community) return '';
  const n = Number(dish.completions) || 0;
  return n + ' completion' + (n === 1 ? '' : 's');
}
function handleCompletionPhotoPick(e){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  if(!file.type || file.type.indexOf('image/') !== 0){ showNotice('Choose a photo file.'); return; }
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = function(){
    const canvas = document.createElement('canvas');
    const max = 720;
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    completionPhoto = canvas.toDataURL('image/jpeg', 0.72);
    URL.revokeObjectURL(url);
    render(false);
  };
  img.onerror = function(){ showNotice('Could not read that image.'); URL.revokeObjectURL(url); };
  img.src = url;
}
function activePhotoDropTarget(){
  if(screen !== 'app') return '';
  if(appView === 'upload' && recipeUploadStage === 'form') return 'recipe';
  if(activeDishId && dishStage === 'cooking'){
    const dish = findDish(activeDishId);
    if(dish && !dishCompleted(users[currentUser] || {}, dish.id)) return 'completion';
  }
  return '';
}
function globalPhotoDropOverlay(){
  let overlay = document.getElementById('global-photo-drop-overlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.id = 'global-photo-drop-overlay';
    overlay.className = 'global-photo-drop-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<div class="global-photo-drop-message"><span class="recipe-photo-icon">' + genericImageIconSVG(28) + '</span><strong></strong><span>Release to add your image</span></div>';
    document.body.appendChild(overlay);
  }
  return overlay;
}
function clearGlobalPhotoDrop(){
  document.body.classList.remove('photo-drop-active');
  const overlay = document.getElementById('global-photo-drop-overlay');
  if(overlay) overlay.hidden = true;
}
function showGlobalPhotoDrop(target){
  const overlay = globalPhotoDropOverlay();
  overlay.querySelector('strong').textContent = target === 'recipe'
    ? 'Drop photo to add it to your recipe'
    : 'Drop photo to complete your recipe';
  overlay.hidden = false;
  document.body.classList.add('photo-drop-active');
}
function hasDraggedFiles(e){
  return !!(e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files'));
}
document.addEventListener('dragenter', function(e){
  const target = activePhotoDropTarget();
  if(!target || !hasDraggedFiles(e)) return;
  e.preventDefault();
  showGlobalPhotoDrop(target);
}, true);
document.addEventListener('dragover', function(e){
  const target = activePhotoDropTarget();
  if(!target || !hasDraggedFiles(e)) return;
  e.preventDefault();
  if(e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  showGlobalPhotoDrop(target);
}, true);
document.addEventListener('dragleave', function(e){
  if(e.target === document.documentElement && !e.relatedTarget) clearGlobalPhotoDrop();
}, true);
document.addEventListener('drop', function(e){
  const target = activePhotoDropTarget();
  if(!target || !hasDraggedFiles(e)) return;
  e.preventDefault();
  clearGlobalPhotoDrop();
  const file = Array.from(e.dataTransfer.files || []).find(f => f.type && f.type.indexOf('image/') === 0);
  if(!file){ showNotice('Choose an image file.'); return; }
  const dropEvent = { target: { files: [file] } };
  if(target === 'recipe') handleRecipePhotoPick(dropEvent);
  else handleCompletionPhotoPick(dropEvent);
}, true);
function clearCompletionPhoto(){ completionPhoto = ''; render(false); }
function completionPhotoCard(){
  return `
    <div class="recipe-photo-card completion-photo-card" style="grid-column:1 / -1;">
      <div class="action-eyebrow">Your cooking moment</div>
      <h3>Add a photo of your dish</h3>
      <p class="completion-photo-hint">Show us what you made to finish the recipe and earn XP.</p>
      <input id="completion-photo-input" type="file" accept="image/*" class="hidden" onchange="handleCompletionPhotoPick(event)">
      ${completionPhoto ? `
        <div class="recipe-photo-preview-wrap"><img src="${completionPhoto}" alt="Your dish"></div>
        <div class="recipe-photo-actions">
          <button type="button" class="btn btn-ghost" onclick="document.getElementById('completion-photo-input').click()">Change photo</button>
          <button type="button" class="btn btn-ghost" onclick="clearCompletionPhoto()">Remove photo</button>
        </div>
      ` : `
        <button type="button" class="recipe-photo-drop" onclick="document.getElementById('completion-photo-input').click()">
          <span class="recipe-photo-icon">${genericImageIconSVG(34)}</span>
          <strong>Choose your finished dish</strong>
          <span>Take a photo now or pick one from your device.</span>
        </button>
      `}
    </div>`;
}

/* Step 1: photo is submitted -> "checking" page -> apiCheck -> completed or denied page */
function recipeTextFor(dish){
  const ing = ingredientsList(dish).map(t => '- ' + t).join('\n');
  const steps = stepsList(dish).map((t, i) => (i + 1) + '. ' + t).join('\n');
  return 'Recipe name: ' + dish.name + '\n\nIngredients:\n' + ing + '\n\nInstructions:\n' + steps;
}
async function completeDish(dishId){
  const s = users[currentUser];
  const dish = findDish(dishId);
  if(!dish || dishCompleted(s, dish.id)) return;
  if(!completionPhoto){ showNotice('Add a photo of your dish to finish this recipe.'); return; }
  if(dishStage === 'checking') return; // a check is already running

  const runId = ++checkRunId;
  const photo = completionPhoto;
  checkResult = null;
  dishStage = 'checking';
  render();

  let outcome;
  try{
    if(typeof window.apiCheck !== 'function') throw new Error('apiCheck is not loaded');
    const res = await window.apiCheck(photo, recipeTextFor(dish), dish.photo);
    console.log('apiCheck result:', res);
    outcome = { complete: res.complete === true, reason: res.reason || '', error: false };
  }catch(e){
    console.error('Photo check failed:', e);
    outcome = { complete: false, reason: '', error: true };
  }

  // The user may have left the page (or started another check) while we waited.
  if(runId !== checkRunId || dishStage !== 'checking' || String(activeDishId) !== String(dish.id)) return;

  if(outcome.complete){
    finalizeDish(dishId, photo);
  } else {
    checkResult = outcome;
    dishStage = 'denied';
    render();
  }
}
function resubmitCompletion(){
  completionPhoto = '';
  checkResult = null;
  dishStage = 'cooking';
  render();
}
function renderCheckingPage(dish){
  return `
    <div class="completed-page">
      <div class="check-spinner"></div>
      <h2>Checking your dish...</h2>
      <p class="completed-sub">Hang tight while we take a look at your photo of <b>${esc(dish.name)}</b>.</p>
    </div>
  `;
}
function renderDeniedPage(dish){
  const r = checkResult || {};
  return `
    <div class="completed-page">
      <div class="denied-icon">&#10005;</div>
      <h2>${r.error ? "We couldn't check your photo" : 'Photo denied'}</h2>
      <p class="completed-sub">${r.error
        ? 'Something went wrong while checking. Please resubmit your photo.'
        : `We couldn't confirm that this photo shows your finished <b>${esc(dish.name)}</b>. Please resubmit a photo of the completed dish.`}</p>
      ${!r.error && r.reason ? `<p class="completed-sub" style="font-size:0.92rem;margin-top:10px;">${esc(r.reason)}</p>` : ''}
      <div class="completed-actions">
        <button class="btn btn-gold" onclick="resubmitCompletion()">Resubmit photo</button>
      </div>
    </div>
  `;
}

/* Step 2: photo approved -> award XP and show the completed page */
function finalizeDish(dishId, photo){
  const s = users[currentUser];
  const dish = findDish(dishId);
  if(!dish || dishCompleted(s, dish.id)) return;
  ensureProgressState(s);
 
  const prevLevel = levelIndex(s.xp);
  s.completed.push(dish.id);
  awardXP(s, dish.xp);
  const coinsEarned = awardCoins(s, 20);
  if(dish.community) s.communityCompletions += 1;
  const newMastery = awardRecipeMastery(s, dish);
  const newLevel = levelIndex(s.xp);
  if(!dish.community) s.currentGroup = currentPathGroup(s);
 
  const today = todayStr();
  if(s.completionDates.length===0){
    s.streak = 1;
  } else {
    const last = s.completionDates[s.completionDates.length-1];
    if(last===today){ /* already counted today */ }
    else if(dayDiff(last, today)===1){ s.streak += 1; }
    else { s.streak = 1; }
  }
  if(s.completionDates[s.completionDates.length-1] !== today){
    s.completionDates.push(today);
  }
 
  const newBadges = awardEligibleBadges(s);

  syncUserProfile(currentUser, s);

  // Keep the photo they uploaded for this completion (visible to admins).
  const photoSave = photo && s.uid
    ? waitFirestore().then(() => window.saveCompletionPhoto({ uid: s.uid, username: currentUser, recipeId: dish.id, recipeName: dish.name, photo }))
    : Promise.resolve(null);

  if(currentUser && dish.community){
    const key = String(dish.id);
    dish.completions = (Number(dish.completions) || 0) + 1;
    waitRecipes().then(() => window.incrementRecipeStat(key, 'completions')).then(() => loadCompletions(key)).catch(e => console.error('Could not record completion:', e));
    if(dish.authorUid){
      xpWatchQuietUntil = Date.now() + 5000;
      waitFirestore().then(() => window.awardRecipeCompletionXP({ recipeId: key, completerUid: s.uid, awardWeekId: currentWeekId() }))
        .then(result => { if(result && result.awarded && result.authorUid === s.uid){ s.xp = result.xp - 10; s.weeklyXp = result.weeklyXp - 10; s.weekId = currentWeekId(); awardXP(s, 10); awardEligibleBadges(s); syncUserProfile(currentUser, s); render(false); } })
        .catch(e => console.error('Could not award recipe completion XP:', e));
    }
  }
  completionPhoto = '';
 
  lastCompletion = { dish, leveledUp: newLevel>prevLevel, newLevelIdx:newLevel, newBadges, newMastery, coinsEarned, photo, photoPreview: photo || '', photoSaved: !photo || !s.uid, photoSaveError: false };
  dishStage = 'completed';
  if(!rewardNotifications.length) spawnConfettiGlobal();
  render();
  photoSave.then(record => {
    if(lastCompletion && lastCompletion.dish.id === dish.id){ lastCompletion.photoSaved = true; lastCompletion.photoPreview = record && record.photoUrl || lastCompletion.photoPreview; lastCompletion.photo = ''; render(false); }
  }).catch(e => {
    console.error('Could not save the completion photo:', e);
    if(lastCompletion && lastCompletion.dish.id === dish.id){ lastCompletion.photoSaveError = true; render(false); }
  });
}

async function retryCompletionPhoto(){
  if(!lastCompletion || !lastCompletion.photo || !users[currentUser]?.uid) return;
  lastCompletion.photoSaveError = false;
  render(false);
  try{
    await waitFirestore();
    const savedPhoto = await window.saveCompletionPhoto({ uid: users[currentUser].uid, username: currentUser, recipeId: lastCompletion.dish.id, recipeName: lastCompletion.dish.name, photo: lastCompletion.photo });
    lastCompletion.photoPreview = savedPhoto.photoUrl || lastCompletion.photoPreview;
    lastCompletion.photoSaved = true;
    lastCompletion.photo = '';
    showNotice('Completion photo saved and ready for challenges.');
  }catch(e){
    console.error('Could not save the completion photo:', e);
    lastCompletion.photoSaveError = true;
    showNotice('Photo upload failed. Check your connection and retry.');
  }
  render(false);
}
 
/* ---------- Recipe completed page ---------- */
function renderCompletedPage(s){
  const { dish, leveledUp, newLevelIdx, newBadges } = lastCompletion;
  const finishedPhoto = lastCompletion.photoPreview || dish.photo;
  const completionEffect = s.equippedCosmetics && s.equippedCosmetics.completion || '';
  const particle = completionEffect==='completion-petal'?'✿':completionEffect==='completion-flame'?'🔥':'✦';
  return `
    <div class="completed-page completed-celebration ${completionEffect}" style="--celebration-color:${(COSMETICS.find(c=>c.id===completionEffect)||{}).color||'var(--accent)'}">
      ${completionEffect ? `<div class="completion-particles" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--i:${i};--x:${(i-9)*24}px">${particle}</i>`).join('')}</div>` : ''}
      <div class="completion-success-mark" aria-hidden="true">✓</div>
      <div class="completion-result-photo"><img src="${esc(safePhotoSrc(finishedPhoto))}" alt="Your finished ${esc(dish.name)}"><span>Made by you</span></div>
      <h2>Recipe completed!</h2>
      <p class="completed-sub">You cooked <b>${dish.name}</b>. That’s a meal well made.</p>
      <div class="completion-xp-card"><span>XP EARNED</span><strong>+${dish.xp}</strong><small>Keep cooking to grow your streak</small></div>
      <div class="completion-coins-card"><span>🪙</span><b>+${lastCompletion.coinsEarned || 20} coins</b><small>Spend them in the Chyve shop on styles and celebrations.</small></div>
      <div class="completion-streak-card"><span>🔥</span><div><b>${s.streak}-day cooking streak</b><small>Your kitchen showed up today. Keep it going.</small></div></div>
      ${completionsText(dish.id) ? `<p class="completed-sub">${completionsText(dish.id)} so far</p>` : ''}
      ${leveledUp ? `<p class="completed-level">You have grown into a ${LEVELS[newLevelIdx].name}!</p>` : ''}
      ${newBadges.length ? `<div class="completed-badges">${newBadges.map(b=>`<div class="completed-badge-chip">${esc(b.icon || '🏅')} ${esc(b.name)}</div>`).join('')}</div>` : ''}
      ${lastCompletion.photoSaveError ? `<p class="completed-sub">Your completion is saved, but its photo did not upload.</p><button class="btn btn-ghost" onclick="retryCompletionPhoto()">Retry photo upload</button>` : ''}
      <div class="completed-actions">
        <button class="btn btn-gold" onclick="openChallengesAfterCompletion()">See this week’s challenge</button>
        <button class="btn btn-primary" onclick="cookAnotherRecipe()">Cook another recipe</button>
        <button class="btn btn-ghost" onclick="backToChyve()">Back to your Chyve</button>
      </div>
    </div>
  `;
}
 
/* ---------- Path view ---------- */
function renderPath(s){
  const lvl = unlockedLevelIndex(s);
  const activeGroup = currentPathGroup(s);
  const suggested = getSuggestedDish(s);
 
  const grouped = {};
  DISHES.forEach(dish => {
    const key = dish.tier+'-'+dish.group;
    if(!grouped[key]) grouped[key] = [];
    grouped[key].push(dish);
  });
 
  let html = `
    <div style="text-align:center;margin-bottom:8px;">
      <h2 style="color:var(--text-light);margin-bottom:8px;">Your path through Chyve</h2>
      <p style="color:var(--text-dim);">Cook any dish in a row to unlock the next row. One dish from the final row opens the next level.</p>
    </div>
    <div class="path-container">
      <div class="path-bg-decor">${pathBackgroundDecorSVG()}</div>
  `;
 
  let lastLevelMarker = -1;
  Object.keys(grouped).sort((a,b)=>{
    const [ta,ga] = a.split('-').map(Number), [tb,gb] = b.split('-').map(Number);
    return (ta-tb) || (ga-gb);
  }).forEach(key=>{
    const [tier, group] = key.split('-').map(Number);
    const dishes = grouped[key];
    const dLvl = dishLevel({tier, group});
 
    if(dLvl !== lastLevelMarker && group % 3 === 0){
      lastLevelMarker = dLvl;
      const levelName = LEVELS[Math.min(dLvl, LEVELS.length-1)].name;
      html += `<div class="tier-marker"><span class="line"></span>${tierIconSVG()}<span class="label">${levelName}</span>${tierIconSVG()}<span class="line"></span></div>`;
    }
 
    html += `<div class="dish-node-row">`;
    dishes.forEach(dish=>{
      const done = s.completed.includes(dish.id);
      const dLvl = dishLevel(dish);
      const locked = isDishPathLocked(s,dish);
      const current = !locked && !done && suggested && suggested.id === dish.id;
      html += dishNodeHTML(dish, {
        size:140, done, locked, current, clickable: !locked,
        statusText: locked ? 'Locked' : (done ? 'Cooked' : (current ? 'Up next' : '')),
        statusClass: locked ? 'locked' : (done ? 'done' : (current ? 'ready' : ''))
      });
    });
    html += `</div>`;
  });
 
  html += `</div>`;
  return html;
}
function isDishPathLocked(s,dish){const lvl=unlockedLevelIndex(s);const purchased=(s.unlockedRecipes||[]).includes(String(dish.id));return !purchased&&(dishLevel(dish)>lvl||(dishLevel(dish)===lvl&&dish.group>currentPathGroup(s)));}
 
/* ---------- Leaderboard view ---------- */
function loadLeaderboard(){
  leaderboardLoading = true;
  leaderboardRows = null;
  lbTieSeed = (Date.now() % 2147483647) || 1;
  render(false);
  hydrateAllUsersFromCloud().then(() => {
    leaderboardRows = leaderboardEntries(lbMode);
    leaderboardLoading = false;
    if(appView === 'leaderboard' || appView === 'groups') render(false);
  }).catch(() => {
    leaderboardRows = leaderboardEntries(lbMode);
    leaderboardLoading = false;
    if(appView === 'leaderboard' || appView === 'groups') render(false);
  });
}
function setLbMode(mode){
  lbMode = mode;
  lbTieSeed = (Date.now() % 2147483647) || 1;
  leaderboardRows = leaderboardEntries(lbMode);
  render(false);
}
function pageCornerHead(title, sub, btnLabel, btnOnclick, extra){
  return `
    <div class="page-head">
      <div class="social-hero">
        <div class="hero-glow"></div>
        <h2>${title}</h2>
        <p>${sub}</p>
        ${extra || ''}
      </div>
      <button type="button" class="btn btn-gold btn-small page-corner-btn" onclick="${btnOnclick}">${btnLabel}</button>
    </div>
  `;
}
function renderLeaderboard(s){
  const rows = leaderboardRows || leaderboardEntries(lbMode);
  const top = rows.slice(0, 3);
  const header = pageCornerHead(
    lbMode==='weekly' ? 'This week on Chyve' : 'The Chyve board',
    lbMode==='weekly' ? 'Every cook in the database, ranked by XP earned this week. Tied scores shuffle each time you open the board.' : 'Every cook in the database, ranked by total XP. Tied scores shuffle each time you open the board.',
    'Circles',
    "switchAppView('groups')",
    `<div class="week-chip"><span class="pulse-dot"></span>${rows.length} cook${rows.length===1?'':'s'} · ${esc(weekResetLabel())}</div>`
  ) + `
    <div class="mode-toggle">
      <button type="button" class="${lbMode==='alltime'?'active':''}" onclick="setLbMode('alltime')">All cooks</button>
      <button type="button" class="${lbMode==='weekly'?'active':''}" onclick="setLbMode('weekly')">This week</button>
    </div>
  `;
  if(leaderboardLoading && leaderboardRows === null){
    return header + `<div class="skel"></div><div class="skel"></div><div class="skel"></div>`;
  }
  if(rows.length === 0){
    return header + `<div class="empty-illus">No cooks on the board yet — finish a recipe to plant the first score.</div>`;
  }
  const podium = top.length ? `
    <div class="podium">
      ${top.map((row, i) => `
        <button type="button" class="podium-card p${i+1}" onclick="openProfile('${jsStr(row.username)}')">
          <div class="podium-place">${i===0?'First vine':(i===1?'Second vine':'Third vine')}</div>
          ${avatarHTML(row.displayName || row.username, row.photo, 'podium-avatar')}
          <div class="podium-name">${esc(row.displayName || row.username)}${isYou(row.username)?youChip():''}</div>
          <div class="podium-score">${row.score||0} XP</div>
        </button>
      `).join('')}
    </div>
  ` : '';
  const maxScore = Math.max(1, ...rows.map(r => r.score||0));
  return header + podium + `
    <div class="leaderboard-list">
      ${rows.map((row, i) => {
        const rank = i+1;
        const lvl = levelIndex(row.xp || 0);
        const me = isYou(row.username);
        const name = row.displayName || row.username || '?';
        return `
        <button type="button" class="leaderboard-row ${me?'me':''} rank-${rank}" style="animation-delay:${Math.min(i,12)*0.04}s" onclick="openProfile('${jsStr(row.username)}')">
          <div class="lb-rank">${rank}</div>
          ${avatarHTML(name, row.photo, 'lb-avatar')}
          <div class="lb-name">${esc(name)}${me?youChip():''}<div class="rank-bar"><span style="width:${Math.round(((row.score||0)/maxScore)*100)}%;"></span></div></div>
          <div class="lb-level">${LEVELS[lvl].name}</div>
          <div class="lb-xp">${row.score||0} XP</div>
        </button>`;
      }).join('')}
    </div>
  `;
}

function setBrowseQuery(v){
  browseQuery = v;
  const el = document.getElementById('browse-search');
  const pos = el ? el.selectionStart : String(v||'').length;
  render(false);
  const next = document.getElementById('browse-search');
  if(next){
    next.focus();
    const n = pos == null ? next.value.length : pos;
    next.setSelectionRange(n, n);
  }
}
function filteredCommunityDishes(){
  const q = String(browseQuery || '').trim().toLowerCase();
  const all = visibleCommunityDishes();
  if(!q) return all;
  return all.filter(dish => {
    const hay = [dish.name, dish.author, dish.desc, dish.ingredients, dish.steps]
      .map(x => String(x || '').toLowerCase()).join(' ');
    return hay.indexOf(q) !== -1;
  });
}
function settlePreviousChallengePlacements(entries, weekId){
  const currentWeek = weekId || currentWeekId();
  if(challengeSettlementWeek === currentWeek) return challengeSettlementPromise || Promise.resolve(challengePastEntries || []);
  challengeSettlementWeek = currentWeek;
  const pastWeek = previousWeekId(currentWeek);
  challengeSettlementPromise = (entries ? Promise.resolve(entries) : waitFirestore().then(() => window.listChallengeEntries(pastWeek)))
    .then(async past => {
      const s = users[currentUser];
      for(let i=0;i<Math.min(10, (past || []).length);i++){
        xpWatchQuietUntil = Date.now() + 5000;
        const result = await window.awardChallengePlacement({ entryId: past[i].id, xp: CHALLENGE_PLACEMENT_XP[i], weekId: currentWeek });
        if(result && result.awarded && s && result.uid === s.uid){
          ensureProgressState(s);
          s.xp = result.xp - CHALLENGE_PLACEMENT_XP[i];
          s.weeklyXp = result.weeklyXp - CHALLENGE_PLACEMENT_XP[i];
          s.weekId = currentWeek;
          awardXP(s, CHALLENGE_PLACEMENT_XP[i]);
          awardCoins(s, CHALLENGE_PLACEMENT_COINS[i]);
          awardEligibleBadges(s);
          queueRewardNotifications([rewardNotification('challenge', 'Top ' + (i + 1) + ' finish!', 'You earned +' + CHALLENGE_PLACEMENT_XP[i] + ' XP and +' + CHALLENGE_PLACEMENT_COINS[i] + ' coins.', '🏆')]);
          syncUserProfile(currentUser, s);
          render(false);
        }
      }
      return past || [];
    })
    .catch(err => { challengeSettlementWeek = ''; challengeSettlementPromise = null; throw err; });
  return challengeSettlementPromise;
}
function loadChallengeData(){
  if(challengeLoading) return;
  challengeLoading = true;
  challengeNotice = '';
  render(false);
  const s = users[currentUser];
  const weekId = currentWeekId();
  const challengeId = weekId;
  const prevId = previousWeekId(weekId);
  Promise.all([
    waitFirestore().then(() => window.listChallengeEntries(challengeId)),
    waitFirestore().then(() => window.getMyChallengeOptions(s.uid)),
    waitFirestore().then(() => window.getMyChallengeVote(challengeId)),
    waitFirestore().then(() => window.listChallengeEntries(prevId))
  ]).then(async ([entries, options, vote, past]) => {
    challengeEntries = entries || [];
    challengeOptions = options || [];
    challengeVote = vote || null;
    const ownEntry = challengeEntries.find(entry => entry.uid === s.uid);
    if(ownEntry && (Number(ownEntry.votes) || 0) > (Number(s.challengeEntryVotes) || 0)){
      ensureProgressState(s);
      s.challengeEntryVotes = Number(ownEntry.votes) || 0;
      awardEligibleBadges(s);
      syncUserProfile(currentUser, s);
    }
    challengePastEntries = await settlePreviousChallengePlacements(past || [], weekId);
    challengeLoading = false;
    if(appView === 'challenges') render(false);
  }).catch(err => {
    console.error('Could not load weekly challenge:', err);
    challengeLoading = false;
    challengeNotice = 'Could not load this week’s challenge. Please try again.';
    if(appView === 'challenges') render(false);
  });
}
function renderChallenges(s){
  const weekId = currentWeekId();
  const ranked = challengeEntries || [];
  const past = challengePastEntries || [];
  const currentEntry = ranked.find(e => e.uid === s.uid);
  const voted = !!challengeVote;
  const selectedRecipe = challengeOptions.find(o => String(o.id) === String(challengeRecipeChoice));
  return `
    <section class="challenge-page">
      <div class="challenge-heading">
        <div><div class="eyebrow">This week · ${esc(weekId)}</div><h1>Weekly challenge</h1><p>Enter a dish you’ve shared on Chyve, then let the community vote on the photo.</p></div>
        <div class="challenge-countdown">${esc(weekResetLabel())}</div>
      </div>
      <div class="challenge-feature">
        <div class="challenge-feature-copy"><span class="challenge-kicker">THE CHALLENGE</span><h2>${esc(challengeTitle(weekId))}</h2><p>Enter an approved recipe with its saved photo. We’ll use your completion photo when available, or the recipe photo.</p></div>
      <div class="challenge-prize"><b>Top 10</b><span>earn XP + coins</span><small>1st · 500 XP + 100 coins &nbsp; 2nd · 400 XP + 80 coins &nbsp; 3rd · 300 XP + 60 coins</small></div>
      </div>
      ${challengeNotice ? `<div class="challenge-notice">${esc(challengeNotice)}</div>` : ''}
      ${challengeLoading ? `<div class="skel"></div><div class="skel"></div>` : `
        ${currentEntry ? `<div class="challenge-entry-confirm"><span class="challenge-confirm-icon">✓</span><div><strong>You’re in the challenge!</strong><span>${esc(currentEntry.recipeName)} is up for community votes.</span></div></div>` : `
          <div class="challenge-submit">
            <div class="challenge-submit-copy"><span class="challenge-submit-icon" aria-hidden="true">✦</span><div><div class="action-eyebrow">Your turn</div><h3>Enter this week</h3><p>Pick an approved recipe. Your completion photo is used when saved; otherwise we’ll use its recipe photo.</p></div></div>
            ${challengeOptions.length ? `<div class="challenge-submit-controls"><select id="challenge-recipe-choice" onchange="chooseChallengeRecipe(this.value)"><option value="">Choose a recipe</option>${challengeOptions.map(o=>`<option value="${esc(o.id)}" ${challengeRecipeChoice===o.id?'selected':''}>${esc(o.name)}</option>`).join('')}</select><button type="button" class="btn btn-primary challenge-submit-btn" onclick="submitWeeklyChallenge()" ${challengeBusy?'disabled':''}>${challengeBusy?'Entering…':'Submit entry · 15 coins'}</button>${selectedRecipe ? `<div class="challenge-selected-recipe"><img src="${esc(safePhotoSrc(selectedRecipe.photoUrl))}" alt=""><span>${selectedRecipe.photoSource === 'completion' ? 'Completion photo' : 'Recipe photo'} ready · ${esc(selectedRecipe.name)}</span></div>` : ''}</div>` : `<div class="challenge-no-options">Publish an approved recipe with a saved photo to enter this week.</div>`}
          </div>
        `}
        <div class="challenge-vote-heading"><div><div class="action-eyebrow">Community picks</div><h2>Vote for your favorite</h2><p>${voted ? 'Your vote is locked in. Thanks for supporting a fellow cook.' : s.challengeVoteBonusClaimed ? 'Choose one dish to support. Every vote earns 8 coins.' : 'Choose the dish you’d most love to try. Your first vote earns 50 XP, and every vote earns 8 coins.'}</p></div>${voted ? '<span class="vote-cast-mark">✓ Vote cast</span>' : s.challengeVoteBonusClaimed ? '<span class="vote-cast-mark">+8 coins</span>' : '<span class="vote-bonus-pill">+50 XP · +8 coins</span>'}</div>
        <div class="challenge-entry-grid">
          ${ranked.length ? ranked.map((entry,i)=>`<article class="challenge-entry-card${voted && challengeVote.entryId===entry.id?' challenge-voted-card':''}"><div class="challenge-entry-photo"><img src="${esc(safePhotoSrc(entry.photoUrl || entry.photo))}" alt="${esc(entry.recipeName)}" loading="lazy"><span class="challenge-rank">#${i+1}</span>${voted && challengeVote.entryId===entry.id?'<span class="challenge-favorite-mark">Your pick ♥</span>':''}</div><div class="challenge-entry-info"><div class="challenge-entry-title">${esc(entry.recipeName)}</div><div class="challenge-entry-by">by ${esc(entry.username || 'Cook')}</div><div class="challenge-entry-actions"><span class="challenge-vote-count"><b>${Number(entry.votes)||0}</b> vote${Number(entry.votes)===1?'':'s'}</span>${!voted && entry.uid!==s.uid ? `<button type="button" class="btn btn-gold challenge-vote-btn" onclick="voteWeeklyChallenge('${jsStr(entry.id)}')" ${challengeBusy?'disabled':''}>${challengeBusy?'Counting your vote…':'♥  Vote for this dish'}</button>` : entry.uid===s.uid ? '<span class="challenge-own-entry">Your entry</span>' : voted && challengeVote.entryId===entry.id ? '<span class="challenge-voted-entry">Your vote ✓</span>' : ''}</div></div></article>`).join('') : `<div class="empty-illus challenge-empty">No entries yet — be the first to cook up a submission.</div>`}
        </div>
        ${past.length ? `<section class="challenge-past"><h3>Last week’s winners</h3><div class="challenge-winners">${past.slice(0,10).map((entry,i)=>`<div class="challenge-winner-row"><b>#${i+1} ${esc(entry.username||'Cook')}</b><span>${esc(entry.recipeName)}</span><strong>+${CHALLENGE_PLACEMENT_XP[i]} XP · ${CHALLENGE_PLACEMENT_COINS[i]} 🪙</strong></div>`).join('')}</div></section>` : ''}
      `}
    </section>
  `;
}
function chooseChallengeRecipe(recipeId){
  challengeRecipeChoice = String(recipeId || '');
  render(false);
}
async function submitWeeklyChallenge(){
  if(challengeBusy || !challengeRecipeChoice) { if(!challengeRecipeChoice) showNotice('Choose one of your recipes first.'); return; }
  challengeBusy = true; render(false);
  try{
    const entry = await window.submitChallengeEntry({ challengeId: currentWeekId(), weekId: currentWeekId(), recipeId: challengeRecipeChoice, username: currentUser });
    challengeEntries = [entry].concat(challengeEntries || []);
    const s = users[currentUser];
    ensureProgressState(s);
    s.challengeEntriesCount += 1;
    const coins = awardCoins(s, 15);
    awardEligibleBadges(s);
    syncUserProfile(currentUser, s);
    challengeNotice = '';
    showNotice('Your challenge entry is live · +' + coins + ' coins.');
  }catch(err){ challengeNotice = err.message || 'Could not submit your entry.'; }
  challengeBusy = false; render(false);
}
async function voteWeeklyChallenge(entryId){
  if(challengeBusy || challengeVote) return;
  challengeBusy = true; render(false);
  try{
    xpWatchQuietUntil = Date.now() + 5000;
    const result = await window.voteChallengeEntry({ challengeId: currentWeekId(), entryId, weekId: currentWeekId() });
    challengeVote = { entryId };
    challengeEntries = await window.listChallengeEntries(currentWeekId());
    const s = users[currentUser];
    ensureProgressState(s);
    s.challengeVotesCount += 1;
    const coins = awardCoins(s, 8);
    if(result.bonus){
      s.xp = result.xp - 50; s.weeklyXp = result.weeklyXp - 50; s.weekId = currentWeekId();
      awardXP(s, 50); s.challengeVoteBonusClaimed = true;
    }
    awardEligibleBadges(s);
    syncUserProfile(currentUser, s);
    challengeNotice = result.bonus ? 'Vote counted — +50 XP and +' + coins + ' coins!' : 'Your vote has been counted · +' + coins + ' coins.';
    spawnConfettiGlobal();
  }catch(err){ challengeNotice = err.message || 'Could not submit your vote.'; }
  challengeBusy = false; render(false);
}

function renderBrowse(s){
  const head = scheduleBrowseMode ? pageCornerHead(
    'Choose a recipe',
    'Select a dish to add it to your chosen days. You can select the days on your schedule or in the next step.',
    'Back to schedule',
    'leaveScheduleBrowse()'
  ) : pageCornerHead(
    'Browse recipes',
    'Cook any approved community recipe for 20 XP. Tap a dish to open it the same way as the path.',
    'Upload recipe',
    "switchAppView('upload')"
  );
  const search = `
    <div class="browse-search">
      <input id="browse-search" type="search" placeholder="Search recipes, cooks, or ingredients" value="${esc(browseQuery)}" oninput="setBrowseQuery(this.value)" aria-label="Search recipes">
    </div>
  `;
  if(communityLoading && !communityDishes.length){
    return head + search + `<div class="skel"></div><div class="skel"></div>`;
  }
  if(!visibleCommunityDishes().length){
    return head + search + `<div class="empty-illus">No approved recipes yet. Upload a dish and wait for it to be approved.</div>`;
  }
  const shown = filteredCommunityDishes();
  if(!shown.length){
    return head + search + `<div class="empty-illus">No recipes match “${esc(browseQuery)}”.</div>`;
  }
  return head + search + `
    <div class="browse-grid">
      ${shown.map(dish => {
        const done = dishCompleted(s, dish.id);
        return dishNodeHTML(dish, {
          size:160, done, locked:false, current:!done, clickable:true,
          statusText: done ? 'Cooked' : '20 XP',
          statusClass: done ? 'done' : 'ready'
        });
      }).join('')}
    </div>
  `;
}
function loadApprovedRecipes(){
  communityLoading = true;
  render(false);
  waitRecipes().then(() => Promise.all([window.listApprovedRecipes(), refreshSocialIndex()])).then(([rows]) => {
    communityDishes = (rows || []).map(communityDishFromCloud);
    communityLoading = false;
    if(appView === 'browse' || appView === 'home') render(false);
  }).catch(() => {
    communityLoading = false;
    showNotice('Could not load community recipes.');
    if(appView === 'browse' || appView === 'home') render(false);
  });
}
async function takeDownRecipe(dishId){
  if(!currentUserIsAdmin()) return;
  const dish = findDish(dishId);
  if(!dish || !dish.community) return;
  if(!confirm('Take down "' + dish.name + '"? It will leave Browse for everyone.')) return;
  try{
    await waitRecipes();
    await window.editRecipeData(String(dish.id), { approved: false, status: 'taken_down' });
    communityDishes = communityDishes.filter(d => String(d.id) !== String(dish.id));
    if(String(activeDishId) === String(dish.id)){
      activeDishId = null;
      dishStage = 'overview';
    }
    showNotice('Recipe taken down.');
    render();
  }catch(e){
    console.error('Could not take down recipe:', e);
    showNotice('Could not take down that recipe.');
  }
}

function renderUpload(s){
  const res = recipeUploadResult || {};
  if(recipeUploadStage === 'checking'){
    const adminPublish = currentUserIsAdmin();
    return `
      <div class="completed-page">
        <div class="check-spinner"></div>
        <h2>${adminPublish ? 'Publishing your recipe...' : 'Checking your recipe...'}</h2>
        <p class="completed-sub">${adminPublish
          ? `<b>${esc(res.name || 'Your recipe')}</b> is going live now.`
          : `We're making sure <b>${esc(res.name || 'your recipe')}</b> is ready to share. This only takes a moment.`}</p>
      </div>
    `;
  }
  if(recipeUploadStage === 'live'){
    return `
      <div class="completed-page review-page">
        <div class="review-seal">Live</div>
        <h2>Your recipe is live!</h2>
        <p class="completed-sub"><b>${esc(res.name || 'Your recipe')}</b> passed our check and is now in Browse for everyone to cook.</p>
        ${res.macros ? `<div style="text-align:left;margin-top:24px;">${macroCardHTML(res.macros)}</div>` : ''}
        <div class="completed-actions">
          <button type="button" class="btn btn-primary" onclick="switchAppView('browse')">See it in Browse</button>
          <button type="button" class="btn btn-ghost" onclick="startAnotherRecipeUpload()">Upload another recipe</button>
        </div>
      </div>
    `;
  }
  if(recipeUploadStage === 'rejected'){
    return `
      <div class="completed-page">
        <div class="denied-icon">&#10005;</div>
        <h2>Recipe not approved</h2>
        <p class="completed-sub">We couldn't publish <b>${esc(res.name || 'this recipe')}</b>. Please upload an appropriate recipe.</p>
        ${res.reason ? `<p class="completed-sub" style="font-size:0.92rem;margin-top:10px;">${esc(res.reason)}</p>` : ''}
        <div class="completed-actions">
          <button type="button" class="btn btn-gold" onclick="startAnotherRecipeUpload()">Upload a different recipe</button>
          <button type="button" class="btn btn-ghost" onclick="switchAppView('browse')">Back to browse</button>
        </div>
      </div>
    `;
  }
  if(recipeUploadStage === 'error'){
    return `
      <div class="completed-page">
        <div class="denied-icon">!</div>
        <h2>We couldn't check your recipe</h2>
        <p class="completed-sub">Something went wrong on our end, so nothing was published. Your recipe is still saved here, so you can try again.</p>
        <div class="completed-actions">
          <button type="button" class="btn btn-gold" onclick="backToRecipeForm()">Try again</button>
        </div>
      </div>
    `;
  }
  return `
    <button type="button" class="back-btn" onclick="switchAppView('browse')">← Browse</button>
    <div class="social-hero">
      <div class="hero-glow"></div>
      <h2>Upload a recipe</h2>
      <p>Share a dish with a photo, a name, how long it takes, ingredients, instructions, and nutrition. We check every recipe automatically, and if it passes it goes live in Browse right away.</p>
    </div>
    <form class="upload-form" onsubmit="return submitRecipeUpload(event)">
      <div class="recipe-photo-card">
        <input id="recipe-photo-input" type="file" accept="image/*" class="hidden" onchange="handleRecipePhotoPick(event)">
        ${recipeDraftPhoto ? `
          <div class="recipe-photo-preview-wrap">
            <img src="${recipeDraftPhoto}" alt="Recipe preview">
          </div>
          <div class="recipe-photo-actions">
            <button type="button" class="btn btn-ghost btn-small" onclick="document.getElementById('recipe-photo-input').click()">Change photo</button>
            <button type="button" class="btn btn-ghost btn-small" onclick="clearRecipePhoto()">Remove</button>
          </div>
        ` : `
          <button type="button" class="recipe-photo-drop" onclick="document.getElementById('recipe-photo-input').click()">
            <span class="recipe-photo-icon">${genericImageIconSVG(28)}</span>
            <strong>Add a photo</strong>
            <span>Required. JPG or PNG, landscape looks best. We’ll resize it for you.</span>
          </button>
        `}
      </div>
      <div class="field">
        <label for="recipe-name">Name</label>
        <input id="recipe-name" type="text" maxlength="80" placeholder="Garlic roasted chicken" required value="${esc(recipeDraftName)}" oninput="recipeDraftName=this.value">
      </div>
      <div class="field-row">
        <div class="field">
          <label for="recipe-time">Total time</label>
          <input id="recipe-time" type="text" maxlength="30" placeholder="e.g. 45 min" required value="${esc(recipeDraftTime)}" oninput="recipeDraftTime=this.value">
        </div>
        <div class="field">
          <label for="recipe-servings">Servings it makes</label>
          <input id="recipe-servings" type="number" min="1" max="50" step="1" inputmode="numeric" required value="${esc(recipeDraftServings)}" oninput="recipeDraftServings=this.value">
        </div>
      </div>
      <div class="field">
        <label for="recipe-ingredients">Ingredients</label>
        <textarea id="recipe-ingredients" class="bio-edit upload-area" placeholder="One ingredient per line" required oninput="recipeDraftIngredients=this.value">${esc(recipeDraftIngredients)}</textarea>
      </div>
      <div class="field">
        <label for="recipe-instructions">Instructions</label>
        <textarea id="recipe-instructions" class="bio-edit upload-area" placeholder="Write the steps" required oninput="recipeDraftInstructions=this.value">${esc(recipeDraftInstructions)}</textarea>
      </div>
      ${renderRecipeMacroForm()}
      <button type="submit" class="btn btn-gold btn-block upload-submit-btn" ${socialBusy?'disabled':''}><span>${socialBusy?'Sending your recipe…':'Publish recipe'}</span>${socialBusy ? '<span class="upload-submit-mark">…</span>' : '<span class="upload-submit-mark">↑</span>'}</button>
    </form>
  `;
}
function startAnotherRecipeUpload(){
  resetRecipeDraftExtras();
  recipeOutForReview = false;
  recipeUploadRunId++;
  recipeUploadStage = 'form';
  recipeUploadResult = null;
  recipeDraftPhoto = '';
  recipeDraftName = '';
  recipeDraftIngredients = '';
  recipeDraftInstructions = '';
  render();
}
function cleanCopiedRecipeText(value){
  const entities = {nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',ndash:'–',mdash:'—',frac12:'½',frac14:'¼',frac34:'¾',deg:'°',check:'☐',square:'□'};
  return String(value || '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/&#(x[\da-f]+|\d+);?/gi, (match, code) => {
      const n = code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : parseInt(code, 10);
      try { return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' '; } catch(e) { return ' '; }
    })
    .replace(/&([a-z]+);/gi, (match, name) => Object.prototype.hasOwnProperty.call(entities, name.toLowerCase()) ? entities[name.toLowerCase()] : match)
    .replace(/<input\b[^>]*type\s*=\s*["']?checkbox["']?[^>]*>/gi, ' ')
    .replace(/<br\s*\/?\s*>|<\/(?:li|p|div|h[1-6]|section|tr)>/gi, '\n')
    .replace(/<li\b[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
    .split('\n')
    .map(line => line
      .replace(/\\([\\`*_{}\[\]()#+.!|>~-])/g, '$1')
      .replace(/\*\*(.*?)\*\*|__(.*?)__/g, '$1$2')
      .replace(/\*(.*?)\*|_(.*?)_/g, '$1$2')
      .replace(/~~(.*?)~~/g, '$1')
      .replace(/[☐☑☒□▢◻◽✅✔✓]/g, '')
      .replace(/^\s*(?:(?:[-*+•]|\d+[.)])\s*)?(?:\[[ xX]\]|\([ xX]\)|\{[ xX]\}|\s)*(?:(?:[-*+•]|\d+[.)])\s*)?/g, '')
      .trim())
    .filter(line => line && !/^(?:jump to recipe|print(?: this)? recipe|save recipe|recipe card|ingredients:?|instructions:?|directions:?|share)$/i.test(line))
    .join('\n');
}
function captureRecipeDraftFields(){
  const nameEl = document.getElementById('recipe-name');
  const ingEl = document.getElementById('recipe-ingredients');
  const instEl = document.getElementById('recipe-instructions');
  if(nameEl) recipeDraftName = nameEl.value;
  if(ingEl) recipeDraftIngredients = cleanCopiedRecipeText(ingEl.value);
  if(instEl) recipeDraftInstructions = cleanCopiedRecipeText(instEl.value);
  const timeEl = document.getElementById('recipe-time');
  const servEl = document.getElementById('recipe-servings');
  if(timeEl) recipeDraftTime = timeEl.value;
  if(servEl) recipeDraftServings = servEl.value;
  MACRO_FIELDS.forEach(f => {
    const el = document.getElementById('recipe-macro-' + f[0]);
    if(el) recipeDraftMacros[f[0]] = el.value;
  });
}
function resetRecipeDraftExtras(){
  recipeDraftTime = '';
  recipeDraftServings = '4';
  recipeDraftMacros = { calories:'', protein:'', carbs:'', fat:'', saturatedFat:'', fiber:'', sugar:'', sodium:'', cholesterol:'' };
  recipeMacroState = '';
}
/* [key, label, unit, required] — nutrition is entered per serving. */
const MACRO_FIELDS = [
  ['calories', 'Calories', 'kcal', true],
  ['protein', 'Protein', 'g', true],
  ['carbs', 'Carbs', 'g', true],
  ['fat', 'Fat', 'g', true],
  ['saturatedFat', 'Saturated fat', 'g', false],
  ['fiber', 'Fiber', 'g', false],
  ['sugar', 'Sugar', 'g', false],
  ['sodium', 'Sodium', 'mg', false],
  ['cholesterol', 'Cholesterol', 'mg', false]
];
function renderRecipeMacroForm(){
  const busy = recipeMacroState === 'loading';
  return `
      <div class="macro-form">
        <div class="macro-form-head">
          <div>
            <h3>Nutrition</h3>
            <p>Per serving. Type in your own numbers, or let us estimate them from your ingredients and servings.</p>
          </div>
          <button type="button" class="btn btn-ghost btn-small" ${busy ? 'disabled' : ''} onclick="estimateRecipeMacros()">${busy ? 'Estimating…' : 'Estimate macros'}</button>
        </div>
        <div class="macro-form-grid">
          ${MACRO_FIELDS.map(f => `
          <div class="field">
            <label for="recipe-macro-${f[0]}">${f[1]} (${f[2]})${f[3] ? '' : ' <span class="opt">optional</span>'}</label>
            <input id="recipe-macro-${f[0]}" type="number" min="0" step="any" inputmode="decimal" ${f[3] ? 'required' : ''} value="${esc(recipeDraftMacros[f[0]])}" oninput="recipeDraftMacros.${f[0]}=this.value">
          </div>`).join('')}
        </div>
      </div>`;
}
/* The "Estimate macros" button: runs the macro estimator on the ingredients and fills the fields. */
async function estimateRecipeMacros(){
  if(recipeMacroState === 'loading') return;
  captureRecipeDraftFields();
  const ing = (recipeDraftIngredients || '').trim();
  if(!ing){ showNotice('Add your ingredients first, then estimate the macros.'); return; }
  const wanted = Math.round(Number(recipeDraftServings));
  const text = wanted >= 1 ? 'Yield:\n' + wanted + ' ' + (wanted === 1 ? 'serving' : 'servings') + '\n' + ing : ing;
  recipeMacroState = 'loading';
  render(false);
  try{
    await waitForFn('apiEstimateMacros');
    const m = await window.apiEstimateMacros(text);
    const next = {};
    MACRO_FIELDS.forEach(f => { next[f[0]] = String(m[f[0]] || 0); });
    recipeDraftMacros = next;
    if(!(wanted >= 1)) recipeDraftServings = String(m.servings || 1);
  }catch(err){
    console.error('Macro estimate failed:', err);
    showNotice("Couldn't estimate the macros right now. You can type them in yourself.");
  }
  recipeMacroState = '';
  render(false);
}
function clearRecipePhoto(){
  captureRecipeDraftFields();
  recipeDraftPhoto = '';
  render(false);
}
function handleRecipePhotoPick(e){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  captureRecipeDraftFields();
  if(!file.type || file.type.indexOf('image/') !== 0){
    showNotice('Choose a photo file.');
    return;
  }
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = function(){
    const canvas = document.createElement('canvas');
    const max = 720;
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    recipeDraftPhoto = canvas.toDataURL('image/jpeg', 0.5);
    render(false);
    URL.revokeObjectURL(url);
  };
  img.onerror = function(){ showNotice('Could not read that image.'); URL.revokeObjectURL(url); };
  img.src = url;
}
function backToRecipeForm(){
  recipeUploadRunId++;
  recipeUploadStage = 'form';
  recipeUploadResult = null;
  render();
}
async function submitRecipeUpload(e){
  e.preventDefault();
  if(recipeUploadStage === 'checking') return false;
  captureRecipeDraftFields();
  const name = recipeDraftName;
  const ingredients = recipeDraftIngredients;
  const instructions = recipeDraftInstructions;
  if(!name || !name.trim()){ showNotice('Add a recipe name.'); return false; }
  if(!ingredients || !ingredients.trim()){ showNotice('Add ingredients.'); return false; }
  if(!instructions || !instructions.trim()){ showNotice('Add instructions.'); return false; }
  if(!recipeDraftPhoto || !recipeDraftPhoto.trim()){ showNotice('Add a photo before submitting this recipe.'); return false; }

  const time = (recipeDraftTime || '').trim();
  if(!time){ showNotice('Add how long the recipe takes.'); return false; }
  const servings = Math.round(Number(recipeDraftServings));
  if(!(servings >= 1)){ showNotice('Add how many servings the recipe makes.'); return false; }
  const requiredMissing = ['calories', 'protein', 'carbs', 'fat'].filter(k => {
    const v = recipeDraftMacros[k];
    return String(v == null ? '' : v).trim() === '' || !(Number(v) >= 0);
  });
  const macros = normalizeMacros({ ...recipeDraftMacros, servings });
  if(requiredMissing.length || !macros){ showNotice('Add the nutrition (calories, protein, carbs and fat), or tap Estimate macros.'); return false; }

  const draft = {
    name: name.trim(),
    ingredients: ingredients.trim(),
    instructions: instructions.trim(),
    photo: recipeDraftPhoto
  };
  const runId = ++recipeUploadRunId;
  recipeUploadResult = { name: draft.name };
  const asAdmin = currentUserIsAdmin();
  recipeUploadStage = 'checking';
  render();

  let moderation = { checkedAt: Date.now(), by: asAdmin ? 'admin' : 'ai' };
  if(!asAdmin){
    // Regular cooks wait on the automatic check. Admins go live immediately.
    let verdict;
    try{
      if(typeof window.apiModerateRecipe !== 'function') throw new Error('apiModerateRecipe is not loaded');
      verdict = await window.apiModerateRecipe(draft, draft.photo);
    }catch(err){
      console.error('Recipe check failed:', err);
      if(runId !== recipeUploadRunId) return false;
      recipeUploadResult = { name: draft.name };
      recipeUploadStage = 'error';
      render();
      return false;
    }
    if(runId !== recipeUploadRunId) return false;

    if(!verdict.appropriate){
      recipeUploadResult = { name: draft.name, reason: verdict.reason, category: verdict.category };
      recipeUploadStage = 'rejected';
      resetRecipeDraftExtras();
      recipeDraftPhoto = '';
      recipeDraftName = '';
      recipeDraftIngredients = '';
      recipeDraftInstructions = '';
      if(appView !== 'upload') showNotice('Your recipe was not approved. Open Upload to see why.');
      render();
      return false;
    }
    moderation = { checkedAt: Date.now(), by: 'ai' };
  }

  const payload = {
    name: draft.name,
    ingredients: draft.ingredients,
    instructions: draft.instructions,
    photo: draft.photo,
    author: currentUser,
    authorUid: users[currentUser] && users[currentUser].uid || '',
    status: 'live',
    approved: true,
    moderation,
    time,
    servings,
    macros,
    views: 0,
    completions: 0,
    xp: 20,
    createdAt: Date.now()
  };
  try{
    await waitRecipes();
    if(payload.photo){
      const uploadedImage = await window.uploadImageToCloudinary(payload.photo, 'recipes');
      payload.photo = uploadedImage.url;
      payload.photoCloudinaryId = uploadedImage.publicId;
      payload.photoProvider = 'cloudinary';
    }
    const result = await window.createRecipe(payload);
    const s = users[currentUser];
    ensureProgressState(s);
    s.recipesPosted = (Number(s.recipesPosted) || 0) + 1;
    awardEligibleBadges(s);
    syncUserProfile(currentUser, s);
    const live = communityDishFromCloud({ ...result.data, id: result.id });
    communityDishes = [live].concat(communityDishes.filter(d => String(d.id) !== String(live.id)));
    if(runId !== recipeUploadRunId){
      showNotice('Your recipe "' + draft.name + '" is live!');
      return false;
    }
    recipeUploadResult = { name: draft.name, macros: macros || null };
    recipeUploadStage = 'live';
    resetRecipeDraftExtras();
    recipeDraftPhoto = '';
    recipeDraftName = '';
    recipeDraftIngredients = '';
    recipeDraftInstructions = '';
    if(appView !== 'upload') showNotice('Your recipe "' + draft.name + '" is live!');
    render();
  }catch(err){
    console.error('Could not publish recipe:', err);
    if(runId !== recipeUploadRunId) return false;
    showNotice(asAdmin ? 'Your recipe could not be published. Please try again.' : 'Your recipe passed the check but could not be published. Please try again.');
    recipeUploadStage = 'form';
    recipeUploadResult = null;
    render(false);
  }
  return false;
}

async function openProfile(username){
  if(!username) return;
  if(isBannedName(username)){ showNotice("That cook isn't available."); return; }
  profileOrigin = (appView === 'profile') ? (profileOrigin || 'leaderboard') : appView;
  viewingUser = isYou(username) ? null : username;
  appView = 'profile';
  avatarOpen = false;
  activeDishId = null;
  render();
  const target = viewingUser || currentUser;
  const card = socialIndex[target] || socialCardFor(target);
  if(card && card.uid){
    try{
      await waitFirestore();
      const r = await window.getUserData(card.uid);
      if(r && r.data){
        applyCloudUser(r.data.username || target, r.data, card);
        if(viewingUser === target && isBannedName(target)){
          backFromProfile();
          showNotice("That cook isn't available.");
          return;
        }
        if(appView==='profile' && (viewingUser===target || (!viewingUser && isYou(target)))) render(false);
      }
    }catch(e){}
  }
}
function backFromProfile(){
  viewingUser = null;
  appView = profileOrigin || 'path';
  if(appView === 'profile' || appView === 'upload') appView = 'browse';
  if(appView === 'leaderboard' || appView === 'groups') loadLeaderboard();
  else if(appView === 'browse') loadApprovedRecipes();
  else render();
}

function renderGroups(s){
  if(activeGroupId && socialGroups[activeGroupId]) return renderGroupDetail(s, socialGroups[activeGroupId]);
  const list = Object.values(socialGroups);
  return `
    <button type="button" class="back-btn" onclick="switchAppView('leaderboard')">← Leaderboard</button>
    <div class="social-hero">
      <h2>Competition circles</h2>
      <p>Private kitchens racing for the most XP this week. Create a circle to get a join code, or enter a code to compete.</p>
    </div>
    <div class="join-row">
      <input id="join-code" maxlength="6" placeholder="JOIN CODE" value="${esc(joinCodeInput)}" oninput="setJoinCode(this.value)">
      <button class="btn btn-gold" onclick="joinGroupByCode()">Join circle</button>
      <button class="btn btn-ghost" onclick="toggleGroupForm()">${groupFormOpen?'Cancel':'New circle'}</button>
    </div>
    ${groupFormOpen ? `
    <div class="group-form">
      <h3>Plant a new circle</h3>
      <p class="group-goal">Goal: ${esc(CIRCLE_GOAL)}</p>
      <div class="field"><label for="g-name">Name</label><input id="g-name" maxlength="40" placeholder="Tuesday night cooks"></div>
      <div class="form-actions">
        <button class="btn btn-primary" onclick="createCompetitionGroup()">${socialBusy?'Creating…':'Create circle'}</button>
      </div>
    </div>` : ''}
    ${leaderboardLoading && !list.length ? `<div class="skel"></div>` : ''}
    ${!list.length ? `<div class="empty-illus">No circles yet — start one and share the join code with friends.</div>` : `
    <div class="groups-grid">
      ${list.map((g,i) => {
        const mine = (g.members||[]).indexOf(currentUser) !== -1;
        return `
        <div class="group-card" style="animation-delay:${Math.min(i,12)*0.05}s" onclick="openGroup('${jsStr(g.id)}')">
          <h3>${esc(g.name)}</h3>
          <p>${esc(CIRCLE_GOAL)}</p>
          <div class="group-foot">
            <span class="mini-stat">${visibleMembers(g).length} cook${visibleMembers(g).length===1?'':'s'}</span>
            ${mine ? `<span class="member-you">You're in</span>` : ''}
            <span class="code-pill">${esc(g.code)}</span>
          </div>
        </div>`;
      }).join('')}
    </div>`}
  `;
}
function openGroup(id){
  activeGroupId = id;
  appView = 'groups';
  render();
}
function closeGroupDetail(){
  activeGroupId = null;
  render();
}
function toggleGroupForm(){
  groupFormOpen = !groupFormOpen;
  render(false);
}
function backToPeople(){
  backFromProfile();
}
function renderGroupDetail(s, g){
  const members = (g.members || []);
  const rows = visibleMembers(g).map(n => {
    const c = socialCardFor(n);
    return { ...c, score: c.weeklyXp || 0 };
  }).sort((a,b)=> {
    const diff = (b.score||0)-(a.score||0);
    if(diff !== 0) return diff;
    return tieHash(a.username) - tieHash(b.username);
  });
  const mine = members.indexOf(currentUser) !== -1;
  const maxScore = Math.max(1, ...rows.map(r => r.score||0));
  return `
    <button class="back-btn" onclick="closeGroupDetail()">← All circles</button>
    <div class="social-hero">
      <h2>${esc(g.name)}</h2>
      <p>${esc(g.desc || 'Weekly XP inside this circle.')}</p>
      <div class="week-chip"><span class="pulse-dot"></span>Code ${esc(g.code)} · ${esc(weekResetLabel())}</div>
    </div>
    <div class="form-actions" style="justify-content:center;margin-bottom:24px;">
      <button class="btn btn-ghost btn-small" onclick="copyGroupCode('${jsStr(g.code)}')">Copy invite code</button>
      ${mine
        ? `<button class="btn btn-ghost btn-small" onclick="leaveCompetitionGroup('${jsStr(g.id)}')">Leave circle</button>`
        : `<button class="btn btn-gold btn-small" onclick="joinCompetitionGroup('${jsStr(g.id)}')">Join this circle</button>`}
    </div>
    <div class="leaderboard-list">
      ${rows.map((row,i) => `
        <div class="leaderboard-row ${isYou(row.username)?'me':''} rank-${i+1}" style="animation-delay:${i*0.05}s" onclick="openProfile('${jsStr(row.username)}')">
          <div class="lb-rank">${i+1}</div>
          ${avatarHTML(row.displayName, row.photo, 'lb-avatar')}
          <div class="lb-name">${esc(row.displayName || row.username)}${isYou(row.username)?youChip():''}<div class="rank-bar"><span style="width:${Math.round(((row.score||0)/maxScore)*100)}%;"></span></div></div>
          <div class="lb-xp">${row.score||0} XP</div>
        </div>
      `).join('') || `<div class="empty-illus">No members yet.</div>`}
    </div>
  `;
}
function randomJoinCode(){
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c = '';
  for(let i=0;i<6;i++) c += chars[Math.floor(Math.random()*chars.length)];
  return c;
}
async function createCompetitionGroup(){
  const name = (document.getElementById('g-name')||{}).value;
  const desc = (document.getElementById('g-desc')||{}).value;
  if(!name || name.trim().length < 2){ showNotice('Give your circle a name.'); return; }
  if(socialBusy) return;
  socialBusy = true;
  try{
    await waitFirestore();
    const id = 'c' + Date.now().toString(36);
    const group = {
      id, name: name.trim(), desc: (desc||'').trim(),
      code: randomJoinCode(), createdBy: currentUser,
      members: [currentUser], createdAt: Date.now()
    };
    await window.editUserData(GROUPS_ID, { ['g_'+id]: group });
    socialGroups[id] = group;
    const s = users[currentUser];
    s.groups = s.groups || [];
    if(s.groups.indexOf(id)===-1) s.groups.push(id);
    if(s.uid) await window.editUserData(s.uid, { groups: s.groups });
    persistLocal();
    groupFormOpen = false;
    activeGroupId = id;
    showNotice('Circle planted. Share the code.');
    render();
  }catch(e){
    showNotice('Could not create that circle.');
  }
  socialBusy = false;
}
async function joinGroupByCode(){
  const code = (joinCodeInput || ((document.getElementById('join-code')||{}).value) || '').toUpperCase().replace(/\s/g,'');
  if(code.length < 4){ showNotice('Enter a circle code.'); return; }
  await refreshSocialIndex();
  const g = Object.values(socialGroups).find(x => (x.code||'').toUpperCase() === code);
  if(!g){ showNotice('No circle uses that code.'); return; }
  await joinCompetitionGroup(g.id);
}
async function joinCompetitionGroup(id){
  const g = socialGroups[id];
  if(!g) return;
  const members = g.members || [];
  if(members.indexOf(currentUser)!==-1){ activeGroupId = id; render(); return; }
  try{
    await waitFirestore();
    const latestWrap = await window.getUserData(GROUPS_ID);
    const latest = parseGroups(latestWrap && latestWrap.data);
    const live = latest[id] || g;
    live.members = live.members || [];
    if(live.members.indexOf(currentUser)===-1) live.members.push(currentUser);
    await window.editUserData(GROUPS_ID, { ['g_'+id]: live });
    socialGroups[id] = live;
    const s = users[currentUser];
    s.groups = s.groups || [];
    if(s.groups.indexOf(id)===-1) s.groups.push(id);
    if(s.uid) await window.editUserData(s.uid, { groups: s.groups });
    persistLocal();
    activeGroupId = id;
    showNotice('You joined ' + live.name + '.');
    render();
  }catch(e){ showNotice('Could not join that circle.'); }
}
async function leaveCompetitionGroup(id){
  const g = socialGroups[id];
  if(!g) return;
  try{
    await waitFirestore();
    const latestWrap = await window.getUserData(GROUPS_ID);
    const latest = parseGroups(latestWrap && latestWrap.data);
    const live = latest[id] || g;
    live.members = (live.members || []).filter(n => n !== currentUser);
    await window.editUserData(GROUPS_ID, { ['g_'+id]: live });
    socialGroups[id] = live;
    const s = users[currentUser];
    s.groups = (s.groups || []).filter(x => x !== id);
    if(s.uid) await window.editUserData(s.uid, { groups: s.groups });
    persistLocal();
    showNotice('You left the circle.');
    render();
  }catch(e){ showNotice('Could not leave that circle.'); }
}
function copyGroupCode(code){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(code).then(()=>showNotice('Invite code copied.')).catch(()=>showNotice(code));
  } else showNotice(code);
}

/* ---------- Profile view ---------- */
function renderProfile(s){
  const isSelf = !viewingUser || isYou(viewingUser);
  const name = isSelf ? currentUser : viewingUser;
  const card = socialCardFor(name);
  const person = users[name] || card;
  const xp = person.xp != null ? person.xp : (card.xp || 0);
  const lvl = levelIndex(xp);
  const photo = safePhotoSrc(person.photo || card.photo || '');
  const bio = person.bio != null ? person.bio : (card.bio || '');
  const badges = person.badges || [];
  const completed = person.completed || [];
  const streak = person.streak != null ? person.streak : (card.streak || 0);
  const dates = person.completionDates || [];
  if(isSelf) ensureWeek(s);
  else if(person && person.username) ensureWeek(person);
  const weekly = isSelf ? (s.weeklyXp||0) : ((person.weekId === currentWeekId() ? person.weeklyXp : card.weeklyXp) || 0);
  const cells = [];
  for(let i=27;i>=0;i--){
    const d = new Date();
    d.setDate(d.getDate()-i);
    const str = d.toISOString().slice(0,10);
    cells.push(Array.isArray(dates) && dates.includes(str));
  }
  const display = person.displayName || card.displayName || name;
  const nextInfo = LEVELS[lvl+1];
  const pct = nextInfo ? Math.round(((xp - LEVELS[lvl].threshold)/(nextInfo.threshold-LEVELS[lvl].threshold))*100) : 100;
  const cookedCount = (Array.isArray(completed) && completed.length) ? completed.length : (card.cooked || 0);
  const badgeCount = Array.isArray(badges) ? badges.length : (typeof badges === 'number' ? badges : 0);

  return `
    <div class="profile-stage">
      <div class="profile-banner">
        <div class="profile-banner-decor"></div>
        <div class="profile-toolbar">
          <button type="button" class="back-btn" onclick="backFromProfile()">← Back</button>
        </div>
      </div>
      <div class="profile-header">
        <div class="profile-avatar ${isSelf?'editable':''} ${equippedAvatarClass(person)}" ${isSelf ? `onclick="document.getElementById('photo-input').click()"` : ''} style="${safePhotoSrc(photo) ? '' : 'background:hsl('+hueFromName(display)+',42%,36%);'}${equippedAvatarStyle(person)}">
          ${safePhotoSrc(photo) ? `<img src="${safePhotoSrc(photo)}" alt="${esc(String(display).slice(0,1).toUpperCase())}">` : esc(String(display).slice(0,1).toUpperCase())}
          ${isSelf ? `<div class="photo-edit">Set photo</div>` : ''}
        </div>
        ${isSelf ? `<input id="photo-input" type="file" accept="image/*" class="hidden" onchange="handlePhotoPick(event)">` : ''}
        <div class="profile-copy">
          <h2>${esc(display)}${isSelf?youChip():''}</h2>
          <div class="level-label">${LEVELS[lvl].name} ${lvl<LEVELS.length-1 ? '· climbing to '+LEVELS[lvl+1].name : '· top of the vine'}</div>
          <div class="profile-xp-line">
            <div class="xp-bar-wrap profile-xp"><div class="xp-bar-fill" style="width:${pct}%;"></div></div>
            <span>${xp} XP</span>
          </div>
          ${isSelf
            ? `<textarea class="bio-edit" maxlength="160" placeholder="A short note about how you cook…" onchange="saveBio(this.value)">${esc(bio)}</textarea>`
            : `<div class="bio-edit readonly">${esc(bio || 'Still writing their story among the chives.')}</div>`}
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-box"><div class="num">${xp}</div><div class="lbl">Total XP</div></div>
        <div class="stat-box"><div class="num">${weekly}</div><div class="lbl">This week</div></div>
        <div class="stat-box"><div class="num">${streak}</div><div class="lbl">Day streak</div></div>
        <div class="stat-box"><div class="num">${cookedCount}</div><div class="lbl">Dishes cooked</div></div>
      </div>

      <h3 class="section-title">Last 4 weeks</h3>
      <div class="heatmap">${cells.map(on=>`<div class="heat-cell ${on?'on':''}"></div>`).join('')}</div>

      <h3 class="section-title">Badges${badgeCount ? ` · ${badgeCount}` : ''}</h3>
      <div class="badge-grid">
        ${BADGES.map(b=>`
          <div class="badge-card ${Array.isArray(badges) && badges.includes(b.id)?'earned':''}">
            <div class="b-icon">${esc(b.icon || '🏅')}</div><h5>${esc(b.name)}</h5>
            <p>${esc(b.desc)}</p>
          </div>`).join('')}
      </div>
      ${renderMasteryProgress(person)}
    </div>
    ${isSelf ? `<div class="profile-footer"><button type="button" class="btn btn-ghost btn-block" onclick="openFeedback()">Send feedback</button><button type="button" class="btn btn-ghost btn-block" onclick="logout()">Log out</button></div>` : ''}
  `;
}
/* ---------- Feedback ----------
   Profile -> "Send feedback" opens a small modal (built straight into document.body so
   re-renders of the app never wipe what the user is typing). Sending goes through
   window.apiSendFeedback -> POST /api/feedback, which emails the owner. */
let fbType = 'idea';
function feedbackKey(e){ if(e.key === 'Escape') closeFeedback(); }
function setFeedbackType(t){
  fbType = t;
  document.querySelectorAll('#fb-types .auth-method-tab').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-type') === t);
  });
}
function openFeedback(){
  if(document.getElementById('fb-overlay')) return;
  const s = users[currentUser] || {};
  fbType = 'idea';
  const ov = document.createElement('div');
  ov.id = 'fb-overlay';
  ov.className = 'fb-overlay';
  ov.onclick = (e) => { if(e.target === ov) closeFeedback(); };
  ov.innerHTML = `
    <div class="fb-card" role="dialog" aria-modal="true" aria-labelledby="fb-title">
      <button type="button" class="fb-close" aria-label="Close" onclick="closeFeedback()">×</button>
      <h3 id="fb-title">Send feedback</h3>
      <p class="fb-sub">Ideas, bugs, or anything else. It goes straight to the person who builds Chyve.</p>
      <div class="auth-method-toggle" id="fb-types">
        <button type="button" class="auth-method-tab active" data-type="idea" onclick="setFeedbackType('idea')">Idea</button>
        <button type="button" class="auth-method-tab" data-type="bug" onclick="setFeedbackType('bug')">Bug</button>
        <button type="button" class="auth-method-tab" data-type="other" onclick="setFeedbackType('other')">Other</button>
      </div>
      <div class="field">
        <label for="fb-message">Your feedback</label>
        <textarea id="fb-message" maxlength="2000" rows="6" placeholder="What's on your mind?"></textarea>
      </div>
      ${s.email ? `<label class="fb-check"><input type="checkbox" id="fb-reply" checked> Include my email (${esc(s.email)}) so I can reply</label>` : ''}
      <div class="auth-error" id="fb-error" style="display:none;"></div>
      <button type="button" class="btn btn-primary btn-block" id="fb-send" onclick="submitFeedback()">Send feedback</button>
    </div>`;
  document.body.appendChild(ov);
  document.addEventListener('keydown', feedbackKey);
  setTimeout(() => { const t = document.getElementById('fb-message'); if(t) t.focus(); }, 0);
}
function closeFeedback(){
  const ov = document.getElementById('fb-overlay');
  if(ov) ov.remove();
  document.removeEventListener('keydown', feedbackKey);
}
async function submitFeedback(){
  const msgEl = document.getElementById('fb-message');
  const errEl = document.getElementById('fb-error');
  const btn = document.getElementById('fb-send');
  if(!msgEl || !errEl || !btn) return;
  const showErr = (m) => { errEl.textContent = m; errEl.style.display = 'block'; };
  const message = msgEl.value.trim();
  if(message.length < 3){ showErr('Please write a little more.'); return; }
  if(typeof window.apiSendFeedback !== 'function'){ showErr('Feedback is still loading. Please try again in a moment.'); return; }
  const s = users[currentUser] || {};
  const reply = document.getElementById('fb-reply');
  errEl.style.display = 'none';
  btn.disabled = true;
  btn.textContent = 'Sending…';
  try{
    await window.apiSendFeedback({
      type: fbType,
      message: message,
      username: currentUser || '',
      email: (reply && reply.checked) ? (s.email || '') : ''
    });
    closeFeedback();
    showNotice('Thanks! Your feedback was sent.');
  }catch(e){
    showErr((e && e.message) || 'Could not send your feedback. Please try again.');
    btn.disabled = false;
    btn.textContent = 'Send feedback';
  }
}
function saveBio(text){
  const s = users[currentUser];
  s.bio = String(text||'').slice(0,160);
  persistLocal();
  syncUserProfile(currentUser, s);
}
function handlePhotoPick(e){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = async function(){
    const canvas = document.createElement('canvas');
    const size = 256;
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext('2d');
    const scale = Math.max(size/img.width, size/img.height);
    const w = img.width*scale, h = img.height*scale;
    ctx.drawImage(img, (size-w)/2, (size-h)/2, w, h);
    const data = canvas.toDataURL('image/jpeg', 0.48);
    try{
      const uploaded = await window.uploadImageToCloudinary(data, 'avatars');
      users[currentUser].photo = uploaded.url;
      persistLocal();
      syncUserProfile(currentUser, users[currentUser]);
      render(false);
    }catch(err){
      console.error('Could not save profile photo:', err);
      showNotice('Photo upload failed. Please try again.');
    }finally{
      URL.revokeObjectURL(url);
    }
  };
  img.onerror = function(){ showNotice('Could not read that image.'); URL.revokeObjectURL(url); };
  img.src = url;
}
 
/* ---------- Confetti (finishing touch on the completed page) ---------- */
function spawnConfettiGlobal(){
  const colors = ['#4FA97C','#E7A93D','#A24E82','#7ED1A0','#CE7CB3'];
  for(let i=0;i<60;i++){
    const el = document.createElement('div');
    el.className='floating-confetti';
    el.style.left = (Math.random()*100)+'%';
    el.style.top = '-10px';
    el.style.width = el.style.height = (6+Math.random()*8)+'px';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.borderRadius = '50%';
    el.style.position = 'fixed';
    el.style.pointerEvents = 'none';
    el.style.zIndex = '1000';
    el.style.animation = `confettiFall ${1.8+Math.random()*1.2}s ease-in forwards`;
    el.style.animationDelay = (Math.random()*0.2)+'s';
    document.body.appendChild(el);
    setTimeout(()=>el.remove(), 4000);
  }
}
 
/* =========================================================
   BANS — a banned user (banned === true) can never log in.
   Admins are immune: isBannedData() ignores the flag when admin === true.
   ========================================================= */
async function loginLocalAfterBanCheck(username){
  try{
    await waitFirestore();
    const acct = users[username];
    const res = await window.getUserData(acct.uid);
    const data = res && res.data;
    if(data && window.isBannedData(data)){
      window.__authBusy = false;
      window.__authError = 'This account has been banned.';
      render();
      return;
    }
    if(data) users[username] = { ...users[username], admin: data.admin === true };
    const finishLogin = function(){
      currentUser = username;
      window.__authBusy = false;
      window.__authError = '';
      screen = 'app'; appView = 'home'; activeDishId = null; dishStage = 'overview';
      persistLocal();
      render();
    };
    const accountEmail = (data && data.email) || acct.email;
    if(accountEmail){
      requireLoginCode(username, accountEmail, finishLogin);
      return;
    }
    finishLogin();
  }catch(e){
    console.error(e);
    window.__authBusy = false;
    window.__authError = "We couldn't verify your account right now. Please try again.";
    render();
  }
}
function forceLogoutBanned(){
  currentUser = null;
  avatarOpen = false;
  viewingUser = null;
  adminUserId = null;
  persistLocal();
  try{ localStorage.removeItem('gv_users'); localStorage.removeItem('gv_session'); }catch(e){}
  if(window.signOutFirebase) window.signOutFirebase();
  window.__authBusy = false;
  window.__authError = 'This account has been banned.';
  screen = 'login';
  render();
}
async function checkBanStatus(){
  const s = currentUser && users[currentUser];
  if(!s || !s.uid || s.admin === true || !window.isUserBanned) return;
  try{ if(await window.isUserBanned(s.uid)) forceLogoutBanned(); }catch(e){}
}
// Someone banned while their tab was open gets kicked out as soon as they come back to it.
document.addEventListener('visibilitychange', function(){ if(!document.hidden) checkBanStatus(); });

/* =========================================================
   PAGE: ADMIN (only visible to users with admin === true)
   List + search users -> click a user -> their completed recipes with photos
   -> "Ban user" button.
   ========================================================= */
function adminActingUid(){
  const s = currentUser && users[currentUser];
  return (s && s.uid) || '';
}
async function adminLoad(){
  if(!currentUserIsAdmin()) return;
  adminLoading = true;
  adminError = '';
  if(screen === 'app' && appView === 'admin') render(false);
  try{
    await waitFirestore();
    adminUsers = await window.listUsersForAdmin(adminActingUid());
    adminComments = await window.listCommentsForAdmin(adminActingUid());
  }catch(e){
    console.error('Could not load users:', e);
    adminError = (e && e.message) ? e.message : 'Could not load users.';
  }
  adminLoading = false;
  if(screen === 'app' && appView === 'admin') render(false);
}
function adminMatches(u, q){
  if(!q) return true;
  const hay = [u.username, u.displayName, u.email, u.uid].join(' ').toLowerCase();
  return hay.indexOf(q) !== -1;
}
function renderAdminRows(){
  const q = adminQuery.trim().toLowerCase();
  const rows = (adminUsers || []).filter(u => adminMatches(u, q)).sort((a, b) => a.username.localeCompare(b.username));
  if(!rows.length) return `<p class="admin-empty">${adminUsers ? 'No users match your search.' : ''}</p>`;
  return rows.map(u => {
    const src = safePhotoSrc(u.photo);
    const avatar = src
      ? `<img src="${esc(src)}" alt="">`
      : esc(u.username.slice(0, 1).toUpperCase());
    return `
    <button type="button" class="admin-user-row" onclick="adminOpenUser('${jsStr(u.uid)}')">
      <span class="admin-avatar">${avatar}</span>
      <span class="admin-user-main">
        <span class="admin-user-name">${esc(u.username)}</span>
        <span class="admin-user-sub">${esc(u.email || 'no email')} · ${u.cooked} cooked · ${u.xp} XP</span>
      </span>
      ${u.admin ? '<span class="admin-chip admin-chip-admin">Admin</span>' : ''}
      ${u.banned ? '<span class="admin-chip admin-chip-banned">Banned</span>' : ''}
    </button>`;
  }).join('');
}
function adminSearch(value){
  adminQuery = value;
  // Only redraw the list so the search box keeps focus while typing.
  const el = document.getElementById('admin-user-list');
  if(el) el.innerHTML = renderAdminRows();
}
function renderAdmin(){
  if(adminUserId) return renderAdminUser();
  return `
  <div class="admin-wrap">
    <div class="admin-head">
      <h2>Admin</h2>
    <p class="admin-sub">${adminUsers ? adminUsers.length + ' users' : 'Users'} — click one to review their completed recipes.</p>
    <h3 class="admin-section-title">Community comments</h3>
    ${renderAdminComments()}
    <h3 class="admin-section-title">Users</h3>
    </div>
    <input id="admin-search" class="admin-search" type="search" placeholder="Search by username, name, or email" value="${esc(adminQuery)}" oninput="adminSearch(this.value)" autocomplete="off">
    ${adminError ? `<p class="admin-error">${esc(adminError)}</p>` : ''}
    ${adminLoading && !adminUsers ? '<p class="admin-empty">Loading users…</p>' : ''}
    <div id="admin-user-list" class="admin-user-list">${renderAdminRows()}</div>
  </div>`;
}
function renderAdminComments(){
  const rows = (adminComments || []).filter(c => c.takenDown !== true);
  if(!adminComments) return '<p class="admin-empty">Loading comments…</p>';
  if(!rows.length) return '<p class="admin-empty">No community comments.</p>';
  return `<div class="admin-comment-list">${rows.map(c => `<article class="admin-comment-card">
    <div><b>${esc(c.username || 'Cook')}</b> on <b>${esc(c.recipeName || 'Community recipe')}</b><span class="admin-comment-date">${esc(c.createdAt ? new Date(c.createdAt).toLocaleString() : '')}</span></div>
    <p>${esc(c.text)}</p>${(c.photoUrl || c.photoData) ? `<img src="${esc(safePhotoSrc(c.photoUrl || c.photoData))}" alt="Photo attached to comment" loading="lazy">` : ''}
    <button type="button" class="btn btn-ghost btn-take-down btn-small" onclick="adminTakeDownComment('${jsStr(c.id)}')">Take down comment</button>
  </article>`).join('')}</div>`;
}
async function adminTakeDownComment(id){
  try{
    await waitFirestore();
    await window.takeDownRecipeComment(id, adminActingUid());
    adminComments = (adminComments || []).map(c => c.id === id ? { ...c, takenDown: true } : c);
    recipeComments = recipeComments.filter(c => c.id !== id);
    render(false);
  }catch(e){ showNotice(e.message || 'Could not take down that comment.'); }
}
async function adminOpenUser(uid){
  adminUserId = uid;
  adminCompletions = null;
  adminError = '';
  render();
  await adminLoadCompletions(uid);
}
async function adminLoadCompletions(uid){
  try{
    await waitFirestore();
    const rows = await window.getUserCompletions(uid, adminActingUid());
    if(adminUserId === uid) adminCompletions = rows;
  }catch(e){
    console.error('Could not load completions:', e);
    if(adminUserId === uid){
      adminCompletions = [];
      adminError = (e && e.message) ? e.message : 'Could not load this user\'s recipes.';
    }
  }
  if(adminUserId === uid && screen === 'app' && appView === 'admin') render(false);
}
function adminBack(){
  adminUserId = null;
  adminCompletions = null;
  adminError = '';
  render();
}
function renderAdminUser(){
  const u = (adminUsers || []).find(x => x.uid === adminUserId);
  if(!u) return `<div class="admin-wrap"><button type="button" class="btn btn-ghost btn-small" onclick="adminBack()">← All users</button><p class="admin-empty">User not found.</p></div>`;
  const banBtn = u.admin
    ? `<span class="admin-note">Admins can't be banned.</span>`
    : (u.banned
      ? `<button type="button" class="btn btn-ghost" ${adminBusy ? 'disabled' : ''} onclick="adminUnban('${jsStr(u.uid)}')">Unban user</button>`
      : `<button type="button" class="btn btn-ghost btn-take-down" style="margin-top:0;" ${adminBusy ? 'disabled' : ''} onclick="adminBan('${jsStr(u.uid)}')">Ban user</button>`);
  let body;
  if(adminCompletions === null){
    body = '<p class="admin-empty">Loading recipes…</p>';
  } else if(!adminCompletions.length){
    body = '<p class="admin-empty">No completed recipes with a saved photo yet.</p>';
  } else {
    body = `<div class="admin-photo-grid">${adminCompletions.map(c => {
      const src = safePhotoSrc(c.photoUrl || c.photoData);
      const when = c.completedAt ? new Date(c.completedAt).toLocaleString() : '';
      return `
      <figure class="admin-photo-card">
        ${src ? `<img src="${esc(src)}" alt="${esc(c.recipeName || 'Completed recipe')}" loading="lazy">` : '<div class="admin-photo-missing">No photo</div>'}
        <figcaption><b>${esc(c.recipeName || 'Recipe ' + c.recipeId)}</b><span>${esc(when)}</span></figcaption>
      </figure>`;
    }).join('')}</div>`;
  }
  return `
  <div class="admin-wrap">
    <button type="button" class="btn btn-ghost btn-small" onclick="adminBack()">← All users</button>
    <div class="admin-user-card">
      <div class="admin-user-main">
        <span class="admin-user-name">${esc(u.username)} ${u.admin ? '<span class="admin-chip admin-chip-admin">Admin</span>' : ''}${u.banned ? '<span class="admin-chip admin-chip-banned">Banned</span>' : ''}</span>
        <span class="admin-user-sub">${esc(u.email || 'no email')} · ${u.cooked} cooked · ${u.xp} XP · ${u.streak} day streak</span>
      </div>
      ${banBtn}
    </div>
    ${adminError ? `<p class="admin-error">${esc(adminError)}</p>` : ''}
    <h3 class="admin-section-title">Completed recipes</h3>
    ${body}
  </div>`;
}
async function adminBan(uid){
  const u = (adminUsers || []).find(x => x.uid === uid);
  if(!u || u.admin || adminBusy) return;
  if(!confirm('Ban ' + u.username + '? They will be logged out and will not be able to log in again.')) return;
  adminBusy = true;
  adminError = '';
  render(false);
  try{
    await window.banUser(uid, adminActingUid());
    u.banned = true;
    markBannedLocally(u, true);
    showNotice(u.username + ' has been banned.');
  }catch(e){
    console.error('Ban failed:', e);
    adminError = (e && e.message) ? e.message : 'Could not ban this user.';
  }
  adminBusy = false;
  render(false);
}
async function adminUnban(uid){
  const u = (adminUsers || []).find(x => x.uid === uid);
  if(!u || adminBusy) return;
  adminBusy = true;
  adminError = '';
  render(false);
  try{
    await window.unbanUser(uid, adminActingUid());
    u.banned = false;
    markBannedLocally(u, false);
    showNotice(u.username + ' has been unbanned.');
  }catch(e){
    console.error('Unban failed:', e);
    adminError = (e && e.message) ? e.message : 'Could not unban this user.';
  }
  adminBusy = false;
  render(false);
}

/* ---------- Init ---------- */
(function boot(){
  try{
    const saved = JSON.parse(localStorage.getItem('gv_users') || '{}');
    Object.keys(saved).forEach(k => { users[k] = saved[k]; });
  }catch(e){}
  const session = localStorage.getItem('gv_session');
  if(session && users[session]){
    currentUser = session;
    screen = 'app';
    ensureWeek(users[session]);
  }
  const initialRoute = snapshotFromLocation();
  screen = initialRoute.screen;
  appView = initialRoute.appView;
  viewingUser = initialRoute.viewingUser || null;
  if(screen === 'landing' && currentUser){ screen = 'app'; appView = 'home'; }
  if(screen === 'app' && !currentUser) screen = 'login';
  render();
  if(screen === 'app'){
    if(appView === 'browse' || appView === 'home') loadApprovedRecipes();
    else if(appView === 'challenges') loadChallengeData();
    else if(appView === 'leaderboard' || appView === 'groups') loadLeaderboard();
    else if(appView === 'profile' && viewingUser) openProfile(viewingUser);
    else if(appView === 'admin' && currentUserIsAdmin()) adminLoad();
    else if(appView === 'admin') switchAppView('path');
  }
  refreshSocialIndex().then(() => {
    if(currentUser && users[currentUser] && users[currentUser].uid){
      return window.getUserData(users[currentUser].uid).then(res => {
        if(res && res.data && window.isBannedData && window.isBannedData(res.data)){
          forceLogoutBanned();
          return;
        }
        if(res && res.data){
          const incoming = res.data;
          users[currentUser] = { ...users[currentUser], ...incoming, password: users[currentUser].password || incoming.password, admin: incoming.admin === true };
          ensureWeek(users[currentUser]);
          persistLocal();
          publishPublicCard(users[currentUser]);
        }
      });
    }
  }).then(() => { if(screen==='app') render(false); }).catch(()=>{});
})();
