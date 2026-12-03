// ============================================================
// The data for the Gym Plan Builder.
//
// Two things live in this file:
//   ART       - the simple line drawings, one per movement
//   EXERCISES - every exercise the app can choose from
//
// This file holds no logic. It is only data, so it is easy to
// read and easy to add to. Loaded before script.js.
// ============================================================

// ---------- the drawings ----------
// Each one shows a MOVEMENT, not one exact exercise. A barbell
// squat and a goblet squat use the same picture, and the written
// steps explain the difference.
//
// stroke="currentColor" means a drawing takes the colour of the
// text around it, so it works on a dark page and on paper.

var ART = {

  // squat: the legs bend down towards the feet, and the body
  // drops with them. Both hip ends land on the same spot.
  "squat-barbell":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<g class="m m-squat" style="transform-origin:84px 122px">' +
    '<path d="M100 70 L82 94 L84 122"/></g>' +
    '<g class="m m-squat" style="transform-origin:116px 122px">' +
    '<path d="M100 70 L118 94 L116 122"/></g>' +
    '<g class="m m-down">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V70"/>' +
    '<path d="M100 42 L82 47 M100 42 L118 47"/>' +
    '<path d="M66 47 H134"/>' +
    '<circle cx="66" cy="47" r="8"/><circle cx="134" cy="47" r="8"/>' +
    '</g>' +
    '</svg>',

  "squat-bodyweight":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M58 124 H142"/>' +
    '<g class="m m-squat" style="transform-origin:84px 122px">' +
    '<path d="M100 70 L80 94 L84 122"/></g>' +
    '<g class="m m-squat" style="transform-origin:116px 122px">' +
    '<path d="M100 70 L120 94 L116 122"/></g>' +
    '<g class="m m-down">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V70"/>' +
    '<path d="M100 44 H132"/>' +
    '</g>' +
    '</svg>',

  // hinge: the top half turns around the hip, so the body stands
  // up and bends over again. The legs and the floor stay put.
  "hinge-barbell":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M52 118 H150"/>' +
    '<path d="M120 74 L126 108 M120 74 L108 108"/>' +
    '<g class="m m-tilt" style="transform-origin:120px 74px">' +
    '<circle cx="76" cy="46" r="10"/>' +
    '<path d="M84 54 L120 74"/>' +
    '<path d="M92 60 L92 108"/>' +
    '<path d="M74 112 H132"/>' +
    '<circle cx="74" cy="112" r="9"/><circle cx="132" cy="112" r="9"/>' +
    '</g>' +
    '</svg>',

  "hinge-bodyweight":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M34 122 H166"/>' +
    '<path d="M108 100 L134 74 L140 100"/>' +
    '<g class="m m-tilt" style="transform-origin:108px 100px">' +
    '<circle cx="52" cy="96" r="10"/>' +
    '<path d="M62 100 H108"/>' +
    '<path d="M62 100 L84 118 M62 100 L84 104"/>' +
    '</g>' +
    '</svg>',

  "lunge":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M52 122 H154"/>' +
    '<g class="m m-squat" style="transform-origin:74px 120px">' +
    '<path d="M100 72 L74 92 L74 120"/></g>' +
    '<g class="m m-squat" style="transform-origin:138px 120px">' +
    '<path d="M100 72 L132 96 L138 120"/></g>' +
    '<g class="m m-down">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V72"/>' +
    '<path d="M100 44 L78 60 M100 44 L122 60"/>' +
    '</g>' +
    '</svg>',

  "hip-thrust":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M40 60 H86 V112"/>' +
    '<path d="M70 118 H150"/>' +
    '<circle cx="132" cy="70" r="10"/>' +
    '<g class="m m-tilt" style="transform-origin:126px 78px">' +
    '<path d="M126 78 L96 92"/>' +
    '<path d="M96 92 L74 96 M96 92 L92 116"/>' +
    '</g>' +
    '</svg>',

  // calf raise: the whole body lifts up on the toes, floor stays put
  "calf-raise":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M84 124 H126"/>' +
    '<g class="m m-up">' +
    '<circle cx="100" cy="20" r="10"/>' +
    '<path d="M100 30 V74"/>' +
    '<path d="M100 42 L76 58 M100 42 L124 58"/>' +
    '<path d="M100 74 L92 108 L94 120 M100 74 L110 108 L112 120"/>' +
    '<path d="M64 112 H136"/>' +
    '</g>' +
    '</svg>',

  // press: the arms and the bar push away and come back.
  // The arm starts a little below the shoulder, so it stays
  // joined to the body at the top of the move.
  "press-flat":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M28 104 H172"/>' +
    '<path d="M44 104 V126 M156 104 V126"/>' +
    '<circle cx="66" cy="86" r="10"/>' +
    '<path d="M78 90 H146"/>' +
    '<g class="m m-up">' +
    '<path d="M96 100 V58 M126 100 V58"/>' +
    '<path d="M62 54 H152"/>' +
    '<circle cx="62" cy="54" r="8"/><circle cx="152" cy="54" r="8"/>' +
    '</g>' +
    '</svg>',

  "press-incline":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M30 122 L96 44"/>' +
    '<path d="M96 44 H150"/>' +
    '<circle cx="88" cy="58" r="10"/>' +
    '<path d="M96 66 L138 96"/>' +
    '<g class="m m-up">' +
    '<path d="M113 84 L108 40 M133 98 L128 54"/>' +
    '<path d="M92 34 H150"/>' +
    '<circle cx="92" cy="34" r="8"/><circle cx="150" cy="34" r="8"/>' +
    '</g>' +
    '</svg>',

  "press-overhead":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="52" r="10"/>' +
    '<path d="M100 62 V100"/>' +
    '<path d="M100 100 L88 122 M100 100 L112 122"/>' +
    '<path d="M72 126 H128"/>' +
    '<g class="m m-up">' +
    '<path d="M100 82 L82 48 M100 82 L118 48"/>' +
    '<path d="M64 40 H136"/>' +
    '<circle cx="64" cy="40" r="8"/><circle cx="136" cy="40" r="8"/>' +
    '</g>' +
    '</svg>',

  // push-up: the body lowers towards the floor, the arm and the
  // floor stay still, so the hand never goes through the ground.
  "push-up":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M40 118 H172"/>' +
    '<path d="M80 70 L74 112"/>' +
    '<g class="m m-down">' +
    '<circle cx="56" cy="72" r="10"/>' +
    '<path d="M66 78 L140 100"/>' +
    '<path d="M140 100 L146 116 M140 100 L136 116"/>' +
    '</g>' +
    '</svg>',

  "row-horizontal":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="72" cy="44" r="10"/>' +
    '<path d="M82 52 L118 74"/>' +
    '<path d="M118 74 L126 108 M118 74 L104 108"/>' +
    '<g class="m m-up">' +
    '<path d="M96 71 L94 96"/>' +
    '<path d="M66 98 H132"/>' +
    '<circle cx="66" cy="98" r="9"/><circle cx="132" cy="98" r="9"/>' +
    '</g>' +
    '</svg>',

  "pulldown-vertical":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="50" r="10"/>' +
    '<path d="M100 60 V96"/>' +
    '<path d="M100 96 L82 118 M100 96 L118 118"/>' +
    '<path d="M62 122 H138"/>' +
    '<g class="m m-down">' +
    '<path d="M100 72 L74 44 M100 72 L126 44"/>' +
    '<path d="M56 34 H144"/>' +
    '</g>' +
    '</svg>',

  // curl: the forearms turn up around the elbows and the bar
  // rises with them. Both elbows are the turning points.
  "curl":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V78"/>' +
    '<path d="M100 46 L74 62 M100 46 L126 62"/>' +
    '<g class="m m-lift"><path d="M84 90 H116"/></g>' +
    '<g class="m m-curl" style="transform-origin:74px 62px">' +
    '<path d="M74 62 L74 88"/></g>' +
    '<g class="m m-curr" style="transform-origin:126px 62px">' +
    '<path d="M126 62 L126 88"/></g>' +
    '<path d="M100 78 L88 104 L88 124 M100 78 L112 104 L112 124"/>' +
    '</svg>',

  "triceps-extension":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V78"/>' +
    '<path d="M100 44 L84 58"/>' +
    '<path d="M100 44 L120 62"/>' +
    '<path d="M60 30 V96"/>' +
    '<path d="M100 78 L88 104 L88 124 M100 78 L112 104 L112 124"/>' +
    '<g class="m m-tilt" style="transform-origin:120px 62px">' +
    '<path d="M120 62 L120 92"/>' +
    '</g>' +
    '</svg>',

  // the next three: each arm turns around its own shoulder.
  // The left arm goes one way, the right arm goes the other way.
  "raise-side":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="24" r="10"/>' +
    '<path d="M100 34 V80"/>' +
    '<g class="m m-tiltb" style="transform-origin:100px 46px">' +
    '<path d="M100 46 H52"/><path d="M52 46 V60"/>' +
    '<circle cx="52" cy="68" r="7"/>' +
    '</g>' +
    '<g class="m m-tilt" style="transform-origin:100px 46px">' +
    '<path d="M100 46 H148"/><path d="M148 46 V60"/>' +
    '<circle cx="148" cy="68" r="7"/>' +
    '</g>' +
    '<path d="M100 80 L88 106 L88 126 M100 80 L112 106 L112 126"/>' +
    '</svg>',

  "fly-rear":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="78" cy="50" r="10"/>' +
    '<path d="M88 58 L120 78"/>' +
    '<path d="M120 78 L126 110 M120 78 L108 110"/>' +
    '<g class="m m-tiltb" style="transform-origin:100px 66px">' +
    '<path d="M100 66 L62 76"/><circle cx="56" cy="78" r="7"/>' +
    '</g>' +
    '<g class="m m-tilt" style="transform-origin:100px 66px">' +
    '<path d="M100 66 L138 76"/><circle cx="144" cy="78" r="7"/>' +
    '</g>' +
    '</svg>',

  "fly-chest":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M28 104 H172"/>' +
    '<path d="M44 104 V126 M156 104 V126"/>' +
    '<circle cx="66" cy="86" r="10"/>' +
    '<path d="M78 90 H146"/>' +
    '<g class="m m-tiltb" style="transform-origin:100px 90px">' +
    '<path d="M100 90 L64 62"/><circle cx="60" cy="58" r="7"/>' +
    '</g>' +
    '<g class="m m-tilt" style="transform-origin:126px 90px">' +
    '<path d="M126 90 L162 62"/><circle cx="166" cy="58" r="7"/>' +
    '</g>' +
    '</svg>',

  // plank: a hold, so the body only breathes a little
  "plank-core":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M38 118 H176"/>' +
    '<g class="m m-hold">' +
    '<circle cx="52" cy="70" r="10"/>' +
    '<path d="M62 76 L146 88"/>' +
    '<path d="M74 80 L70 112"/>' +
    '<path d="M146 88 L152 114 M146 88 L140 114"/>' +
    '</g>' +
    '</svg>',

  // crunch: the top half curls up around the hips, the legs stay
  "crunch-core":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M30 106 H170"/>' +
    '<path d="M124 100 L150 92 L156 106"/>' +
    '<g class="m m-tilt" style="transform-origin:124px 100px">' +
    '<circle cx="72" cy="72" r="10"/>' +
    '<path d="M82 78 L124 100"/>' +
    '<path d="M100 84 L92 62 M100 84 L112 66"/>' +
    '</g>' +
    '</svg>'

};


