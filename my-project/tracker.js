// ============================================================
// The tracker.
//
// script.js builds your week of workouts.
// This file keeps the day to day record: what you ate, how much
// water, how many steps, your weight, and which workouts you did.
//
// Everything stays in this browser. Nothing is sent anywhere.
// Plain var and function. No libraries.
// ============================================================


// ---------- 1. the food list ----------
//
// Each line is: name, one serving, calories, protein in grams, group.
// These are rough averages. Real food varies a lot, so treat them as
// a guide and not as a fact. You can always add your own numbers.

var FOODS = [
  // grains and bread
  ["Cooked white rice",     "1 cup",      205, 4.3,  "Grains"],
  ["Cooked brown rice",     "1 cup",      216, 5,    "Grains"],
  ["Roti / chapati",        "1 piece",    120, 3.5,  "Grains"],
  ["Paratha",               "1 piece",    260, 5,    "Grains"],
  ["Naan",                  "1 piece",    260, 8,    "Grains"],
  ["White bread",           "1 slice",    80,  2.7,  "Grains"],
  ["Brown bread",           "1 slice",    75,  3.5,  "Grains"],
  ["Oats with water",       "1 bowl",     150, 5,    "Grains"],
  ["Muesli",                "1 bowl",     220, 6,    "Grains"],
  ["Cooked pasta",          "1 cup",      220, 8,    "Grains"],
  ["Boiled potato",         "1 medium",   130, 3,    "Grains"],
  ["Sweet potato",          "1 medium",   115, 2,    "Grains"],
  ["Cornflakes",            "1 bowl",     115, 2,    "Grains"],
  ["Poha",                  "1 bowl",     250, 4,    "Grains"],
  ["Upma",                  "1 bowl",     250, 5,    "Grains"],
  ["Idli",                  "1 piece",    60,  2,    "Grains"],
  ["Dosa",                  "1 piece",    130, 3,    "Grains"],
  ["Veg biryani",           "1 plate",   480, 10,   "Grains"],

  // dal, beans and pulses
  ["Dal (cooked)",          "1 bowl",     200, 12,   "Dal & beans"],
  ["Rajma (cooked)",        "1 bowl",     220, 13,   "Dal & beans"],
  ["Chana (cooked)",        "1 bowl",     270, 14,   "Dal & beans"],
  ["Chana masala",          "1 bowl",     320, 15,   "Dal & beans"],
  ["Baked beans",           "1 cup",      220, 12,   "Dal & beans"],
  ["Lentil soup",           "1 bowl",     180, 12,   "Dal & beans"],
  ["Soya chunks (cooked)",  "1 bowl",     180, 26,   "Dal & beans"],
  ["Sprouts",               "1 bowl",     130, 9,    "Dal & beans"],

  // meat and fish
  ["Chicken breast",        "100 g",      165, 31,   "Meat & fish"],
  ["Chicken curry",         "1 bowl",     320, 25,   "Meat & fish"],
  ["Chicken biryani",       "1 plate",    520, 25,   "Meat & fish"],
  ["Chicken tikka",         "100 g",      190, 28,   "Meat & fish"],
  ["Tandoori chicken",      "1 piece",    250, 30,   "Meat & fish"],
  ["Grilled chicken",       "1 breast",   230, 43,   "Meat & fish"],
  ["Mutton curry",          "1 bowl",     420, 26,   "Meat & fish"],
  ["Beef steak",            "100 g",      250, 26,   "Meat & fish"],
  ["Beef mince (cooked)",   "100 g",      250, 26,   "Meat & fish"],
  ["Keema",                 "1 bowl",     380, 25,   "Meat & fish"],
  ["Fish curry",            "1 bowl",     240, 22,   "Meat & fish"],
  ["Grilled salmon",        "100 g",      208, 20,   "Meat & fish"],
  ["Tuna in water",         "1 can",      120, 26,   "Meat & fish"],
  ["Prawns (cooked)",       "100 g",      99,  24,   "Meat & fish"],
  ["Fish fry",              "1 piece",    220, 18,   "Meat & fish"],

  // eggs and dairy
  ["Boiled egg",            "1 egg",      78,  6.3,  "Eggs & dairy"],
  ["Fried egg",             "1 egg",      90,  6.3,  "Eggs & dairy"],
  ["Omelette",              "2 eggs",     190, 13,   "Eggs & dairy"],
  ["Egg white",             "1 white",    17,  3.6,  "Eggs & dairy"],
  ["Full fat milk",         "1 glass",    150, 8,    "Eggs & dairy"],
  ["Skimmed milk",          "1 glass",    85,  8.5,  "Eggs & dairy"],
  ["Curd / plain yogurt",   "1 bowl",     150, 8,    "Eggs & dairy"],
  ["Greek yogurt",          "1 bowl",     100, 17,   "Eggs & dairy"],
  ["Paneer",                "100 g",      265, 18,   "Eggs & dairy"],
  ["Cheese slice",          "1 slice",    70,  4,    "Eggs & dairy"],
  ["Cottage cheese",        "100 g",      98,  11,   "Eggs & dairy"],
  ["Butter",                "1 teaspoon", 36,  0,    "Eggs & dairy"],
  ["Ghee",                  "1 teaspoon", 45,  0,    "Eggs & dairy"],
  ["Whey protein",          "1 scoop",    120, 24,   "Eggs & dairy"],
  ["Sweet lassi",           "1 glass",    220, 7,    "Eggs & dairy"],
  ["Ice cream",             "1 scoop",    140, 2.5,  "Eggs & dairy"],

  // vegetables
  ["Mixed vegetables",      "1 bowl",     90,  4,    "Vegetables"],
  ["Spinach (cooked)",      "1 bowl",     60,  5,    "Vegetables"],
  ["Bhindi / okra",         "1 bowl",     120, 3,    "Vegetables"],
  ["Aloo gobi",             "1 bowl",     180, 4,    "Vegetables"],
  ["Green salad",           "1 plate",    40,  2,    "Vegetables"],
  ["Tomato",                "1 medium",   22,  1,    "Vegetables"],
  ["Cucumber",              "1 cup",      16,  0.7,  "Vegetables"],
  ["Broccoli (cooked)",     "1 cup",      55,  3.7,  "Vegetables"],
  ["Cauliflower (cooked)",  "1 cup",      29,  2,    "Vegetables"],
  ["Carrot",                "1 medium",   25,  0.6,  "Vegetables"],
  ["Onion",                 "1 medium",   44,  1.2,  "Vegetables"],
  ["Green peas (cooked)",   "1 cup",      134, 8.6,  "Vegetables"],
  ["Mushrooms (cooked)",    "1 cup",      44,  3,    "Vegetables"],

  // fruit
  ["Banana",                "1 medium",   105, 1.3,  "Fruit"],
  ["Apple",                 "1 medium",   95,  0.5,  "Fruit"],
  ["Orange",                "1 medium",   62,  1.2,  "Fruit"],
  ["Mango",                 "1 medium",   150, 1.4,  "Fruit"],
  ["Grapes",                "1 cup",      104, 1,    "Fruit"],
  ["Watermelon",            "1 slice",    86,  1.7,  "Fruit"],
  ["Papaya",                "1 bowl",     60,  0.7,  "Fruit"],
  ["Guava",                 "1 medium",   68,  2.6,  "Fruit"],
  ["Dates",                 "1 piece",    23,  0.2,  "Fruit"],
  ["Strawberries",          "1 cup",      49,  1,    "Fruit"],

  // nuts and snacks
  ["Almonds",               "10 pieces",  70,  2.5,  "Nuts & snacks"],
  ["Cashews",               "10 pieces",  90,  3,    "Nuts & snacks"],
  ["Roasted peanuts",       "1 handful",  170, 7,    "Nuts & snacks"],
  ["Peanut butter",         "1 tablespoon", 95, 4,   "Nuts & snacks"],
  ["Walnuts",               "5 pieces",   65,  1.5,  "Nuts & snacks"],
  ["Biscuit",               "1 piece",    45,  0.6,  "Nuts & snacks"],
  ["Chocolate bar",         "1 small",    250, 3,    "Nuts & snacks"],
  ["Crisps / chips",        "1 small bag", 150, 2,   "Nuts & snacks"],
  ["Samosa",                "1 piece",    260, 4,    "Nuts & snacks"],
  ["Pakora",                "1 piece",    80,  2,    "Nuts & snacks"],
  ["Gulab jamun",           "1 piece",    150, 2,    "Nuts & snacks"],
  ["Protein bar",           "1 bar",      200, 20,   "Nuts & snacks"],
  ["Cake slice",            "1 slice",    300, 4,    "Nuts & snacks"],

  // drinks
  ["Tea with milk",         "1 cup",      60,  2,    "Drinks"],
  ["Coffee with milk",      "1 cup",      70,  3,    "Drinks"],
  ["Black coffee",          "1 cup",      5,   0,    "Drinks"],
  ["Soft drink",            "1 can",      140, 0,    "Drinks"],
  ["Orange juice",          "1 glass",    110, 1.7,  "Drinks"],
  ["Beer",                  "1 can",      150, 1.5,  "Drinks"],
  ["Coconut water",         "1 glass",    45,  0.5,  "Drinks"],
  ["Buttermilk",            "1 glass",    100, 4,    "Drinks"],
  ["Energy drink",          "1 can",      110, 0,    "Drinks"],

  // eating out
  ["Pizza slice",           "1 slice",    285, 12,   "Eating out"],
  ["Burger",                "1 burger",   500, 25,   "Eating out"],
  ["French fries",          "1 medium",   340, 4,    "Eating out"],
  ["Chicken nuggets",       "6 pieces",   280, 15,   "Eating out"],
  ["Shawarma roll",         "1 roll",     500, 28,   "Eating out"],
  ["Steamed momos",         "6 pieces",   250, 10,   "Eating out"],
  ["Fried rice",            "1 plate",    400, 12,   "Eating out"],
  ["Chowmein",              "1 plate",    450, 12,   "Eating out"],
  ["Sandwich",              "1 sandwich", 350, 15,   "Eating out"],
  ["Paratha roll",          "1 roll",     480, 18,   "Eating out"]
];


