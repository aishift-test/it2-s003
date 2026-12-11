// ============================================================
// Gym Plan Builder - the logic.
//
// Written in small steps, each one a function that does one job.
// Plain var and function, no libraries.
// ============================================================

// Everything the app remembers while you are using it.
var appState = {
  profile: {},   // what you typed in the form
  plan: null,    // the week we build for you
  moves: {},     // which exercises you have ticked, day by day
  done: {},      // which days are finished (every exercise in them ticked)
  lastDay: 0     // which day to jump back to
};


// ---------- 1. moving between the three screens ----------

function showScreen(id) {
  var screens = document.querySelectorAll('.screen');
  for (var i = 0; i < screens.length; i++) {
    screens[i].classList.add('hidden');
  }
  document.getElementById(id).classList.remove('hidden');
  window.scrollTo(0, 0);

  // remember which screen we are on, so printing knows what to print
  document.body.className = 'on-' + id;

  // light up the right tab along the top
  if (typeof updateTabs === 'function') updateTabs(id);

  // stop redrawing the moving picture once you leave that screen
  if (id !== 'screen-guide' && typeof stopArt === 'function') stopArt();
}


// ---------- 2. cm/kg or ft/lb ----------

// Show the height and weight boxes that match the chosen units.
function updateUnitBoxes() {
  var metric = document.querySelector('input[name="units"]:checked').value === 'metric';

  document.getElementById('height-metric').classList.toggle('hidden', !metric);
  document.getElementById('weight-metric').classList.toggle('hidden', !metric);
  document.getElementById('height-imperial').classList.toggle('hidden', metric);
  document.getElementById('weight-imperial').classList.toggle('hidden', metric);
}

var unitInputs = document.querySelectorAll('input[name="units"]');
for (var u = 0; u < unitInputs.length; u++) {
  unitInputs[u].addEventListener('change', updateUnitBoxes);
}


// ---------- 3. reading the form ----------

function val(id) {
  return document.getElementById(id).value.trim();
}

function num(id) {
  return parseFloat(val(id));
}

// Read every box and return one tidy object.
function readForm() {
  return {
    name: val('name'),
    units: document.querySelector('input[name="units"]:checked').value,
    heightCm: num('height-cm'),
    heightFt: num('height-ft'),
    heightIn: num('height-in'),
    weightKg: num('weight-kg'),
    weightLb: num('weight-lb'),
    age: num('age'),
    sex: val('sex'),
    goal: val('goal'),
    level: parseInt(val('experience'), 10),
    days: parseInt(val('days'), 10),
    length: parseInt(val('length'), 10),
    equipment: val('equipment'),
    bodytype: document.querySelector('input[name="bodytype"]:checked').value,
    medical: document.getElementById('medical').checked
  };
}


// Put saved answers back into the form.
function fillForm(p) {
  document.getElementById('name').value = p.name || '';
  document.getElementById('age').value = p.age || '';
  document.getElementById('sex').value = p.sex || '';
  document.getElementById('goal').value = p.goal || 'muscle';
  document.getElementById('experience').value = String(p.level || 2);
  document.getElementById('days').value = String(p.days || 3);
  document.getElementById('length').value = String(p.length || 45);
  document.getElementById('equipment').value = p.equipment || 'gym';
  document.getElementById('medical').checked = !!p.medical;

  var units = p.units || 'metric';
  var radios = document.querySelectorAll('input[name="units"]');
  for (var i = 0; i < radios.length; i++) {
    radios[i].checked = radios[i].value === units;
  }

  if (units === 'metric') {
    document.getElementById('height-cm').value = p.cm ? Math.round(p.cm) : '';
    document.getElementById('weight-kg').value = p.kg ? Math.round(p.kg * 10) / 10 : '';
  } else {
    var inches = p.cm / 2.54;
    document.getElementById('height-ft').value = Math.floor(inches / 12);
    document.getElementById('height-in').value = Math.round(inches % 12);
    document.getElementById('weight-lb').value = Math.round(p.kg * 2.20462);
  }

  var types = document.querySelectorAll('input[name="bodytype"]');
  for (var t = 0; t < types.length; t++) {
    types[t].checked = types[t].value === p.bodytype;
  }

  updateUnitBoxes();
}


// ---------- 4. turning feet and pounds into cm and kg ----------

// After this, the rest of the app only ever sees cm and kg.
function toMetric(p) {
  if (p.units === 'metric') {
    p.cm = p.heightCm;
    p.kg = p.weightKg;
  } else {
    p.cm = ((p.heightFt || 0) * 12 + (p.heightIn || 0)) * 2.54;
    p.kg = p.weightLb / 2.20462;
  }
  return p;
}


// ---------- 5. checking the answers ----------