// ---------- the exercises ----------
// equipment: "gym" (barbells, machines, cables), "dumbbell", or
//            "none" (bodyweight). A gym user can also do the other two.
// minLevel:  1 beginner, 2 intermediate, 3 advanced.
// compound:  true for the big multi-muscle moves. It decides the
//            sets, reps and rest, and it keeps them first in a day.

var EXERCISES = [

  // ===== chest, pushing away from you =====
  {
    id: "bb-bench-press", name: "Barbell Bench Press", muscleGroup: "Chest",
    slots: ["push-horizontal"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "press-flat",
    steps: [
      "Lie on the bench with your eyes under the bar and your feet flat on the floor.",
      "Grip the bar a little wider than your shoulders and squeeze your shoulder blades together.",
      "Lift the bar off the rack, bring it down to the middle of your chest, then push it back up."
    ],
    tips: [
      "Keep your wrists straight, not bent back.",
      "Touch your chest lightly, then push. Do not bounce."
    ],
    mistakes: ["Letting the bar drift up towards your neck.", "Lifting your hips off the bench."]
  },
  {
    id: "db-bench-press", name: "Dumbbell Bench Press", muscleGroup: "Chest",
    slots: ["push-horizontal"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: false, art: "press-flat",
    steps: [
      "Sit on the bench with a dumbbell on each thigh.",
      "Lie back and bring the dumbbells to your chest, one at a time.",
      "Press them straight up until your arms are almost straight, then lower slowly."
    ],
    tips: ["Keep the dumbbells over your elbows, not spread wide.", "Lower for about 2 seconds."],
    mistakes: ["Letting the dumbbells knock together at the top."]
  },
  {
    id: "incline-db-press", name: "Incline Dumbbell Press", muscleGroup: "Chest",
    slots: ["push-horizontal"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: false, art: "press-incline",
    steps: [
      "Set the bench to about 30 degrees.",
      "Hold a dumbbell in each hand at the top of your chest.",
      "Press up and slightly together, then lower under control."
    ],
    tips: ["A small angle is enough. Steep benches turn it into a shoulder press."],
    mistakes: ["Setting the bench too steep."]
  },
  {
    id: "push-up", name: "Push-Up", muscleGroup: "Chest",
    slots: ["push-horizontal"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "push-up",
    steps: [
      "Put your hands on the floor a little wider than your shoulders.",
      "Make a straight line from your head to your heels.",
      "Lower your chest towards the floor, then push back up."
    ],
    tips: [
      "Too hard? Put your hands on a table or a step instead of the floor.",
      "Keep your bottom down and your tummy tight."
    ],
    mistakes: ["Letting your hips sag.", "Flaring your elbows out to 90 degrees."]
  },
  {
    id: "incline-push-up", name: "Incline Push-Up", muscleGroup: "Chest",
    slots: ["push-horizontal"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "push-up",
    steps: [
      "Put your hands on a table, a bench or a step.",
      "Make a straight line from your head to your heels.",
      "Lower your chest to the edge, then push back up."
    ],
    tips: ["The higher the surface, the easier it is. Start high and work lower."],
    mistakes: ["Letting your hips sag."]
  },
  {
    id: "machine-chest-press", name: "Machine Chest Press", muscleGroup: "Chest",
    slots: ["push-horizontal"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "press-flat",
    steps: [
      "Sit with your back flat on the pad and the handles at chest height.",
      "Push the handles away until your arms are almost straight.",
      "Come back slowly until you feel a stretch in your chest."
    ],
    tips: ["Set the seat so the handles line up with the middle of your chest."],
    mistakes: ["Letting the weight slam back down."]
  },
  {
    id: "cable-fly", name: "Cable Fly", muscleGroup: "Chest",
    slots: ["chest-iso"], equipment: "gym", minLevel: 2, compound: false,
    unilateral: false, art: "fly-chest",
    steps: [
      "Stand in the middle of the cable machine with one handle in each hand.",
      "Keep a small bend in your elbows and step forward.",
      "Bring your hands together in front of your chest, then open slowly."
    ],
    tips: ["Think about hugging a tree, not pressing."],
    mistakes: ["Using too much weight and turning it into a press."]
  },
  {
    id: "pec-deck", name: "Machine Chest Fly", muscleGroup: "Chest",
    slots: ["chest-iso"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "fly-chest",
    steps: [
      "Sit with your back flat on the pad and your forearms on the arm pads.",
      "Bring the pads together in front of your chest.",
      "Open your arms slowly until you feel a stretch, then repeat."
    ],
    tips: ["Set the seat so the pads are level with your chest."],
    mistakes: ["Letting the pads snap back open."]
  },
  {
    id: "db-fly", name: "Dumbbell Fly", muscleGroup: "Chest",
    slots: ["chest-iso"], equipment: "dumbbell", minLevel: 2, compound: false,
    unilateral: false, art: "fly-chest",
    steps: [
      "Lie on a flat bench with a dumbbell in each hand above your chest.",
      "Keep a small bend in your elbows and open your arms out to the sides.",
      "Stop when your arms are level with the bench, then bring them back together."
    ],
    tips: ["Go light. This one is about the stretch, not the weight."],
    mistakes: ["Going too heavy and hurting the shoulder."]
  },

  // ===== shoulders, pressing overhead =====
  {
    id: "overhead-press", name: "Barbell Overhead Press", muscleGroup: "Shoulders",
    slots: ["push-vertical"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "press-overhead",
    steps: [
      "Stand with the bar at your collarbone, hands just outside your shoulders.",
      "Squeeze your tummy and your bottom so your body is one solid block.",
      "Push the bar straight up past your face, then lower it back to your collarbone."
    ],
    tips: ["Move your head back a little as the bar goes up.", "Do not lean back."],
    mistakes: ["Arching your lower back.", "Pressing the bar out in front of you."]
  },
  {
    id: "db-shoulder-press", name: "Dumbbell Shoulder Press", muscleGroup: "Shoulders",
    slots: ["push-vertical"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: false, art: "press-overhead",
    steps: [
      "Sit or stand with a dumbbell in each hand at shoulder height.",
      "Press them up until your arms are almost straight.",
      "Lower them back to shoulder height under control."
    ],
    tips: ["Keep your ribs down and your tummy tight."],
    mistakes: ["Leaning back so it becomes a chest press."]
  },
  {
    id: "arnold-press", name: "Arnold Press", muscleGroup: "Shoulders",
    slots: ["push-vertical"], equipment: "dumbbell", minLevel: 3, compound: true,
    unilateral: false, art: "press-overhead",
    steps: [
      "Start with the dumbbells in front of your chest, palms facing you.",
      "Turn your hands out as you press the dumbbells up.",
      "Reverse the turn on the way down."
    ],
    tips: ["Use a lighter weight than your normal shoulder press."],
    mistakes: ["Twisting too fast."]
  },
  {
    id: "machine-shoulder-press", name: "Machine Shoulder Press", muscleGroup: "Shoulders",
    slots: ["push-vertical"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "press-overhead",
    steps: [
      "Sit with your back on the pad and the handles at shoulder height.",
      "Press the handles up until your arms are almost straight.",
      "Come back down slowly."
    ],
    tips: ["Keep your back against the pad the whole time."],
    mistakes: ["Letting the seat sit too low."]
  },
  {
    id: "pike-push-up", name: "Pike Push-Up", muscleGroup: "Shoulders",
    slots: ["push-vertical"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "press-overhead",
    steps: [
      "Start in a push-up position, then walk your feet in and lift your hips high.",
      "Your body should look like an upside-down V.",
      "Lower the top of your head towards the floor, then push back up."
    ],
    tips: ["The higher your hips, the more this works your shoulders."],
    mistakes: ["Letting your hips drop so it becomes a normal push-up."]
  },

  // ===== the side of the shoulder =====
  {
    id: "lateral-raise", name: "Dumbbell Lateral Raise", muscleGroup: "Shoulders",
    slots: ["side-delt"], equipment: "dumbbell", minLevel: 1, compound: false,
    unilateral: false, art: "raise-side",
    steps: [
      "Stand with a light dumbbell in each hand by your sides.",
      "Keep a small bend in your elbows and lift your arms out to the sides.",
      "Stop when your hands are level with your shoulders, then lower slowly."
    ],
    tips: ["Lead with your elbows, not your hands.", "Go light and keep it smooth."],
    mistakes: ["Swinging the weights up with your body."]
  },
  {
    id: "cable-lateral-raise", name: "Cable Lateral Raise", muscleGroup: "Shoulders",
    slots: ["side-delt"], equipment: "gym", minLevel: 2, compound: false,
    unilateral: true, art: "raise-side",
    steps: [
      "Stand side-on to a low cable with the handle in the outside hand.",
      "Lift your arm out to the side until your hand is level with your shoulder.",
      "Lower it slowly and finish all your reps, then swap sides."
    ],
    tips: ["The cable keeps the weight on your shoulder the whole way."],
    mistakes: ["Standing too far from the machine."]
  },
  {
    id: "machine-lateral-raise", name: "Machine Lateral Raise", muscleGroup: "Shoulders",
    slots: ["side-delt"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "raise-side",
    steps: [
      "Sit with your back on the pad and your arms on the side pads.",
      "Push the pads up with your elbows until they are level with your shoulders.",
      "Lower slowly."
    ],
    tips: ["Keep your back on the pad and let your shoulders do the work."],
    mistakes: ["Using your legs to bounce the weight up."]
  },

  // ===== back, pulling down =====
  {
    id: "lat-pulldown", name: "Lat Pulldown", muscleGroup: "Back",
    slots: ["pull-vertical"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "pulldown-vertical",
    steps: [
      "Sit with your thighs under the pads and grip the bar wide.",
      "Pull the bar down to the top of your chest.",
      "Let the bar go back up slowly until your arms are straight."
    ],
    tips: ["Think about pulling your elbows down to your pockets.", "Keep your chest up."],
    mistakes: ["Leaning way back and using your body weight."]
  },
  {
    id: "pull-up", name: "Pull-Up", muscleGroup: "Back",
    slots: ["pull-vertical"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "pulldown-vertical",
    steps: [
      "Hang from the bar with your hands a little wider than your shoulders.",
      "Pull yourself up until your chin is over the bar.",
      "Lower yourself all the way down under control."
    ],
    tips: [
      "Too hard? Use the assisted machine, or jump up and lower yourself slowly.",
      "Keep your shoulders pulled down away from your ears."
    ],
    mistakes: ["Kicking your legs to get up.", "Only going halfway down."]
  },
  {
    id: "assisted-pull-up", name: "Assisted Pull-Up", muscleGroup: "Back",
    slots: ["pull-vertical"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "pulldown-vertical",
    steps: [
      "Kneel on the pad of the assisted machine and grip the bar.",
      "Pull yourself up until your chin is over the bar.",
      "Lower yourself slowly. Use less help each week."
    ],
    tips: ["The more weight you set on the machine, the easier it is."],
    mistakes: ["Rushing down instead of lowering slowly."]
  },
  {
    id: "chin-up", name: "Chin-Up", muscleGroup: "Back",
    slots: ["pull-vertical", "biceps"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "pulldown-vertical",
    steps: [
      "Hang from the bar with your palms facing you, hands shoulder width.",
      "Pull yourself up until your chin is over the bar.",
      "Lower yourself all the way down."
    ],
    tips: ["Palms facing you makes it a little easier than a pull-up."],
    mistakes: ["Swinging your body to get up."]
  },

  // ===== back, pulling towards you =====
  {
    id: "db-row", name: "One-Arm Dumbbell Row", muscleGroup: "Back",
    slots: ["pull-horizontal"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: true, art: "row-horizontal",
    steps: [
      "Put one knee and one hand on a bench and hold a dumbbell in the other hand.",
      "Let the dumbbell hang, then pull it up towards your hip.",
      "Lower it slowly. Finish all your reps, then swap sides."
    ],
    tips: ["Keep your back flat like a table.", "Pull with your elbow, not your hand."],
    mistakes: ["Twisting your body to lift the weight."]
  },
  {
    id: "chest-supported-db-row", name: "Chest-Supported Dumbbell Row", muscleGroup: "Back",
    slots: ["pull-horizontal"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: false, art: "row-horizontal",
    steps: [
      "Lie face down on an incline bench with a dumbbell in each hand.",
      "Let your arms hang straight down.",
      "Pull the dumbbells up to your ribs, then lower them slowly."
    ],
    tips: ["Your chest stays on the bench the whole time.", "This one is kind to your lower back."],
    mistakes: ["Lifting your chest off the bench to help."]
  },
  {
    id: "seated-cable-row", name: "Seated Cable Row", muscleGroup: "Back",
    slots: ["pull-horizontal"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "row-horizontal",
    steps: [
      "Sit with your feet on the platform and hold the handle.",
      "Sit up tall, then pull the handle to your belly button.",
      "Let it go back out slowly without rounding your back."
    ],
    tips: ["Squeeze your shoulder blades together at the end."],
    mistakes: ["Rocking back and forwards like a rowing boat."]
  },
  {
    id: "barbell-row", name: "Barbell Bent-Over Row", muscleGroup: "Back",
    slots: ["pull-horizontal"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "row-horizontal",
    steps: [
      "Stand with your feet hip width and hold the bar with your hands just outside your knees.",
      "Bend your knees a little and lean forward until your chest is almost flat.",
      "Pull the bar to your belly button, then lower it slowly."
    ],
    tips: ["Keep your back straight the whole time.", "Do not stand up as you pull."],
    mistakes: ["Rounding your lower back.", "Using a weight you cannot control."]
  },
  {
    id: "db-pullover", name: "Dumbbell Pullover", muscleGroup: "Back",
    slots: ["pull-vertical"], equipment: "dumbbell", minLevel: 2, compound: true,
    unilateral: false, art: "pulldown-vertical",
    steps: [
      "Lie on a bench holding one dumbbell over your chest with both hands.",
      "Keep a small bend in your elbows and lower the dumbbell back over your head.",
      "Stop when you feel a stretch, then pull it back over your chest."
    ],
    tips: ["Go light and move slowly.", "Keep your ribs down, do not arch your back."],
    mistakes: ["Using a heavy weight and arching your back."]
  },
  {
    id: "inverted-row", name: "Inverted Row", muscleGroup: "Back",
    slots: ["pull-horizontal"], equipment: "none", minLevel: 2, compound: true,
    unilateral: false, art: "row-horizontal",
    steps: [
      "Lie under a sturdy table and grab the edge with both hands.",
      "Keep your body straight and pull your chest up to the table edge.",
      "Lower yourself slowly."
    ],
    tips: ["Bend your knees to make it easier.", "The higher the bar, the easier it is."],
    mistakes: ["Letting your hips drop."]
  },
  {
    id: "towel-row", name: "Towel Row", muscleGroup: "Back",
    slots: ["pull-horizontal"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "row-horizontal",
    steps: [
      "Loop a towel around a sturdy door handle or a strong post.",
      "Hold both ends and lean back with straight arms.",
      "Pull yourself back up towards the door, squeezing your shoulder blades."
    ],
    tips: ["The more you lean back, the harder it is."],
    mistakes: ["Using a door that is not locked or not strong."]
  },

  // ===== the back of the shoulder =====
  {
    id: "face-pull", name: "Face Pull", muscleGroup: "Back",
    slots: ["rear-delt"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "fly-rear",
    steps: [
      "Set a cable at about face height and hold the rope with both hands.",
      "Pull the rope towards your face, hands out wide.",
      "Squeeze, then let it go back slowly."
    ],
    tips: ["Pull to your eyebrows, not your chest.", "Go light and keep it smooth."],
    mistakes: ["Using too much weight and leaning back."]
  },
  {
    id: "reverse-fly", name: "Dumbbell Reverse Fly", muscleGroup: "Back",
    slots: ["rear-delt"], equipment: "dumbbell", minLevel: 1, compound: false,
    unilateral: false, art: "fly-rear",
    steps: [
      "Hold a light dumbbell in each hand and lean forward with a flat back.",
      "Let the dumbbells hang, then lift your arms out to the sides.",
      "Stop at shoulder height, then lower slowly."
    ],
    tips: ["Go light. This is a small muscle."],
    mistakes: ["Standing up as you lift."]
  },
  {
    id: "prone-y-raise", name: "Prone Y Raise", muscleGroup: "Back",
    slots: ["rear-delt"], equipment: "none", minLevel: 1, compound: false,
    unilateral: false, art: "fly-rear",
    steps: [
      "Lie face down on the floor with your arms stretched out in a Y shape.",
      "Lift your arms off the floor as high as you can.",
      "Hold for a second, then lower them slowly."
    ],
    tips: ["Keep your neck relaxed and look at the floor."],
    mistakes: ["Lifting your head and chest off the floor."]
  },
  {
    id: "reverse-snow-angel", name: "Reverse Snow Angel", muscleGroup: "Back",
    slots: ["rear-delt"], equipment: "none", minLevel: 1, compound: false,
    unilateral: false, art: "fly-rear",
    steps: [
      "Lie face down with your arms by your sides, palms down.",
      "Lift your arms off the floor and sweep them up over your head.",
      "Sweep them back down to your sides. Keep them off the floor the whole time."
    ],
    tips: ["Small, slow movements. Do not lift your head."],
    mistakes: ["Lifting your chest off the floor."]
  },

  // ===== biceps, bending the elbow =====
  {
    id: "db-curl", name: "Dumbbell Curl", muscleGroup: "Biceps",
    slots: ["biceps"], equipment: "dumbbell", minLevel: 1, compound: false,
    unilateral: false, art: "curl",
    steps: [
      "Stand tall with a dumbbell in each hand, arms straight down, palms facing forward.",
      "Curl the dumbbells up towards your shoulders.",
      "Lower them slowly all the way down."
    ],
    tips: ["Keep your elbows close to your sides.", "Do not swing your body."],
    mistakes: ["Rocking back to lift the weight."]
  },
  {
    id: "barbell-curl", name: "Barbell Curl", muscleGroup: "Biceps",
    slots: ["biceps"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "curl",
    steps: [
      "Stand with the bar in your hands, palms facing forward, arms straight.",
      "Curl the bar up to your chest.",
      "Lower it slowly until your arms are straight again."
    ],
    tips: ["Keep your elbows still, like they are pinned to your sides."],
    mistakes: ["Leaning back and swinging the bar up."]
  },
  {
    id: "hammer-curl", name: "Hammer Curl", muscleGroup: "Biceps",
    slots: ["biceps"], equipment: "dumbbell", minLevel: 1, compound: false,
    unilateral: false, art: "curl",
    steps: [
      "Hold a dumbbell in each hand with your palms facing your body.",
      "Curl them up towards your shoulders without turning your wrists.",
      "Lower slowly."
    ],
    tips: ["This grip is easier on the elbow than a normal curl."],
    mistakes: ["Letting the dumbbells drop fast."]
  },
  {
    id: "cable-curl", name: "Cable Curl", muscleGroup: "Biceps",
    slots: ["biceps"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "curl",
    steps: [
      "Stand in front of a low cable and hold the bar with your palms facing up.",
      "Curl the bar up towards your chest.",
      "Let it go back down slowly."
    ],
    tips: ["The cable keeps the weight on your arm the whole way."],
    mistakes: ["Standing too close and letting the weight rest."]
  },
  {
    id: "self-curl", name: "Self-Resistance Curl", muscleGroup: "Biceps",
    slots: ["biceps"], equipment: "none", minLevel: 1, compound: false,
    unilateral: true, art: "curl",
    steps: [
      "Put one hand under the other, palm to palm.",
      "Push down with the top hand while you curl the bottom hand up.",
      "Fight it the whole way, then swap hands."
    ],
    tips: ["Push down as hard as you can. Your own arm is the weight."],
    mistakes: ["Going too fast to feel it."]
  },

  // ===== triceps, straightening the elbow =====
  {
    id: "cable-pushdown", name: "Cable Triceps Pushdown", muscleGroup: "Triceps",
    slots: ["triceps"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "triceps-extension",
    steps: [
      "Stand at a high cable and hold the bar with your palms facing down.",
      "Keep your elbows at your sides and push the bar down until your arms are straight.",
      "Let the bar come back up slowly."
    ],
    tips: ["Only your forearms move. Your elbows stay still."],
    mistakes: ["Leaning over the bar and pushing with your body."]
  },
  {
    id: "overhead-db-extension", name: "Overhead Dumbbell Extension", muscleGroup: "Triceps",
    slots: ["triceps"], equipment: "dumbbell", minLevel: 1, compound: false,
    unilateral: false, art: "triceps-extension",
    steps: [
      "Hold one dumbbell with both hands above your head.",
      "Lower it behind your head by bending your elbows.",
      "Push it back up until your arms are straight."
    ],
    tips: ["Keep your elbows pointing forward, not out wide."],
    mistakes: ["Arching your back.", "Letting your elbows flare out."]
  },
  {
    id: "skull-crusher", name: "Skull Crusher", muscleGroup: "Triceps",
    slots: ["triceps"], equipment: "gym", minLevel: 2, compound: false,
    unilateral: false, art: "triceps-extension",
    steps: [
      "Lie on a bench holding a bar above your chest with your arms straight.",
      "Bend your elbows and lower the bar towards your forehead.",
      "Push it back up until your arms are straight."
    ],
    tips: ["Keep your upper arms still and only move from the elbow."],
    mistakes: ["Going too heavy. Start light."]
  },
  {
    id: "bench-dip", name: "Bench Dip", muscleGroup: "Triceps",
    slots: ["triceps"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "triceps-extension",
    steps: [
      "Sit on a bench or a sturdy chair and put your hands next to your hips.",
      "Slide your bottom off the bench, holding your weight on your hands.",
      "Bend your elbows to lower yourself, then push back up."
    ],
    tips: ["Keep your back close to the bench.", "Bend your knees to make it easier."],
    mistakes: ["Going too deep and hurting the shoulder."]
  },
  {
    id: "diamond-push-up", name: "Diamond Push-Up", muscleGroup: "Triceps",
    slots: ["triceps"], equipment: "none", minLevel: 2, compound: true,
    unilateral: false, art: "push-up",
    steps: [
      "Get into a push-up position and bring your hands together under your chest.",
      "Make a straight line from head to heels.",
      "Lower your chest to your hands, then push back up."
    ],
    tips: ["Keep your elbows close to your body.", "Do it on your knees if it is too hard."],
    mistakes: ["Letting your hips sag."]
  },

  // ===== quads, the front of the legs =====
  {
    id: "goblet-squat", name: "Goblet Squat", muscleGroup: "Legs",
    slots: ["squat"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: false, art: "squat-bodyweight",
    steps: [
      "Hold one dumbbell upright against your chest with both hands.",
      "Stand with your feet a little wider than your hips.",
      "Sit down between your feet, then stand back up."
    ],
    tips: ["Keep your chest up and your heels on the floor.", "Go as low as you can control."],
    mistakes: ["Letting your knees fall inwards."]
  },
  {
    id: "back-squat", name: "Barbell Back Squat", muscleGroup: "Legs",
    slots: ["squat"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "squat-barbell",
    steps: [
      "Rest the bar on your upper back, not on your neck.",
      "Stand with your feet a little wider than your hips, toes turned out slightly.",
      "Sit down and back, then push the floor away to stand up."
    ],
    tips: [
      "Keep your whole foot on the floor.",
      "Use the safety bars in the rack while you learn."
    ],
    mistakes: ["Letting your knees fall in.", "Letting your heels lift off the floor."]
  },
  {
    id: "leg-press", name: "Leg Press", muscleGroup: "Legs",
    slots: ["squat"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "squat-bodyweight",
    steps: [
      "Sit in the machine with your feet flat on the platform, shoulder width apart.",
      "Push the platform away until your legs are almost straight.",
      "Lower it slowly until your knees are bent about 90 degrees."
    ],
    tips: ["Do not lock your knees at the top.", "Keep your bottom on the seat."],
    mistakes: ["Going so deep your lower back lifts off the seat."]
  },
  {
    id: "bodyweight-squat", name: "Bodyweight Squat", muscleGroup: "Legs",
    slots: ["squat"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "squat-bodyweight",
    steps: [
      "Stand with your feet a little wider than your hips.",
      "Push your hips back and bend your knees, like sitting into a chair.",
      "Stand back up and squeeze your bottom at the top."
    ],
    tips: ["Keep your chest up and your heels down.", "Hold a chair for balance if you need to."],
    mistakes: ["Letting your knees fall inwards."]
  },
  {
    id: "leg-extension", name: "Leg Extension", muscleGroup: "Legs",
    slots: ["squat"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "squat-bodyweight",
    steps: [
      "Sit in the machine with the pad on your shins, just above your feet.",
      "Straighten your legs until they are almost straight.",
      "Lower slowly."
    ],
    tips: ["Pause for a second at the top."],
    mistakes: ["Kicking the weight up with speed."]
  },
  {
    id: "wall-sit", name: "Wall Sit", muscleGroup: "Legs",
    slots: ["squat"], equipment: "none", minLevel: 1, compound: false,
    unilateral: false, art: "squat-bodyweight",
    steps: [
      "Stand with your back against a wall and walk your feet out.",
      "Slide down until your knees are bent about 90 degrees.",
      "Hold that position and breathe."
    ],
    tips: ["Keep your knees over your ankles, not past your toes."],
    mistakes: ["Resting your hands on your thighs."]
  },

  // ===== hamstrings and glutes, bending at the hips =====
  {
    id: "db-rdl", name: "Dumbbell Romanian Deadlift", muscleGroup: "Hamstrings",
    slots: ["hinge"], equipment: "dumbbell", minLevel: 1, compound: true,
    unilateral: false, art: "hinge-barbell",
    steps: [
      "Stand tall with a dumbbell in each hand in front of your thighs.",
      "Keep your legs almost straight and push your hips back.",
      "Lower the weights down your legs, then squeeze your bottom to stand up."
    ],
    tips: ["Keep your back flat.", "You should feel a stretch at the back of your legs."],
    mistakes: ["Bending your knees too much so it becomes a squat."]
  },
  {
    id: "romanian-deadlift", name: "Romanian Deadlift", muscleGroup: "Hamstrings",
    slots: ["hinge"], equipment: "gym", minLevel: 2, compound: true,
    unilateral: false, art: "hinge-barbell",
    steps: [
      "Stand with the bar in your hands in front of your thighs.",
      "Keep your legs almost straight and push your hips back.",
      "Lower the bar down your legs, then squeeze your bottom to stand up."
    ],
    tips: ["Keep the bar close to your legs the whole way."],
    mistakes: ["Rounding your lower back."]
  },
  {
    id: "deadlift", name: "Barbell Deadlift", muscleGroup: "Hamstrings",
    slots: ["hinge"], equipment: "gym", minLevel: 3, compound: true,
    unilateral: false, art: "hinge-barbell",
    caution: "Learn this one with a coach or an experienced friend first.",
    steps: [
      "Stand with the bar over the middle of your feet.",
      "Bend down and grip the bar just outside your legs, back flat.",
      "Push the floor away and stand up, keeping the bar close to your legs."
    ],
    tips: ["Keep your back flat and your chest up.", "Do not jerk the bar off the floor."],
    mistakes: ["Rounding your back.", "Starting with a weight that is too heavy."]
  },
  {
    id: "single-leg-rdl", name: "Single-Leg Dumbbell RDL", muscleGroup: "Hamstrings",
    slots: ["hinge"], equipment: "dumbbell", minLevel: 2, compound: true,
    unilateral: true, art: "hinge-barbell",
    steps: [
      "Stand on one leg holding a dumbbell in the opposite hand.",
      "Push your hips back and lower the dumbbell towards the floor.",
      "Stand back up. Finish your reps, then swap sides."
    ],
    tips: ["Keep your hips level, not twisting.", "Touch a wall with your free hand for balance."],
    mistakes: ["Letting the hip of the free leg drop."]
  },
  {
    id: "good-morning", name: "Good Morning", muscleGroup: "Hamstrings",
    slots: ["hinge"], equipment: "gym", minLevel: 3, compound: true,
    unilateral: false, art: "hinge-barbell",
    caution: "Start very light. This one loads your lower back.",
    steps: [
      "Rest a light bar on your upper back, like a squat.",
      "Keep your legs slightly bent and push your hips back.",
      "Lean forward until your chest is almost flat, then stand up."
    ],
    tips: ["Keep your back flat the whole time.", "Start with just the empty bar."],
    mistakes: ["Using too much weight.", "Rounding your back."]
  },
  {
    id: "leg-curl", name: "Lying Leg Curl", muscleGroup: "Hamstrings",
    slots: ["hinge"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "hinge-bodyweight",
    steps: [
      "Lie face down on the machine with the pad behind your ankles.",
      "Curl your heels up towards your bottom.",
      "Lower slowly."
    ],
    tips: ["Keep your hips down on the bench."],
    mistakes: ["Lifting your hips to help the weight up."]
  },
  {
    id: "glute-bridge", name: "Glute Bridge", muscleGroup: "Glutes",
    slots: ["hinge"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "hinge-bodyweight",
    steps: [
      "Lie on your back with your knees bent and your feet flat on the floor.",
      "Push through your heels and lift your hips off the floor.",
      "Squeeze your bottom at the top, then lower slowly."
    ],
    tips: ["Push your hips up, not your lower back.", "Do it on one leg to make it harder."],
    mistakes: ["Arching your lower back instead of using your bottom."]
  },
  {
    id: "superman", name: "Superman", muscleGroup: "Back",
    slots: ["hinge"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "hinge-bodyweight",
    steps: [
      "Lie face down with your arms stretched out in front of you.",
      "Lift your arms, chest and legs off the floor at the same time.",
      "Hold for a second, then lower everything slowly."
    ],
    tips: ["Keep your neck relaxed and look at the floor.", "Do not force it. A small lift is enough."],
    mistakes: ["Jerking up too fast."]
  },

  // ===== lunges, one leg at a time =====
  {
    id: "walking-lunge", name: "Walking Lunge", muscleGroup: "Legs",
    slots: ["lunge"], equipment: "none", minLevel: 1, compound: true,
    unilateral: true, art: "lunge",
    steps: [
      "Stand tall with your hands on your hips or a dumbbell in each hand.",
      "Step forward and lower until both knees are bent about 90 degrees.",
      "Push off the front foot and step through with the other leg."
    ],
    tips: ["Keep your chest up.", "Take a big enough step so your knee stays over your ankle."],
    mistakes: ["Letting the front knee travel far past the toes."]
  },
  {
    id: "reverse-lunge", name: "Reverse Lunge", muscleGroup: "Legs",
    slots: ["lunge"], equipment: "none", minLevel: 1, compound: true,
    unilateral: true, art: "lunge",
    steps: [
      "Stand tall with your feet hip width apart.",
      "Step one foot backwards and lower until both knees are bent about 90 degrees.",
      "Push through the front foot to stand back up."
    ],
    tips: ["Stepping back is easier on the knees than stepping forward."],
    mistakes: ["Leaning forward as you step back."]
  },
  {
    id: "bulgarian-split-squat", name: "Bulgarian Split Squat", muscleGroup: "Legs",
    slots: ["lunge"], equipment: "none", minLevel: 2, compound: true,
    unilateral: true, art: "lunge",
    steps: [
      "Stand about one big step in front of a bench and put the top of one foot on it.",
      "Lower yourself straight down until your front knee is bent about 90 degrees.",
      "Push back up through the front foot. Finish your reps, then swap legs."
    ],
    tips: ["Hold something for balance while you learn.", "Keep most of your weight on the front foot."],
    mistakes: ["Standing too close to the bench."]
  },
  {
    id: "step-up", name: "Step-Up", muscleGroup: "Legs",
    slots: ["lunge"], equipment: "none", minLevel: 1, compound: true,
    unilateral: true, art: "lunge",
    steps: [
      "Stand in front of a bench or a sturdy step.",
      "Put one whole foot on the step and push up through that leg.",
      "Step back down slowly. Finish your reps, then swap legs."
    ],
    tips: ["Do not push off the bottom leg.", "Use a lower step if you wobble."],
    mistakes: ["Bouncing off the back foot."]
  },

  // ===== calves =====
  {
    id: "standing-calf-raise", name: "Standing Calf Raise", muscleGroup: "Calves",
    slots: ["calves"], equipment: "gym", minLevel: 1, compound: false,
    unilateral: false, art: "calf-raise",
    steps: [
      "Stand on the machine with the balls of your feet on the platform.",
      "Push up as high as you can onto your toes.",
      "Lower your heels slowly until you feel a stretch."
    ],
    tips: ["Pause for a second at the top.", "Go all the way up and all the way down."],
    mistakes: ["Bouncing up and down quickly."]
  },
  {
    id: "db-calf-raise", name: "Dumbbell Calf Raise", muscleGroup: "Calves",
    slots: ["calves"], equipment: "dumbbell", minLevel: 1, compound: false,
    unilateral: false, art: "calf-raise",
    steps: [
      "Hold a dumbbell in each hand and stand with the balls of your feet on a step.",
      "Push up as high as you can onto your toes.",
      "Lower your heels slowly below the step."
    ],
    tips: ["Hold something with your free hand to stay steady."],
    mistakes: ["Going too fast to feel the stretch."]
  },
  {
    id: "bodyweight-calf-raise", name: "Calf Raise", muscleGroup: "Calves",
    slots: ["calves"], equipment: "none", minLevel: 1, compound: false,
    unilateral: false, art: "calf-raise",
    steps: [
      "Stand with the balls of your feet on the edge of a step.",
      "Push up as high as you can onto your toes.",
      "Lower your heels slowly below the step."
    ],
    tips: ["Hold a wall or a rail with one hand.", "Do one leg at a time to make it harder."],
    mistakes: ["Only moving a little bit."]
  },

  // ===== the middle of the body =====
  {
    id: "plank", name: "Plank", muscleGroup: "Core",
    slots: ["core"], equipment: "none", minLevel: 1, compound: false,
    unilateral: false, art: "plank-core",
    steps: [
      "Lie face down, then lift up onto your forearms and your toes.",
      "Make a straight line from your head to your heels.",
      "Hold and breathe. Squeeze your tummy and your bottom."
    ],
    tips: ["Hold for time, not for reps.", "Stop when your hips start to drop."],
    mistakes: ["Letting your hips sag or stick up."]
  },
  {
    id: "dead-bug", name: "Dead Bug", muscleGroup: "Core",
    slots: ["core"], equipment: "none", minLevel: 1, compound: false,
    unilateral: true, art: "plank-core",
    steps: [
      "Lie on your back with your arms straight up and your knees bent over your hips.",
      "Slowly lower one arm and the opposite leg towards the floor.",
      "Bring them back and swap sides. That is one rep."
    ],
    tips: ["Keep your lower back flat on the floor the whole time."],
    mistakes: ["Letting your back arch off the floor."]
  },
  {
    id: "bird-dog", name: "Bird Dog", muscleGroup: "Core",
    slots: ["core"], equipment: "none", minLevel: 1, compound: false,
    unilateral: true, art: "plank-core",
    steps: [
      "Kneel on all fours with a flat back.",
      "Stretch one arm forward and the opposite leg back at the same time.",
      "Hold for a second, come back, then swap sides."
    ],
    tips: ["Keep your hips level, like you are balancing a cup on your back."],
    mistakes: ["Lifting the leg too high and twisting your hips."]
  },
  {
    id: "side-plank", name: "Side Plank", muscleGroup: "Core",
    slots: ["core"], equipment: "none", minLevel: 2, compound: false,
    unilateral: true, art: "plank-core",
    steps: [
      "Lie on one side and lift up onto your forearm and the side of your foot.",
      "Make a straight line from head to heels.",
      "Hold, then swap sides."
    ],
    tips: ["Drop to your knee if it is too hard."],
    mistakes: ["Letting your hips drop towards the floor."]
  },
  {
    id: "bicycle-crunch", name: "Bicycle Crunch", muscleGroup: "Core",
    slots: ["core"], equipment: "none", minLevel: 1, compound: false,
    unilateral: true, art: "crunch-core",
    steps: [
      "Lie on your back with your hands lightly behind your head.",
      "Bring one elbow towards the opposite knee while the other leg stretches out.",
      "Swap sides in a slow pedalling motion."
    ],
    tips: ["Slow is better than fast.", "Do not pull on your neck."],
    mistakes: ["Yanking your head with your hands."]
  },
  {
    id: "hanging-leg-raise", name: "Hanging Leg Raise", muscleGroup: "Core",
    slots: ["core"], equipment: "gym", minLevel: 3, compound: false,
    unilateral: false, art: "crunch-core",
    steps: [
      "Hang from a bar with straight arms.",
      "Lift your knees up towards your chest.",
      "Lower them slowly without swinging."
    ],
    tips: ["Bend your knees to make it easier.", "Do not swing."],
    mistakes: ["Using momentum to swing your legs up."]
  },
  {
    id: "cable-crunch", name: "Cable Crunch", muscleGroup: "Core",
    slots: ["core"], equipment: "gym", minLevel: 2, compound: false,
    unilateral: false, art: "crunch-core",
    steps: [
      "Kneel in front of a high cable holding the rope behind your head.",
      "Curl your ribs down towards your hips.",
      "Come back up slowly."
    ],
    tips: ["Move from your tummy, not your arms."],
    mistakes: ["Pulling with your arms and hips."]
  },

  // ===== cardio to finish a session =====
  {
    id: "mountain-climber", name: "Mountain Climbers", muscleGroup: "Cardio",
    slots: ["conditioning"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "plank-core",
    steps: [
      "Start in a push-up position with your arms straight.",
      "Bring one knee towards your chest, then quickly swap legs.",
      "Keep going at a steady pace."
    ],
    tips: ["Keep your hips low and steady.", "Go at a pace you can hold."],
    mistakes: ["Letting your hips bounce up and down."]
  },
  {
    id: "high-knees", name: "High Knees", muscleGroup: "Cardio",
    slots: ["conditioning"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "calf-raise",
    steps: [
      "Stand tall with your feet hip width apart.",
      "Run on the spot, lifting each knee up to hip height.",
      "Keep going at a pace you can hold."
    ],
    tips: ["Pump your arms as you go.", "Land softly on the balls of your feet."],
    mistakes: ["Leaning back.", "Going so fast you lose your rhythm."]
  },
  {
    id: "burpee", name: "Burpee", muscleGroup: "Cardio",
    slots: ["conditioning"], equipment: "none", minLevel: 2, compound: true,
    unilateral: false, art: "push-up",
    steps: [
      "Stand, then squat down and put your hands on the floor.",
      "Jump or step your feet back into a push-up position.",
      "Bring your feet back in and stand up, jumping if you like."
    ],
    tips: ["Step instead of jumping to make it easier."],
    mistakes: ["Letting your back sag in the push-up part."]
  },
  {
    id: "jump-rope", name: "Jump Rope", muscleGroup: "Cardio",
    slots: ["conditioning"], equipment: "none", minLevel: 1, compound: true,
    unilateral: false, art: "calf-raise",
    steps: [
      "Hold the handles at hip height with your elbows close to your body.",
      "Turn the rope with your wrists, not your arms.",
      "Jump just an inch off the floor and land softly."
    ],
    tips: ["No rope? Pretend, and keep the same rhythm."],
    mistakes: ["Jumping too high."]
  },
  {
    id: "rowing-machine", name: "Rowing Machine", muscleGroup: "Cardio",
    slots: ["conditioning"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "row-horizontal",
    steps: [
      "Sit tall, strap your feet in, and hold the handle with straight arms.",
      "Push with your legs first, then lean back a little, then pull the handle to your ribs.",
      "Reverse the order on the way back: arms, then body, then legs."
    ],
    tips: ["Legs, body, arms. Then arms, body, legs.", "Keep a steady pace."],
    mistakes: ["Pulling with your arms before your legs."]
  },
  {
    id: "bike-intervals", name: "Bike Intervals", muscleGroup: "Cardio",
    slots: ["conditioning"], equipment: "gym", minLevel: 1, compound: true,
    unilateral: false, art: "calf-raise",
    steps: [
      "Warm up on the bike for 3 minutes at an easy pace.",
      "Go hard for 30 seconds, then easy for 90 seconds.",
      "Repeat that 6 times, then cool down for 2 minutes."
    ],
    tips: ["Hard means you cannot talk. Easy means you can."],
    mistakes: ["Going hard for too long at the start."]
  }
];