// ---------- 2. the diary, kept in this browser ----------
//
// appLog.days["2026-12-11"] = {
//   food:    [ { n: "Boiled egg", u: "1 egg", k: 78, p: 6.3, q: 2 } ],
//   water:   6,          glasses of 250 ml
//   steps:   8200,
//   weight:  87.5,       always kept in kg
//   workouts:[0, 2]      which days of your plan you did
// }

var LOG_KEY = 'gymPlannerLog';

var appLog = { days: {}, stepsGoal: 8000 };

var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
              'July', 'August', 'September', 'October', 'November', 'December'];

var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday',
                'Friday', 'Saturday'];

function pad2(v) { return v < 10 ? '0' + v : String(v); }

// "2026-12-11"
function dateKey(d) {
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

function keyOf(y, m, day) {
  return y + '-' + pad2(m + 1) + '-' + pad2(day);
}

function emptyDay() {
  return { food: [], water: 0, steps: 0, weight: null, workouts: [] };
}

// Look at a day without making one.
function readDay(key) {
  return appLog.days[key] || emptyDay();
}

// Change a day, making it first if it is not there yet.
function editDay(key) {
  if (!appLog.days[key]) appLog.days[key] = emptyDay();
  return appLog.days[key];
}

// A day with nothing in it is not worth keeping.
function dayIsEmpty(rec) {
  return rec.food.length === 0 && !rec.water && !rec.steps &&
         !rec.weight && rec.workouts.length === 0;
}

function saveLog() {
  for (var key in appLog.days) {
    if (dayIsEmpty(appLog.days[key])) delete appLog.days[key];
  }
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(appLog));
  } catch (e) {
    // Private browsing can block this. The page still works.
  }
}