// Returns a message to show the user, or '' when everything is fine.
function findProblem(p) {
  if (isNaN(p.age)) return 'Please type your age.';
  if (p.age < 16) return 'This tool is for adults. Please talk to a parent, a coach or a doctor.';
  if (p.age > 90) return 'Please check your age.';

  if (isNaN(p.cm) || p.cm <= 0) return 'Please type your height.';
  if (p.cm < 120 || p.cm > 230) return 'Please check your height.';

  if (isNaN(p.kg) || p.kg <= 0) return 'Please type your weight.';
  if (p.kg < 35 || p.kg > 250) return 'Please check your weight.';

  if (p.sex === '') return 'Please pick male or female.';

  return '';
}


// ---------- 6. the numbers ----------

// Mifflin-St Jeor for resting energy, then activity, then the goal.
function calcNumbers(p) {
  var bmr;
  if (p.sex === 'male') {
    bmr = 10 * p.kg + 6.25 * p.cm - 5 * p.age + 5;
  } else {
    bmr = 10 * p.kg + 6.25 * p.cm - 5 * p.age - 161;
  }

  var activity = { 2: 1.375, 3: 1.46, 4: 1.55, 5: 1.64, 6: 1.725 }[p.days];
  var goalFactor = { fat: 0.80, muscle: 1.10, strength: 1.05, general: 1.00 }[p.goal];
  var bodyFactor = { ecto: 1.05, meso: 1.00, endo: 0.95 }[p.bodytype];

  var calories = bmr * activity * goalFactor * bodyFactor;

  // Never suggest eating less than this. It needs a doctor.
  var floor = p.sex === 'male' ? 1500 : 1200;
  var hitFloor = false;
  if (calories < floor) { calories = floor; hitFloor = true; }
  if (calories > 4000) calories = 4000;
  calories = Math.round(calories / 10) * 10;

  // Protein: more when you are losing fat, so you keep your muscle.
  var perKg = { fat: 2.2, muscle: 1.8, strength: 1.8, general: 1.6 }[p.goal];
  var protein = p.kg * perKg;
  protein = Math.max(p.kg * 1.2, Math.min(p.kg * 2.5, protein));
  protein = Math.round(protein / 5) * 5;

  var water = Math.round((p.kg * 0.035 + 0.5) * 10) / 10;

  var m = p.cm / 100;
  var bmi = p.kg / (m * m);

  var band = 'normal weight';
  if (bmi < 18.5) band = 'underweight';
  else if (bmi < 25) band = 'normal weight';
  else if (bmi < 30) band = 'overweight';
  else band = 'obese';

  return {
    bmi: Math.round(bmi * 10) / 10,
    band: band,
    calories: calories,
    protein: protein,
    water: water,
    hitFloor: hitFloor
  };
}


// ---------- 7. the week: splits, slots and days ----------

// A gym user can do everything. A dumbbell user can do dumbbells and
// bodyweight. A bodyweight user can only do bodyweight.
var EQUIP_RANK = { gym: 3, dumbbell: 2, none: 1 };

// Some slots have no exercise for some people. For example, there is
// no bodyweight pull-down. So the slot falls back to a similar one.
// That way a day is never empty.
var FALLBACKS = {
  'pull-vertical': ['pull-horizontal'],
  'chest-iso':     ['push-horizontal'],
  'side-delt':     ['push-vertical'],
  'rear-delt':     ['pull-horizontal'],
  'biceps':        ['pull-horizontal']
};

