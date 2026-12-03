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


// ---------- 3. the button on the form ----------

var form = document.getElementById('plan-form');

form.addEventListener('submit', function (event) {
  event.preventDefault();   // stop the page reloading

  // Stage 2 will read the form and work out the real numbers here.
  document.getElementById('results-body').innerHTML =
    '<h1>Your plan</h1>' +
    '<p class="sub">The numbers and the week go here next.</p>';

  showScreen('screen-results');
});


// ---------- 4. the two back buttons ----------

document.getElementById('back-to-form').addEventListener('click', function () {
  showScreen('screen-form');
});

document.getElementById('back-to-results').addEventListener('click', function () {
  showScreen('screen-results');
});


// ---------- start ----------

updateUnitBoxes();