function loadLog() {
  try {
    var saved = JSON.parse(localStorage.getItem(LOG_KEY) || 'null');
    if (saved && saved.days) {
      appLog = saved;
      if (!appLog.stepsGoal) appLog.stepsGoal = 8000;
    }
  } catch (e) {
    appLog = { days: {}, stepsGoal: 8000 };
  }
}


// ---------- 3. small helpers ----------

// Anything a person typed has to be made safe before it goes on the page.
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function round1(v) { return Math.round(v * 10) / 10; }

// Add up one day of food.
function dayTotals(rec) {
  var k = 0, p = 0;
  for (var i = 0; i < rec.food.length; i++) {
    k += rec.food[i].k * rec.food[i].q;
    p += rec.food[i].p * rec.food[i].q;
  }
  return { kcal: Math.round(k), protein: Math.round(p) };
}

// The daily targets, from the plan you built. Null until you build one.
function targets() {
  if (!appState.profile || !appState.profile.cm) return null;
  return calcNumbers(appState.profile);
}

function glassesTarget() {
  var t = targets();
  if (!t) return 8;
  return Math.max(4, Math.round(t.water / 0.25));
}

// kg or lb, whichever you picked in the form.
function weightUnit() {
  return appState.profile.units === 'imperial' ? 'lb' : 'kg';
}

function weightShown(kg) {
  if (kg === null || kg === undefined) return '';
  return appState.profile.units === 'imperial'
    ? String(Math.round(kg * 2.20462 * 10) / 10)
    : String(round1(kg));
}

function weightStored(shown) {
  var v = parseFloat(shown);
  if (isNaN(v) || v <= 0) return null;
  return appState.profile.units === 'imperial' ? v / 2.20462 : v;
}


// ---------- 4. the tabs ----------

// The Plan tab is really three screens. This remembers which one you
// were on, so tapping the tab takes you back to where you were.
var lastPlanScreen = 'screen-form';

function updateTabs(id) {
  if (id === 'screen-form' || id === 'screen-results' || id === 'screen-guide') {
    lastPlanScreen = id;
  }

  var which = 'plan';
  if (id === 'screen-today') which = 'today';
  if (id === 'screen-progress') which = 'progress';

  var tabs = document.querySelectorAll('.tab');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle('is-on', tabs[i].getAttribute('data-tab') === which);
  }
}

// Tapping a tab.
function goTab(which) {
  if (which === 'plan') {
    showScreen(appState.plan ? lastPlanScreen : 'screen-form');
    return;
  }
  if (which === 'today') {
    viewDate = new Date();
    renderToday();
    showScreen('screen-today');
    return;
  }
  if (which === 'progress') {
    viewMonth = new Date();
    viewMonth.setDate(1);
    renderProgress();
    showScreen('screen-progress');
  }
}

var tabButtons = document.querySelectorAll('.tab');
for (var tb = 0; tb < tabButtons.length; tb++) {
  tabButtons[tb].addEventListener('click', function () {
    goTab(this.getAttribute('data-tab'));
  });
}


// ---------- 5. the Today screen ----------

var viewDate = new Date();     // which day you are looking at

// A bar that fills up as you get closer to your target.
function meter(label, have, want, unit, extra) {
  var part = want > 0 ? have / want : 0;
  var width = Math.round(Math.min(1, part) * 100);
  var over = part > 1.02;
  return '<div class="meter' + (over ? ' is-over' : '') + '">'
       + '<div class="meter-top">'
       + '<span class="meter-lab">' + label + '</span>'
       + '<span class="meter-num">' + have + ' <i>/ ' + want + (unit || '') + '</i></span>'
       + '</div>'
       + '<div class="meter-bar"><i style="width:' + width + '%"></i></div>'
       + (extra || '')
       + '</div>';
}

function metersBlock(rec) {
  var t = targets();
  if (!t) return '';

  var tot = dayTotals(rec);
  var glass = glassesTarget();
  var html = '<div class="meters">';

  html += meter('Calories', tot.kcal, t.calories, ' kcal');
  html += meter('Protein', tot.protein, t.protein, ' g');
  html += meter('Water', round1(rec.water * 0.25), t.water, ' L');
  html += meter('Steps', rec.steps || 0, appLog.stepsGoal, '');

  html += '</div>';

  // a short sentence that says how the day is going
  var left = t.calories - tot.kcal;
  var line;
  if (tot.kcal === 0) {
    line = 'Nothing logged yet today. Add your first food below.';
  } else if (left > 200) {
    line = left + ' calories still to go.';
  } else if (left > -150) {
    line = 'You are right about on target. Good.';
  } else {
    line = Math.abs(left) + ' calories over target. One day is fine. Just carry on tomorrow.';
  }
  html += '<p class="tiny">' + line + '</p>';

  return html;
}