// Which day names and which slots, for each number of training days.
// The big compound moves come first, on purpose.
var SPLITS = {
  2: [
    { name: 'Full Body A', focus: 'Legs, push and pull',
      note: 'Start with the big movements while you are fresh.',
      slots: ['squat', 'push-horizontal', 'pull-horizontal', 'hinge', 'side-delt', 'core', 'conditioning'] },
    { name: 'Full Body B', focus: 'Hips, shoulders and back',
      note: 'Same idea, different movements.',
      slots: ['hinge', 'push-vertical', 'pull-vertical', 'lunge', 'chest-iso', 'core', 'conditioning'] }
  ],
  3: [
    { name: 'Full Body A', focus: 'Legs, push and pull',
      note: 'Start with the big movements while you are fresh.',
      slots: ['squat', 'push-horizontal', 'pull-horizontal', 'hinge', 'side-delt', 'core', 'conditioning'] },
    { name: 'Full Body B', focus: 'Hips, shoulders and back',
      note: 'Same idea, different movements.',
      slots: ['hinge', 'push-vertical', 'pull-vertical', 'lunge', 'chest-iso', 'core', 'conditioning'] },
    { name: 'Full Body C', focus: 'Legs, chest and back again',
      note: 'The last day of the week. Keep the form tidy.',
      slots: ['lunge', 'push-horizontal', 'pull-vertical', 'hinge', 'rear-delt', 'core', 'conditioning'] }
  ],
  4: [
    { name: 'Upper A', focus: 'Chest, back, shoulders and arms',
      note: 'Push first, then pull.',
      slots: ['push-horizontal', 'pull-horizontal', 'push-vertical', 'pull-vertical', 'side-delt', 'triceps', 'biceps'] },
    { name: 'Lower A', focus: 'Legs and middle',
      note: 'Squat first, while your legs are fresh.',
      slots: ['squat', 'hinge', 'lunge', 'calves', 'core', 'conditioning'] },
    { name: 'Upper B', focus: 'Shoulders, back, chest and arms',
      note: 'This time pull first, then push.',
      slots: ['push-vertical', 'pull-vertical', 'push-horizontal', 'pull-horizontal', 'rear-delt', 'biceps', 'triceps'] },
    { name: 'Lower B', focus: 'Legs and middle',
      note: 'Hips first this time.',
      slots: ['hinge', 'squat', 'lunge', 'calves', 'core', 'conditioning'] }
  ],
  5: [
    { name: 'Push', focus: 'Chest, shoulders and triceps',
      note: 'Everything you push away from you.',
      slots: ['push-horizontal', 'push-vertical', 'chest-iso', 'side-delt', 'triceps', 'conditioning'] },
    { name: 'Pull', focus: 'Back, rear shoulders and biceps',
      note: 'Everything you pull towards you.',
      slots: ['pull-vertical', 'pull-horizontal', 'rear-delt', 'biceps', 'core', 'conditioning'] },
    { name: 'Legs', focus: 'Legs and middle',
      note: 'Squat first, while your legs are fresh.',
      slots: ['squat', 'hinge', 'lunge', 'calves', 'core', 'conditioning'] },
    { name: 'Upper', focus: 'A bit of everything on top',
      note: 'Lighter than the push and pull days.',
      slots: ['push-horizontal', 'pull-horizontal', 'push-vertical', 'pull-vertical', 'side-delt', 'triceps', 'biceps'] },
    { name: 'Lower', focus: 'A bit of everything below',
      note: 'Hips first this time.',
      slots: ['hinge', 'squat', 'lunge', 'calves', 'core', 'conditioning'] }
  ],
  6: [
    { name: 'Push A', focus: 'Chest, shoulders and triceps',
      note: 'Everything you push away from you.',
      slots: ['push-horizontal', 'push-vertical', 'chest-iso', 'side-delt', 'triceps', 'conditioning'] },
    { name: 'Pull A', focus: 'Back, rear shoulders and biceps',
      note: 'Everything you pull towards you.',
      slots: ['pull-vertical', 'pull-horizontal', 'rear-delt', 'biceps', 'core', 'conditioning'] },
    { name: 'Legs A', focus: 'Legs and middle',
      note: 'Squat first, while your legs are fresh.',
      slots: ['squat', 'hinge', 'lunge', 'calves', 'core', 'conditioning'] },
    { name: 'Push B', focus: 'Shoulders first this time',
      note: 'The same muscles, in a different order.',
      slots: ['push-vertical', 'push-horizontal', 'side-delt', 'chest-iso', 'triceps', 'conditioning'] },
    { name: 'Pull B', focus: 'Rowing first this time',
      note: 'The same muscles, in a different order.',
      slots: ['pull-horizontal', 'pull-vertical', 'biceps', 'rear-delt', 'core', 'conditioning'] },
    { name: 'Legs B', focus: 'Hips first this time',
      note: 'The same muscles, in a different order.',
      slots: ['hinge', 'squat', 'lunge', 'calves', 'core', 'conditioning'] }
  ]
};

// How many exercises fit in a workout of each length.
var MOVES_PER_WORKOUT = { 30: 4, 45: 6, 60: 8 };

var WARMUP = 'Warm-up: 5 minutes of easy cardio, then one light set of the first exercise with no weight.';
var COOLDOWN = 'Cool-down: 3 to 5 minutes of easy walking, then stretch the muscles you trained. Hold each stretch for 20 to 30 seconds.';


// ---------- 8. choosing the exercises ----------

// Every exercise the user is allowed to do for this slot.
function candidatesFor(slot, p) {
  var cap = EQUIP_RANK[p.equipment];
  return EXERCISES.filter(function (e) {
    return e.slots.indexOf(slot) >= 0 &&
           EQUIP_RANK[e.equipment] <= cap &&
           e.minLevel <= p.level;
  });
}

