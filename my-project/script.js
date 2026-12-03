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
  done: {},      // which days you have ticked off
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


// ---------- 7. drawing the results screen ----------

function showResults() {
  var p = appState.profile;
  var n = calcNumbers(p);

  var who = p.name ? p.name + "'s plan" : 'Your plan';

  var html = '';
  html += '<h1>' + who + '</h1>';
  html += '<p class="sub">Here is what your body needs each day. The week of '
        + 'workouts comes next.</p>';

  // the four numbers
  html += '<div class="numbers">';
  html += '<div class="number"><b>' + n.bmi + '</b><span>BMI - ' + n.band + '</span></div>';
  html += '<div class="number"><b>' + n.calories + '</b><span>calories a day</span></div>';
  html += '<div class="number"><b>' + n.protein + 'g</b><span>protein a day</span></div>';
  html += '<div class="number"><b>' + n.water + 'L</b><span>water a day</span></div>';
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

  // the week goes here in stage 3
  html += '<div id="week"></div>';

  document.getElementById('results-body').innerHTML = html;
  showScreen('screen-results');
}


// ---------- 8. the button on the form ----------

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
  showResults();
});


// ---------- 9. the two back buttons ----------

document.getElementById('back-to-form').addEventListener('click', function () {
  showScreen('screen-form');
});

document.getElementById('back-to-results').addEventListener('click', function () {
  showScreen('screen-results');
});


// ---------- start ----------

updateUnitBoxes();