function foodListBlock(rec) {
  var html = '<h2 class="blk">What you ate</h2>';

  if (rec.food.length === 0) {
    html += '<p class="empty">Nothing here yet. Search below, or add your own.</p>';
    return html;
  }

  html += '<ul class="foods">';
  for (var i = 0; i < rec.food.length; i++) {
    var f = rec.food[i];
    html += '<li class="food">';
    html += '<div class="food-text">';
    html += '<span class="food-name">' + esc(f.n) + '</span>';
    html += '<span class="food-meta">' + esc(f.u) + ' &middot; ' + f.q + ' serving'
          + (f.q === 1 ? '' : 's') + '</span>';
    html += '</div>';
    html += '<span class="food-kcal">' + Math.round(f.k * f.q) + '<i>kcal</i></span>';
    html += '<span class="food-prot">' + Math.round(f.p * f.q) + '<i>g protein</i></span>';
    html += '<span class="food-btns">';
    html += '<button type="button" class="mini" data-food="' + i + '" data-step="-1" aria-label="One serving less">&minus;</button>';
    html += '<button type="button" class="mini" data-food="' + i + '" data-step="1" aria-label="One serving more">+</button>';
    html += '<button type="button" class="mini mini-x" data-food="' + i + '" data-step="0" aria-label="Remove">&times;</button>';
    html += '</span>';
    html += '</li>';
  }
  html += '</ul>';
  return html;
}

function searchBlock() {
  var html = '<h2 class="blk">Add food</h2>';
  html += '<input type="search" id="food-search" class="search" '
        + 'placeholder="Type a food, like chicken or rice" autocomplete="off">';
  html += '<div id="food-results" class="results"></div>';

  html += '<details class="own"><summary>My food is not in the list</summary>';
  html += '<div class="own-body">';
  html += '<input type="text" id="own-name" placeholder="Food name" maxlength="40">';
  html += '<div class="row">';
  html += '<input type="number" id="own-kcal" inputmode="numeric" min="0" max="3000" placeholder="Calories">';
  html += '<input type="number" id="own-prot" inputmode="numeric" min="0" max="200" placeholder="Protein g">';
  html += '</div>';
  html += '<button type="button" class="btn2" id="own-add">Add it</button>';
  html += '<p class="tiny" id="own-msg"></p>';
  html += '</div></details>';

  return html;
}

function waterBlock(rec) {
  var glass = glassesTarget();
  var html = '<h2 class="blk">Water</h2>';
  html += '<div class="stepper">';
  html += '<button type="button" class="big" data-water="-1" aria-label="One glass less">&minus;</button>';
  html += '<div class="step-mid">';
  html += '<b>' + round1(rec.water * 0.25) + ' L</b>';
  html += '<span>' + rec.water + ' of ' + glass + ' glasses</span>';
  html += '</div>';
  html += '<button type="button" class="big" data-water="1" aria-label="One glass more">+</button>';
  html += '</div>';
  html += '<p class="tiny">One glass is about 250 ml.</p>';
  return html;
}

function stepsBlock(rec) {
  var html = '<h2 class="blk">Steps</h2>';
  html += '<div class="wline">';
  html += '<input type="number" id="day-steps" inputmode="numeric" step="100" '
        + 'min="0" max="200000" placeholder="0" value="' + (rec.steps || '') + '">';
  html += '<span class="unit">steps</span>';
  html += '</div>';
  html += '<div class="goalline">';
  html += '<label for="steps-goal">Daily goal</label>';
  html += '<input type="number" id="steps-goal" inputmode="numeric" step="500" '
        + 'min="1000" max="50000" value="' + appLog.stepsGoal + '">';
  html += '<span class="unit">steps</span>';
  html += '</div>';
  html += '<p class="tiny">A website cannot read your phone, so type the number from '
        + 'your phone\'s health app at the end of the day.</p>';
  return html;
}

function weightBlock(rec) {
  var html = '<h2 class="blk">Your weight</h2>';
  html += '<div class="wline">';
  html += '<input type="number" id="day-weight" inputmode="decimal" step="0.1" '
        + 'min="20" max="400" placeholder="0" value="' + weightShown(rec.weight) + '">';
  html += '<span class="unit">' + weightUnit() + '</span>';
  html += '</div>';
  html += '<p class="tiny">Weigh yourself at the same time of day, and not every day. '
        + 'Once a week is plenty. The month report draws the line for you.</p>';
  return html;
}

function workoutBlock(rec) {
  if (!appState.plan) {
    return '<h2 class="blk">Workout</h2>'
         + '<p class="empty">Build your plan first, then your workouts show up here.</p>';
  }

  var html = '<h2 class="blk">Workout</h2>';
  html += '<div class="wlist">';

  for (var i = 0; i < appState.plan.days.length; i++) {
    var on = rec.workouts.indexOf(i) >= 0;
    html += '<button type="button" class="wrow' + (on ? ' is-on' : '') + '" data-workout="' + i + '">';
    html += '<span class="wbox">' + (on ? '&#10003;' : '') + '</span>';
    html += '<span class="wname">' + appState.plan.days[i].name + '</span>';
    html += '<span class="wmeta">' + appState.plan.days[i].exercises.length + ' moves</span>';
    html += '</button>';
  }

  html += '</div>';
  html += '<p class="tiny">Tap a workout when you finish it. Your week on the Plan tab '
        + 'ticks along with it.</p>';
  return html;
}