// Pick one exercise for a slot.
// The rule: the one used least this week wins. That spreads the
// exercises out over the week without any complicated bookkeeping.
function pickExercise(slot, p, usedToday, usedThisWeek) {
  var tries = [slot].concat(FALLBACKS[slot] || []);

  for (var t = 0; t < tries.length; t++) {
    // Never use the same exercise twice in one day. If the only
    // option is already used today, this slot is simply left out and
    // the day is one move shorter.
    var pool = candidatesFor(tries[t], p).filter(function (e) {
      return !usedToday[e.id];
    });
    if (!pool.length) continue;

    pool.sort(function (a, b) {
      var ua = usedThisWeek[a.id] || 0;
      var ub = usedThisWeek[b.id] || 0;
      if (ua !== ub) return ua - ub;               // least used first

      // Then prefer the equipment the user actually has.
      var ea = EQUIP_RANK[a.equipment];
      var eb = EQUIP_RANK[b.equipment];
      if (ea !== eb) return eb - ea;

      if (a.minLevel !== b.minLevel) return b.minLevel - a.minLevel;
      return a.id < b.id ? -1 : 1;                 // always the same answer
    });

    return pool[0];
  }
  return null;
}

// Build the whole week.
function buildWeek(p) {
  var split = SPLITS[p.days];
  var target = MOVES_PER_WORKOUT[p.length];
  if (p.level === 1) target = Math.max(3, target - 1);   // beginners do a little less

  var usedThisWeek = {};
  var days = [];

  for (var d = 0; d < split.length; d++) {
    var tpl = split[d];
    var usedToday = {};
    var picked = [];

    for (var s = 0; s < tpl.slots.length; s++) {
      if (picked.length >= target) break;
      var ex = pickExercise(tpl.slots[s], p, usedToday, usedThisWeek);
      if (!ex) continue;
      usedToday[ex.id] = true;
      usedThisWeek[ex.id] = (usedThisWeek[ex.id] || 0) + 1;
      picked.push(ex);
    }

    days.push({ name: tpl.name, focus: tpl.focus, note: tpl.note, exercises: picked });
  }

  return { days: days };
}


// ---------- 9. sets, reps and rest ----------

var DOSES = {
  fat:      { c: { sets: 3, reps: '12-15', rest: 45 },  i: { sets: 3, reps: '15-20', rest: 30 } },
  muscle:   { c: { sets: 4, reps: '8-12',  rest: 90 },  i: { sets: 3, reps: '12-15', rest: 60 } },
  strength: { c: { sets: 5, reps: '3-5',   rest: 150 }, i: { sets: 3, reps: '8-10',  rest: 90 } },
  general:  { c: { sets: 3, reps: '10-12', rest: 60 },  i: { sets: 2, reps: '12-15', rest: 45 } }
};

function prescribe(ex, p) {
  var base = DOSES[p.goal][ex.compound ? 'c' : 'i'];
  var sets = base.sets;
  var rest = base.rest;

  if (p.level === 1) { sets -= 1; rest += 15; }        // beginners: a little less
  if (p.level === 3) { sets += 1; rest -= 15; }        // advanced: a little more

  if (p.bodytype === 'ecto') rest += 15;
  if (p.bodytype === 'endo') {
    rest -= 15;
    if (!ex.compound) sets += 1;
  }

  sets = Math.max(2, Math.min(6, sets));
  rest = Math.max(20, Math.min(240, rest));

  var note = '';
  if (p.bodytype === 'ecto') note = 'Keep it heavy and stop at the low end of the reps.';
  if (p.bodytype === 'endo') note = 'Aim for the top of the reps and keep moving.';

  return { sets: sets, reps: base.reps, rest: rest, perSide: ex.unilateral, note: note };
}


// ---------- 10. ticking one exercise at a time ----------
//
// appState.moves looks like { d0: [0, 2, 5] }.
// "d0" is the first day of your week, and the numbers are the
// exercises you have ticked in it.
//
// A whole day counts as done only when every exercise in it is ticked.
// That is what fills the bar above the week, and what the tracker
// writes into your diary.

function movesFor(day) {
  return appState.moves['d' + day] || [];
}

function moveTicked(day, i) {
  return movesFor(day).indexOf(i) >= 0;
}

// Tick or untick one exercise.
function tickMove(day, i, on) {
  var list = movesFor(day).slice();
  var at = list.indexOf(i);
  if (on && at < 0) list.push(i);
  if (!on && at >= 0) list.splice(at, 1);
  appState.moves['d' + day] = list;
}

// Tick or untick every exercise in one day, all at once.
function setDayTicks(day, on) {
  if (!appState.plan) return;
  var list = appState.plan.days[day].exercises;
  var all = [];
  if (on) {
    for (var i = 0; i < list.length; i++) all.push(i);
  }
  appState.moves['d' + day] = all;
}

function dayDone(day) {
  if (!appState.plan) return false;
  var list = appState.plan.days[day].exercises;
  if (!list.length) return false;
  for (var i = 0; i < list.length; i++) {
    if (!moveTicked(day, i)) return false;
  }
  return true;
}

// Work out which days are finished, and save the ticks.
function syncDone() {
  if (!appState.plan) return;
  for (var d = 0; d < appState.plan.days.length; d++) {
    if (dayDone(d)) appState.done['d' + d] = true;
    else delete appState.done['d' + d];
  }
  saveDone();
  saveMoves();
}

// "3 of 6 done"
function countText(day) {
  var list = appState.plan.days[day].exercises;
  var done = 0;
  for (var i = 0; i < list.length; i++) {
    if (moveTicked(day, i)) done++;
  }
  if (done === list.length) return 'All ' + list.length + ' done. Nice work.';
  return done + ' of ' + list.length + ' done';
}

// Redraw the tick boxes of one day, without redrawing the whole week.
function repaintDay(day) {
  var list = appState.plan.days[day].exercises;
  for (var i = 0; i < list.length; i++) {
    var box = document.querySelector('.move-tick[data-day="' + day + '"][data-tick="' + i + '"]');
    if (!box) continue;
    var on = moveTicked(day, i);
    box.setAttribute('aria-pressed', on ? 'true' : 'false');
    box.parentNode.classList.toggle('is-ticked', on);
  }
}


// ---------- 10b. drawing the week ----------

function renderWeek() {
  var p = appState.profile;
  var week = appState.plan;
  var html = '';

  html += '<div class="week-head">';
  html += '<h2 class="week-title">Your week</h2>';
  html += '<p class="progress" id="progress"></p>';
  html += '</div>';
  html += '<div class="weekbar screen-only"><i id="weekbar-fill"></i></div>';

  for (var d = 0; d < week.days.length; d++) {
    var day = week.days[d];
    var isDone = !!appState.done['d' + d];

    // the muscles this day hits, each one written once
    var seen = {};
    var tags = '';
    for (var t = 0; t < day.exercises.length; t++) {
      var group = day.exercises[t].muscleGroup;
      if (group && !seen[group]) {
        seen[group] = 1;
        tags += '<span>' + group + '</span>';
      }
    }

    html += '<article class="day' + (isDone ? ' is-done' : '')
          + '" id="day-' + d + '" style="--i:' + d + '">';

    html += '<div class="day-head">';
    html += '<span class="day-badge">' + (d + 1) + '</span>';
    html += '<div class="day-titles">';
    html += '<h3 class="day-name">' + day.name + '</h3>';
    html += '<p class="day-focus">' + day.note + '</p>';
    html += '</div>';
    html += '</div>';

    html += '<div class="tags">' + tags + '</div>';
    html += '<p class="tiny">' + WARMUP + '</p>';
    html += '<ol class="moves">';

    for (var i = 0; i < day.exercises.length; i++) {
      var ex = day.exercises[i];
      var dose = prescribe(ex, p);
      var doseText = dose.sets + ' sets x ' + dose.reps + ' reps';
      if (dose.perSide) doseText = doseText + ' per side';
      doseText = doseText + ' &middot; rest ' + dose.rest + 's';

      var ticked = moveTicked(d, i);

      html += '<li><div class="move' + (ticked ? ' is-ticked' : '') + '">';

      // the left part opens the guide
      html += '<button class="move-open" type="button" data-id="' + ex.id + '">';
      html += '<span class="move-num">' + (i + 1) + '</span>';
      html += '<span class="move-text">';
      html += '<span class="move-name">' + ex.name + '</span>';
      html += '<span class="move-dose">' + doseText + '</span>';
      html += '</span>';
      html += '<span class="move-go" aria-hidden="true">&rsaquo;</span>';
      html += '</button>';

      // the box on the right ticks just this one exercise
      html += '<button class="move-tick" type="button" data-day="' + d + '" data-tick="' + i + '"'
            + ' aria-pressed="' + (ticked ? 'true' : 'false') + '"'
            + ' aria-label="Tick ' + ex.name + '">'
            + '<span aria-hidden="true">&#10003;</span></button>';

      html += '</div></li>';
    }

    html += '</ol>';
    html += '<p class="tiny">' + COOLDOWN + '</p>';
    html += '<p class="day-count' + (isDone ? ' is-all' : '') + '" id="day-count-' + d + '">'
          + countText(d) + '</p>';
    html += '</article>';
  }

  html += '<p class="tiny screen-only">Tap an exercise to see how to do it. '
        + 'Tap the box on its right when you have finished it.</p>';
  html += '<div class="actions">';
  html += '<button class="btn2" id="print-btn" type="button">Print my plan</button>';
  html += '<button class="btn2" id="download-btn" type="button">Download my plan</button>';
  html += '</div>';
  html += '<p class="tiny screen-only">Your ticks are saved only in this browser. '
        + 'Clearing your browser data erases them.</p>';

  return html;
}