function renderToday() {
  var key = dateKey(viewDate);
  var rec = readDay(key);
  var t = targets();

  var html = '';
  html += '<h1 class="page-title">Today</h1>';
  html += '<p class="sub">' + WEEKDAYS[viewDate.getDay()] + ' ' + viewDate.getDate() + ' '
        + MONTHS[viewDate.getMonth()] + ' ' + viewDate.getFullYear() + '</p>';

  // move between days
  html += '<div class="daynav">';
  html += '<button type="button" class="back" data-daymove="-1">&larr;</button>';
  html += '<button type="button" class="back" data-daymove="0">Today</button>';
  html += '<button type="button" class="back" data-daymove="1">&rarr;</button>';
  html += '</div>';

  if (!t) {
    html += '<p class="empty">Build your plan first. Then you get daily targets here, '
          + 'and this page keeps your record.</p>';
    document.getElementById('today-body').innerHTML = html;
    return;
  }

  html += metersBlock(rec);
  html += workoutBlock(rec);
  html += foodListBlock(rec);
  html += searchBlock();
  html += waterBlock(rec);
  html += stepsBlock(rec);
  html += weightBlock(rec);

  html += '<p class="tiny screen-only">Everything you write here is kept only in this '
        + 'browser. Clearing your browser data erases it. This is general fitness '
        + 'information, not medical advice.</p>';

  document.getElementById('today-body').innerHTML = html;
}

// Only the parts that change when you add or remove food.
function refreshToday() {
  var key = dateKey(viewDate);
  var rec = readDay(key);

  var meters = document.querySelector('#today-body .meters');
  if (meters) meters.outerHTML = metersBlock(rec);

  var list = document.querySelector('#today-body .foods');
  var emptyNote = document.querySelector('#today-body .empty');
  if (list) list.outerHTML = foodListBlock(rec);
  else if (emptyNote) emptyNote.outerHTML = foodListBlock(rec);
}

// The list of foods that match what you typed.
function updateFoodResults() {
  var box = document.getElementById('food-results');
  if (!box) return;

  var q = document.getElementById('food-search').value.trim().toLowerCase();
  if (q.length < 1) {
    box.innerHTML = '<p class="tiny">Type a few letters and the foods that match show up here.</p>';
    return;
  }

  // The list is in order of what people look for most, so the first
  // match is the one you probably want. Chicken breast comes before
  // chicken biryani, and plain rice before fried rice.
  var found = [];
  for (var i = 0; i < FOODS.length && found.length < 8; i++) {
    if (FOODS[i][0].toLowerCase().indexOf(q) >= 0) found.push(FOODS[i]);
  }

  if (found.length === 0) {
    box.innerHTML = '<p class="tiny">Nothing matched. Use "My food is not in the list" below.</p>';
    return;
  }

  var html = '';
  for (var f = 0; f < found.length; f++) {
    html += '<button type="button" class="hit" data-add="' + FOODS.indexOf(found[f]) + '">';
    html += '<span class="hit-name">' + esc(found[f][0]) + '</span>';
    html += '<span class="hit-meta">' + esc(found[f][1]) + ' &middot; ' + found[f][2] + ' kcal &middot; '
          + found[f][3] + 'g protein</span>';
    html += '</button>';
  }
  box.innerHTML = html;
}


// ---------- 6. the Progress screen ----------

var viewMonth = new Date();
viewMonth.setDate(1);

function daysInMonth(y, m) {
  return new Date(y, m + 1, 0).getDate();
}

// Everything the month report needs, worked out once.
function monthStats(y, m) {
  var days = daysInMonth(y, m);
  var s = {
    days: days,
    logged: 0,
    kcalTotal: 0, kcalDays: 0,
    protTotal: 0,
    stepsTotal: 0, stepsDays: 0,
    waterTotal: 0,
    workouts: 0,
    firstWeight: null, lastWeight: null,
    series: []
  };

  for (var d = 1; d <= days; d++) {
    var rec = appLog.days[keyOf(y, m, d)];
    var row = { day: d, kcal: 0, protein: 0, steps: 0, water: 0, workouts: 0, weight: null };

    if (rec) {
      var tot = dayTotals(rec);
      row.kcal = tot.kcal;
      row.protein = tot.protein;
      row.steps = rec.steps || 0;
      row.water = rec.water || 0;
      row.workouts = rec.workouts.length;
      row.weight = rec.weight;

      var any = rec.food.length || rec.water || rec.steps || rec.weight ||
                rec.workouts.length;
      if (any) s.logged++;

      if (rec.food.length) { s.kcalTotal += tot.kcal; s.kcalDays++; s.protTotal += tot.protein; }
      if (rec.steps) { s.stepsTotal += rec.steps; s.stepsDays++; }
      s.waterTotal += rec.water || 0;
      s.workouts += rec.workouts.length;

      if (rec.weight) {
        if (s.firstWeight === null) s.firstWeight = rec.weight;
        s.lastWeight = rec.weight;
      }
    }

    s.series.push(row);
  }

  return s;
}