// ---------- 11. one exercise, in detail ----------

function openGuide(id) {
  var ex = null;
  for (var i = 0; i < EXERCISES.length; i++) {
    if (EXERCISES[i].id === id) { ex = EXERCISES[i]; break; }
  }
  if (!ex) return;

  var dose = prescribe(ex, appState.profile);
  var art = ART[ex.art];
  var gear = ex.equipment;   // gym, dumbbell or none

  var html = '';

  html += '<h1>' + ex.name + '</h1>';
  html += '<p class="guide-dose">' + ex.muscleGroup + ' &middot; ' + dose.sets + ' sets x '
        + dose.reps + ' reps' + (dose.perSide ? ' per side' : '') + ' &middot; rest '
        + dose.rest + ' seconds</p>';

  if (dose.note) html += '<p class="hint">' + dose.note + '</p>';

  if (ex.caution) {
    html += '<p class="error">' + ex.caution + '</p>';
  }

  if (art) {
    // the moving picture
    html += '<div class="guide-art" id="guide-art">' + figure(art, 0, gear) + '</div>';

    // the same body, frozen at the two positions that matter
    html += '<div class="poses">';
    html += '<figure class="pose">'
          + '<div class="pose-art">' + figure(art, 0, gear) + '</div>'
          + '<figcaption><b>1</b> Start like this</figcaption></figure>';
    html += '<figure class="pose">'
          + '<div class="pose-art">' + figure(art, 1, gear) + '</div>'
          + '<figcaption><b>2</b> Then move to here</figcaption></figure>';
    html += '</div>';
  }

  // A drawing can only show so much. A real person doing it shows the rest.
  var search = encodeURIComponent(ex.name + ' how to do it proper form');
  html += '<a class="watch" href="https://www.youtube.com/results?search_query='
        + search + '" target="_blank" rel="noopener">'
        + 'Watch a real person do this &rsaquo;</a>';

  html += '<h2>How to do it</h2><ol class="steps">';
  for (var s = 0; s < ex.steps.length; s++) {
    html += '<li>' + ex.steps[s] + '</li>';
  }
  html += '</ol>';

  html += '<h2>Form tips</h2><ul class="tips">';
  for (var t = 0; t < ex.tips.length; t++) {
    html += '<li>' + ex.tips[t] + '</li>';
  }
  html += '</ul>';

  html += '<h2>Common mistakes</h2><ul class="mistakes">';
  for (var m = 0; m < ex.mistakes.length; m++) {
    html += '<li>' + ex.mistakes[m] + '</li>';
  }
  html += '</ul>';

  html += '<p class="tiny">The two pictures show the position at the start and at '
        + 'the end. The moving one shows the way between them. It shows the movement, '
        + 'not your exact form. Your grip and your equipment may be different. '
        + 'If it hurts, and not just burns, stop.</p>';

  document.getElementById('guide-body').innerHTML = html;
  showScreen('screen-guide');
  playArt(art, gear);
}


// ---------- 11b. making the picture move ----------
//
// The drawing is redrawn many times a second, each time a little
// further from the start pose towards the finish pose and back.
// A phone can do this easily, because only one drawing is on screen.

var artLoop = null;

function stopArt() {
  if (artLoop) {
    cancelAnimationFrame(artLoop);
    artLoop = null;
  }
}

function playArt(art, gear) {
  stopArt();
  var box = document.getElementById('guide-art');
  if (!box || !art) return;

  // if someone asked their phone not to move things, leave it still
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  var ONE_WAY = 1.5;    // seconds from the start pose to the finish pose
  var last = 0;

  function frame(now) {
    if (!document.getElementById('guide-art')) { artLoop = null; return; }

    // about 25 frames a second is plenty for a slow movement
    if (now - last > 40) {
      last = now;
      var gone = (now - artStart) / 1000;
      var part = gone % (ONE_WAY * 2);
      var t = part < ONE_WAY ? part / ONE_WAY : (ONE_WAY * 2 - part) / ONE_WAY;
      t = t * t * (3 - 2 * t);          // slow down at each end
      box.innerHTML = figure(art, t, gear);
    }
    artLoop = requestAnimationFrame(frame);
  }

  var artStart = performance.now();
  artLoop = requestAnimationFrame(frame);
}


// ---------- 12. drawing the results screen ----------

// Three little line drawings, used next to the daily targets.
var ICON_FIRE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M12 3c3 3.6 5 5.6 5 8.6a5 5 0 0 1-10 0C7 8.6 9 6.6 12 3z"/>'
  + '<path d="M12 12.5c1.4 1.5 2 2.4 2 3.4a2 2 0 1 1-4 0c0-1 .6-1.9 2-3.4z"/></svg>';

var ICON_EGG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M12 3c3.3 0 6 5 6 9.5a6 6 0 0 1-12 0C6 8 8.7 3 12 3z"/></svg>';

var ICON_DROP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M12 3.5c3.4 4.3 5.5 6.8 5.5 9.3a5.5 5.5 0 0 1-11 0c0-2.5 2.1-5 5.5-9.3z"/></svg>';

// one row of the daily targets: a small picture, a big number, a label
function targetRow(icon, value, label) {
  return '<div class="target">'
       + '<span class="t-ico">' + icon + '</span>'
       + '<span class="t-val">' + value + '</span>'
       + '<span class="t-lab">' + label + '</span>'
       + '</div>';
}

function showResults() {
  var p = appState.profile;
  var n = calcNumbers(p);

  var who = p.name ? p.name + "'s plan" : 'Your plan';

  // The ring shows where your BMI sits between 15 and 40.
  // 2 * pi * 50 is the distance all the way round the circle.
  var round = 2 * Math.PI * 50;
  var place = (n.bmi - 15) / 25;
  if (place < 0) place = 0;
  if (place > 1) place = 1;
  var gap = round * (1 - place);

  var html = '';
  html += '<h1 class="page-title">' + who + '</h1>';
  html += '<p class="sub">Here is what your body needs each day. The week of '
        + 'workouts comes next.</p>';

  // ---------- the dashboard: a BMI ring, then the three daily targets
  html += '<div class="dash">';

  html += '<div class="ring-card">';
  html += '<div class="ring-wrap">';
  html += '<svg class="ring" viewBox="0 0 120 120" aria-hidden="true">';
  html += '<circle class="ring-track" cx="60" cy="60" r="50"/>';
  html += '<circle class="ring-fill" cx="60" cy="60" r="50"'
        + ' stroke-dasharray="' + round.toFixed(1) + '"'
        + ' stroke-dashoffset="' + gap.toFixed(1) + '"/>';
  html += '</svg>';
  html += '<div class="ring-mid"><b>' + n.bmi + '</b><span>BMI</span></div>';
  html += '</div>';
  html += '<p class="ring-band">' + n.band + '</p>';
  html += '</div>';

  html += '<div class="targets">';
  html += targetRow(ICON_FIRE, n.calories, 'calories / day');
  html += targetRow(ICON_EGG, n.protein + 'g', 'protein / day');
  html += targetRow(ICON_DROP, n.water + 'L', 'water / day');
  html += '</div>';

  html += '</div>';

  if (n.hitFloor) {
    html += '<p class="hint">We will not suggest eating less than this. '
          + 'Eating less needs a doctor or a dietitian.</p>';
  }

  html += '<p class="hint">Calories and protein are estimates. Follow them for '
        + '2 to 3 weeks, then change them based on what really happens. BMI is a '
        + 'rough screening number, not a diagnosis.</p>';

  // before you start
  html += '<div class="warn">';
  html += '<h3>Before you start</h3>';
  html += '<p>Check with a doctor first if you have a heart condition, an injury, '
        + 'are pregnant, or are under 18. Stop straight away if you feel sharp pain, '
        + 'dizziness or chest pain.</p>';
  if (p.medical) {
    html += '<p><strong>You told us about a medical condition or injury. Please get '
          + 'a doctor or a coach to check this plan before you start.</strong></p>';
  }
  html += '</div>';

  // the week
  html += renderWeek();

  document.getElementById('results-body').innerHTML = html;
  updateProgress();
  showScreen('screen-results');
}


// ---------- 13. the button on the form ----------

document.getElementById('plan-form').addEventListener('submit', function (event) {
  event.preventDefault();   // stop the page reloading

  var p = toMetric(readForm());
  var problem = findProblem(p);

  var errorBox = document.getElementById('form-error');
  if (problem) {
    errorBox.textContent = problem;
    errorBox.classList.remove('hidden');
    window.scrollTo(0, 0);
    return;
  }

  errorBox.classList.add('hidden');
  appState.profile = p;
  appState.plan = buildWeek(p);

  // A new plan has different exercises in it, so the old ticks no
  // longer mean anything. Start them clean.
  appState.moves = {};
  appState.done = {};
  saveMoves();
  saveDone();

  saveProfile();
  showResults();
});


// ---------- 14. tapping an exercise, or a done button ----------