// The bars: one for each day of the month, with your target as a line.
function caloriesChart(y, m, s) {
  var t = targets();
  if (!t) return '';

  var W = 320, H = 118, base = 96, top = 8;
  var days = s.days;
  var slot = W / days;
  var barW = Math.max(3, slot - 2.4);

  var most = t.calories;
  for (var i = 0; i < s.series.length; i++) {
    if (s.series[i].kcal > most) most = s.series[i].kcal;
  }
  most = most * 1.08;

  function height(v) { return (v / most) * (base - top); }

  var html = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">';

  // the target line
  var ty = base - height(t.calories);
  html += '<line class="chart-target" x1="0" y1="' + ty.toFixed(1) + '" x2="' + W
        + '" y2="' + ty.toFixed(1) + '"/>';

  // the bars
  for (var d = 0; d < days; d++) {
    var v = s.series[d].kcal;
    if (!v) continue;
    var h = height(v);
    if (h < 2) h = 2;
    var x = d * slot + (slot - barW) / 2;
    var cls = v > t.calories * 1.08 ? 'chart-bar over' : 'chart-bar';
    html += '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + (base - h).toFixed(1)
          + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '"/>';
  }

  // the floor
  html += '<line class="chart-floor" x1="0" y1="' + base + '" x2="' + W + '" y2="' + base + '"/>';
  html += '</svg>';

  // the day numbers under the bars
  var marks = '';
  for (var k = 1; k <= days; k++) {
    if (k === 1 || k % 5 === 0) marks += '<span>' + k + '</span>';
    else marks += '<span></span>';
  }
  html += '<div class="chart-x">' + marks + '</div>';

  html += '<p class="tiny">One bar for each day. The dotted line is your target of '
        + t.calories + ' calories. Days with nothing logged have no bar.</p>';

  return html;
}

// The line: your weight, drawn across the month.
function weightChart(y, m, s) {
  var pts = [];
  for (var i = 0; i < s.series.length; i++) {
    if (s.series[i].weight) pts.push({ day: s.series[i].day, kg: s.series[i].weight });
  }
  if (pts.length < 2) {
    return '<p class="tiny">Write your weight on at least two days of the month, '
         + 'and the line shows up here.</p>';
  }

  var W = 320, H = 110, pad = 12;
  var lo = pts[0].kg, hi = pts[0].kg;
  for (var p = 0; p < pts.length; p++) {
    if (pts[p].kg < lo) lo = pts[p].kg;
    if (pts[p].kg > hi) hi = pts[p].kg;
  }
  if (hi - lo < 1) { hi = hi + 0.5; lo = lo - 0.5; }   // a flat line still needs room

  function x(day) { return pad + ((day - 1) / (s.days - 1)) * (W - pad * 2); }
  function y(kg) { return H - pad - ((kg - lo) / (hi - lo)) * (H - pad * 2); }

  var d = '';
  for (var q = 0; q < pts.length; q++) {
    d += (q ? ' ' : '') + x(pts[q].day).toFixed(1) + ',' + y(pts[q].kg).toFixed(1);
  }

  var html = '<svg class="chart chart-line" viewBox="0 0 ' + W + ' ' + H
           + '" preserveAspectRatio="none" aria-hidden="true">';
  html += '<polyline class="line" points="' + d + '"/>';
  for (var r = 0; r < pts.length; r++) {
    html += '<circle class="dot" cx="' + x(pts[r].day).toFixed(1) + '" cy="'
          + y(pts[r].kg).toFixed(1) + '" r="2.6"/>';
  }
  html += '</svg>';

  var change = round1(pts[pts.length - 1].kg - pts[0].kg);
  var word = change === 0 ? 'stayed the same'
           : (change > 0 ? 'up ' + Math.abs(change) : 'down ' + Math.abs(change));
  html += '<p class="tiny">From ' + weightShown(pts[0].kg) + ' ' + weightUnit()
        + ' to ' + weightShown(pts[pts.length - 1].kg) + ' ' + weightUnit()
        + ' &middot; ' + word + ' ' + weightUnit() + ' over the month.</p>';

  return html;
}