// The week is drawn after the page loads, so we listen on the whole
// results box instead of on each button.
document.getElementById('results-body').addEventListener('click', function (event) {
  // the tick box on the right of one exercise
  var tick = event.target.closest ? event.target.closest('.move-tick') : null;
  if (tick) {
    var day = parseInt(tick.getAttribute('data-day'), 10);
    var i = parseInt(tick.getAttribute('data-tick'), 10);
    appState.lastDay = day;

    // Ticking a workout always means today, so the diary gets the
    // right date even if you were reading another day a moment ago.
    if (typeof resetView === 'function') resetView();

    tickMove(day, i, !moveTicked(day, i));
    syncDone();
    repaintDay(day);
    updateProgress();

    // tell the tracker, so the month report counts it
    if (typeof recordWorkout === 'function') recordWorkout(day, !!appState.done['d' + day]);
    return;
  }

  // anywhere else on the row opens the guide
  var move = event.target.closest ? event.target.closest('.move-open') : null;
  if (move) {
    openGuide(move.getAttribute('data-id'));
    return;
  }

  if (event.target.id === 'print-btn') {
    window.print();
    return;
  }

  if (event.target.id === 'download-btn') {
    downloadPlan();
  }
});

// "3 of 4 days done this week."
function updateProgress() {
  var box = document.getElementById('progress');
  if (!box) return;
  var total = appState.plan.days.length;
  var count = 0;
  for (var i = 0; i < total; i++) {
    if (appState.done['d' + i]) count++;
  }
  box.textContent = count + ' of ' + total + ' days done this week.';

  // the thin bar above the week fills up as you tick days off
  var bar = document.getElementById('weekbar-fill');
  if (bar) bar.style.width = Math.round((count / total) * 100) + '%';

  // a finished day goes pale, so you can see your week at a glance
  for (var d = 0; d < total; d++) {
    var card = document.getElementById('day-' + d);
    if (card) card.classList.toggle('is-done', !!appState.done['d' + d]);

    // and the line under the exercises says how far you got
    var count = document.getElementById('day-count-' + d);
    if (count) {
      count.textContent = countText(d);
      count.classList.toggle('is-all', !!appState.done['d' + d]);
    }
  }
}


// ---------- 16. saving in the browser ----------

var PROFILE_KEY = 'gymPlannerProfile';
var DONE_KEY = 'gymPlannerDone';
var MOVES_KEY = 'gymPlannerMoves';

function saveProfile() {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(appState.profile));
  } catch (e) {
    // Private browsing can block this. The page still works.
  }
}

function saveDone() {
  try {
    localStorage.setItem(DONE_KEY, JSON.stringify(appState.done));
  } catch (e) {}
}

function saveMoves() {
  try {
    localStorage.setItem(MOVES_KEY, JSON.stringify(appState.moves));
  } catch (e) {}
}

function loadSaved() {
  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
    appState.done = JSON.parse(localStorage.getItem(DONE_KEY) || '{}');
    appState.moves = JSON.parse(localStorage.getItem(MOVES_KEY) || '{}');
  } catch (e) {
    saved = null;
    appState.done = {};
    appState.moves = {};
  }

  if (!saved) return false;

  // Put the saved answers back in the form, then build the same plan.
  appState.profile = saved;
  fillForm(saved);
  appState.plan = buildWeek(saved);

  // An older saved week only knew about whole days, not single
  // exercises. If a day was done, tick everything in it.
  for (var d = 0; d < appState.plan.days.length; d++) {
    if (appState.done['d' + d] && !appState.moves['d' + d]) {
      setDayTicks(d, true);
    }
  }
  syncDone();

  showResults();
  return true;
}


// ---------- 17. printing and downloading ----------

function downloadPlan() {
  var p = appState.profile;
  var text = 'MY WORKOUT PLAN\n';
  if (p.name) text += 'For ' + p.name + '\n';
  text += '\n';

  for (var d = 0; d < appState.plan.days.length; d++) {
    var day = appState.plan.days[d];
    text += 'DAY ' + (d + 1) + ' - ' + day.name.toUpperCase() + '\n';
    text += day.focus + '. ' + day.note + '\n';
    text += WARMUP + '\n\n';

    for (var i = 0; i < day.exercises.length; i++) {
      var ex = day.exercises[i];
      var dose = prescribe(ex, p);
      text += '  ' + (i + 1) + '. ' + ex.name + '\n';
      text += '     ' + dose.sets + ' sets x ' + dose.reps + ' reps';
      if (dose.perSide) text += ' per side';
      text += ' - rest ' + dose.rest + ' seconds\n';
    }

    text += '\n' + COOLDOWN + '\n\n';
  }

  text += 'General fitness information, not medical advice.\n';

  var blob = new Blob([text], { type: 'text/plain' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'my-workout-plan.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


// ---------- 15. the two back buttons ----------

document.getElementById('back-to-form').addEventListener('click', function () {
  showScreen('screen-form');
});

document.getElementById('back-to-results').addEventListener('click', function () {
  showScreen('screen-results');
});


// ---------- start ----------

updateUnitBoxes();

// If this person has used the tool before, put them straight back on
// their plan. Otherwise leave them on the form.
loadSaved();