function renderProgress() {
  var y = viewMonth.getFullYear();
  var m = viewMonth.getMonth();
  var s = monthStats(y, m);
  var t = targets();

  var html = '';
  html += '<h1 class="page-title">Progress</h1>';
  html += '<p class="sub">Your month at a glance.</p>';

  html += '<div class="daynav">';
  html += '<button type="button" class="back" data-monthmove="-1">&larr;</button>';
  html += '<button type="button" class="back" data-monthmove="0">This month</button>';
  html += '<button type="button" class="back" data-monthmove="1">&rarr;</button>';
  html += '</div>';

  html += '<h2 class="month-name">' + MONTHS[m] + ' ' + y + '</h2>';

  if (s.logged === 0) {
    html += '<p class="empty">Nothing written down in this month yet. Go to the Today '
          + 'tab and add your first meal.</p>';
    document.getElementById('progress-body').innerHTML = html;
    return;
  }

  var avgKcal = s.kcalDays ? Math.round(s.kcalTotal / s.kcalDays) : 0;
  var avgProt = s.kcalDays ? Math.round(s.protTotal / s.kcalDays) : 0;
  var avgSteps = s.stepsDays ? Math.round(s.stepsTotal / s.stepsDays) : 0;

  // ---------- the tiles
  html += '<div class="tiles">';
  html += tile(s.logged, s.logged === 1 ? 'day logged' : 'days logged', 'out of ' + s.days);
  html += tile(s.workouts, s.workouts === 1 ? 'workout done' : 'workouts done', 'this month');
  html += tile(avgKcal, 'average calories', t ? 'target ' + t.calories : 'no target yet');
  html += tile(avgProt + 'g', 'average protein', t ? 'target ' + t.protein + 'g' : 'no target yet');
  html += tile(avgSteps.toLocaleString(), 'average steps', 'on the days you logged');
  html += tile(s.stepsTotal.toLocaleString(), 'steps in total', 'this month');
  html += '</div>';

  // ---------- calories
  html += '<h2 class="blk">Calories each day</h2>';
  html += caloriesChart(y, m, s);

  // ---------- weight
  html += '<h2 class="blk">Your weight</h2>';
  html += weightChart(y, m, s);

  // ---------- the day by day list
  html += '<h2 class="blk">Day by day</h2>';
  html += '<div class="table-wrap"><table class="table">';
  html += '<thead><tr><th>Day</th><th>Calories</th><th>Protein</th><th>Steps</th>'
        + '<th>Water</th><th>Workout</th></tr></thead><tbody>';

  for (var d = 0; d < s.series.length; d++) {
    var row = s.series[d];
    var any = row.kcal || row.steps || row.water || row.workouts || row.weight;
    html += '<tr' + (any ? '' : ' class="is-quiet"') + '>';
    html += '<td>' + row.day + '</td>';
    html += '<td>' + (row.kcal || '&middot;') + '</td>';
    html += '<td>' + (row.protein ? row.protein + 'g' : '&middot;') + '</td>';
    html += '<td>' + (row.steps ? row.steps.toLocaleString() : '&middot;') + '</td>';
    html += '<td>' + (row.water ? round1(row.water * 0.25) + 'L' : '&middot;') + '</td>';
    html += '<td>' + (row.workouts ? 'yes' : '&middot;') + '</td>';
    html += '</tr>';
  }
  html += '</tbody></table></div>';

  html += '<p class="tiny">A dot means you did not write anything down that day. '
        + 'That is normal. Missing a day does not undo the days you did.</p>';

  html += '<div class="actions">';
  html += '<button class="btn2" id="print-report" type="button">Print my report</button>';
  html += '<button class="btn2" id="download-report" type="button">Download my report</button>';
  html += '</div>';

  document.getElementById('progress-body').innerHTML = html;
}

function tile(big, label, small) {
  return '<div class="tile">'
       + '<b>' + big + '</b>'
       + '<span class="tile-lab">' + label + '</span>'
       + '<span class="tile-small">' + small + '</span>'
       + '</div>';
}


// ---------- 7. saving and downloading the report ----------

function downloadReport() {
  var y = viewMonth.getFullYear();
  var m = viewMonth.getMonth();
  var s = monthStats(y, m);
  var t = targets();

  var text = 'MY PROGRESS REPORT\n';
  text += MONTHS[m].toUpperCase() + ' ' + y + '\n';
  if (appState.profile.name) text += 'For ' + appState.profile.name + '\n';
  text += '\n';

  var avgKcal = s.kcalDays ? Math.round(s.kcalTotal / s.kcalDays) : 0;
  var avgProt = s.kcalDays ? Math.round(s.protTotal / s.kcalDays) : 0;
  var avgSteps = s.stepsDays ? Math.round(s.stepsTotal / s.stepsDays) : 0;

  text += 'Days logged:      ' + s.logged + ' of ' + s.days + '\n';
  text += 'Workouts done:    ' + s.workouts + '\n';
  text += 'Average calories: ' + avgKcal + (t ? '  (target ' + t.calories + ')' : '') + '\n';
  text += 'Average protein:  ' + avgProt + 'g' + (t ? '  (target ' + t.protein + 'g)' : '') + '\n';
  text += 'Average steps:    ' + avgSteps + '\n';
  text += 'Steps in total:   ' + s.stepsTotal + '\n';
  if (s.firstWeight !== null) {
    text += 'Weight:           ' + weightShown(s.firstWeight) + ' to '
          + weightShown(s.lastWeight) + ' ' + weightUnit() + '\n';
  }
  text += '\n';

  text += 'DAY BY DAY\n';
  text += 'Day   Calories  Protein  Steps    Water  Workout\n';
  for (var d = 0; d < s.series.length; d++) {
    var r = s.series[d];
    var line = '  ' + (r.day < 10 ? ' ' : '') + r.day + '   ';
    line += pad('' + (r.kcal || '-'), 8) + '  ';
    line += pad(r.protein ? r.protein + 'g' : '-', 7) + '  ';
    line += pad(r.steps ? String(r.steps) : '-', 8) + ' ';
    line += pad(r.water ? round1(r.water * 0.25) + 'L' : '-', 6) + ' ';
    line += r.workouts ? 'yes' : '-';
    text += line + '\n';
  }

  text += '\nGeneral fitness information, not medical advice.\n';

  var blob = new Blob([text], { type: 'text/plain' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'my-progress-' + MONTHS[m].toLowerCase() + '-' + y + '.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function pad(s, n) {
  while (s.length < n) s = s + ' ';
  return s;
}


// ---------- 8. tapping things on the two new screens ----------

document.getElementById('today-body').addEventListener('click', function (event) {
  var el = event.target;

  // move to another day
  var move = el.closest ? el.closest('[data-daymove]') : null;
  if (move) {
    var by = parseInt(move.getAttribute('data-daymove'), 10);
    if (by === 0) viewDate = new Date();
    else viewDate.setDate(viewDate.getDate() + by);
    renderToday();
    window.scrollTo(0, 0);
    return;
  }

  // add a food from the search results
  var hit = el.closest ? el.closest('[data-add]') : null;
  if (hit) {
    var food = FOODS[parseInt(hit.getAttribute('data-add'), 10)];
    editDay(dateKey(viewDate)).food.push({ n: food[0], u: food[1], k: food[2], p: food[3], q: 1 });
    saveLog();
    document.getElementById('food-search').value = '';
    updateFoodResults();
    refreshToday();
    return;
  }

  // change or remove something you ate
  var foodBtn = el.closest ? el.closest('[data-food]') : null;
  if (foodBtn) {
    var rec = editDay(dateKey(viewDate));
    var i = parseInt(foodBtn.getAttribute('data-food'), 10);
    var step = parseInt(foodBtn.getAttribute('data-step'), 10);

    if (step === 0) {
      rec.food.splice(i, 1);
    } else {
      rec.food[i].q = Math.round((rec.food[i].q + step * 0.5) * 10) / 10;
      if (rec.food[i].q < 0.5) rec.food[i].q = 0.5;
      if (rec.food[i].q > 20) rec.food[i].q = 20;
    }

    saveLog();
    refreshToday();
    return;
  }

  // add your own food
  if (el.id === 'own-add') {
    var name = document.getElementById('own-name').value.trim();
    var kcal = parseFloat(document.getElementById('own-kcal').value);
    var prot = parseFloat(document.getElementById('own-prot').value);
    var msg = document.getElementById('own-msg');

    if (!name) { msg.textContent = 'Please type the food name.'; return; }
    if (isNaN(kcal) || kcal < 0) { msg.textContent = 'Please type the calories.'; return; }
    if (isNaN(prot) || prot < 0) { prot = 0; }

    editDay(dateKey(viewDate)).food.push({
      n: name, u: '1 serving', k: kcal, p: prot, q: 1
    });
    saveLog();

    document.getElementById('own-name').value = '';
    document.getElementById('own-kcal').value = '';
    document.getElementById('own-prot').value = '';
    msg.textContent = 'Added.';
    refreshToday();
    return;
  }

  // water
  var water = el.closest ? el.closest('[data-water]') : null;
  if (water) {
    var wrec = editDay(dateKey(viewDate));
    wrec.water = Math.max(0, Math.min(30, wrec.water + parseInt(water.getAttribute('data-water'), 10)));
    saveLog();
    renderToday();
    return;
  }

  // tick a workout off
  var work = el.closest ? el.closest('[data-workout]') : null;
  if (work) {
    toggleWorkout(parseInt(work.getAttribute('data-workout'), 10));
  }
});

// Typing in the search box.
document.getElementById('today-body').addEventListener('input', function (event) {
  if (event.target.id === 'food-search') updateFoodResults();
});

// Steps and weight save themselves when you tap away.
document.getElementById('today-body').addEventListener('change', function (event) {
  var rec = editDay(dateKey(viewDate));

  if (event.target.id === 'day-weight') {
    rec.weight = weightStored(event.target.value);
    saveLog();
    return;
  }

  if (event.target.id === 'day-steps') {
    var v = parseInt(event.target.value, 10);
    rec.steps = isNaN(v) || v < 0 ? 0 : Math.min(200000, v);
    saveLog();
    renderToday();
    return;
  }

  if (event.target.id === 'steps-goal') {
    var g = parseInt(event.target.value, 10);
    appLog.stepsGoal = isNaN(g) ? 8000 : Math.max(1000, Math.min(50000, g));
    saveLog();
    renderToday();
  }
});

document.getElementById('progress-body').addEventListener('click', function (event) {
  var el = event.target;

  var move = el.closest ? el.closest('[data-monthmove]') : null;
  if (move) {
    var by = parseInt(move.getAttribute('data-monthmove'), 10);
    if (by === 0) viewMonth = new Date();
    else viewMonth.setMonth(viewMonth.getMonth() + by);
    viewMonth.setDate(1);
    renderProgress();
    window.scrollTo(0, 0);
    return;
  }

  if (el.id === 'print-report') { window.print(); return; }
  if (el.id === 'download-report') downloadReport();
});


// ---------- 9. one place to tick a workout ----------
//
// The Plan tab and the Today tab both tick the same workout, so they
// always agree with each other.

// The Plan tab always means today, even if you were looking at another
// day on the Today tab a moment ago.
function resetView() { viewDate = new Date(); }

function toggleWorkout(day) {
  var key = dateKey(viewDate);
  var rec = editDay(key);

  var at = rec.workouts.indexOf(day);
  if (at >= 0) rec.workouts.splice(at, 1);
  else rec.workouts.push(day);

  // keep the week on the Plan tab in step
  if (at >= 0) delete appState.done['d' + day];
  else appState.done['d' + day] = true;
  if (typeof saveDone === 'function') saveDone();

  saveLog();

  // redraw whichever of the two screens you can see
  if (!document.getElementById('screen-today').classList.contains('hidden')) {
    renderToday();
  }

  if (appState.plan && typeof updateProgress === 'function') {
    updateProgress();
    var btn = document.querySelector('.done[data-day="' + day + '"]');
    if (btn) {
      var on = !!appState.done['d' + day];
      btn.textContent = on ? 'Done' : 'Mark as done';
      btn.classList.toggle('is-done', on);
    }
  }
}


// ---------- start ----------

loadLog();

// Whatever screen the planner left us on, light up the right tab.
var showing = document.querySelector('.screen:not(.hidden)');
updateTabs(showing ? showing.id : 'screen-form');
