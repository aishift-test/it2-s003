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

  "squat-barbell":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V70"/>' +
    '<path d="M100 42 L82 47 M100 42 L118 47"/>' +
    '<path d="M66 47 H134"/>' +
    '<circle cx="66" cy="47" r="8"/><circle cx="134" cy="47" r="8"/>' +
    '<path d="M100 70 L82 94 L84 122 M100 70 L118 94 L116 122"/>' +
    '</svg>',

  "squat-bodyweight":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V70"/>' +
    '<path d="M100 44 H132"/>' +
    '<path d="M100 70 L80 94 L84 122 M100 70 L120 94 L116 122"/>' +
    '<path d="M58 124 H142"/>' +
    '</svg>',

  "hinge-barbell":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="76" cy="46" r="10"/>' +
    '<path d="M84 54 L120 74"/>' +
    '<path d="M120 74 L126 108 M120 74 L108 108"/>' +
    '<path d="M92 60 L92 108"/>' +
    '<path d="M74 112 H132"/>' +
    '<circle cx="74" cy="112" r="9"/><circle cx="132" cy="112" r="9"/>' +
    '<path d="M52 118 H150"/>' +
    '</svg>',

  "hinge-bodyweight":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="52" cy="96" r="10"/>' +
    '<path d="M62 100 H108"/>' +
    '<path d="M108 100 L134 74 L140 100"/>' +
    '<path d="M62 100 L84 118 M62 100 L84 104"/>' +
    '<path d="M34 122 H166"/>' +
    '</svg>',

  "lunge":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V72"/>' +
    '<path d="M100 44 L78 60 M100 44 L122 60"/>' +
    '<path d="M100 72 L74 92 L74 120 M100 72 L132 96 L138 120"/>' +
    '<path d="M52 122 H154"/>' +
    '</svg>',

  "hip-thrust":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M40 60 H86 V112"/>' +
    '<circle cx="132" cy="70" r="10"/>' +
    '<path d="M126 78 L96 92"/>' +
    '<path d="M96 92 L74 96 M96 92 L92 116"/>' +
    '<path d="M70 118 H150"/>' +
    '</svg>',

  "calf-raise":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="20" r="10"/>' +
    '<path d="M100 30 V74"/>' +
    '<path d="M100 42 L76 58 M100 42 L124 58"/>' +
    '<path d="M100 74 L92 108 L94 120 M100 74 L110 108 L112 120"/>' +
    '<path d="M84 124 H126"/>' +
    '<path d="M64 112 H136"/>' +
    '</svg>',

  "press-flat":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M28 104 H172"/>' +
    '<path d="M44 104 V126 M156 104 V126"/>' +
    '<circle cx="66" cy="86" r="10"/>' +
    '<path d="M78 90 H146"/>' +
    '<path d="M96 90 V58 M126 90 V58"/>' +
    '<path d="M62 54 H152"/>' +
    '<circle cx="62" cy="54" r="8"/><circle cx="152" cy="54" r="8"/>' +
    '</svg>',

  "press-incline":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M30 122 L96 44"/>' +
    '<path d="M96 44 H150"/>' +
    '<circle cx="88" cy="58" r="10"/>' +
    '<path d="M96 66 L138 96"/>' +
    '<path d="M112 74 L108 40 M132 88 L128 54"/>' +
    '<path d="M92 34 H150"/>' +
    '<circle cx="92" cy="34" r="8"/><circle cx="150" cy="34" r="8"/>' +
    '</svg>',

  "press-overhead":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="52" r="10"/>' +
    '<path d="M100 62 V100"/>' +
    '<path d="M100 72 L82 48 M100 72 L118 48"/>' +
    '<path d="M64 40 H136"/>' +
    '<circle cx="64" cy="40" r="8"/><circle cx="136" cy="40" r="8"/>' +
    '<path d="M100 100 L88 122 M100 100 L112 122"/>' +
    '<path d="M72 126 H128"/>' +
    '</svg>',

  "push-up":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="56" cy="72" r="10"/>' +
    '<path d="M66 78 L140 100"/>' +
    '<path d="M78 82 L74 112"/>' +
    '<path d="M140 100 L146 116 M140 100 L136 116"/>' +
    '<path d="M40 118 H172"/>' +
    '</svg>',

  "row-horizontal":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="72" cy="44" r="10"/>' +
    '<path d="M82 52 L118 74"/>' +
    '<path d="M118 74 L126 108 M118 74 L104 108"/>' +
    '<path d="M96 62 L94 96"/>' +
    '<path d="M66 98 H132"/>' +
    '<circle cx="66" cy="98" r="9"/><circle cx="132" cy="98" r="9"/>' +
    '</svg>',

  "pulldown-vertical":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="50" r="10"/>' +
    '<path d="M100 60 V96"/>' +
    '<path d="M100 68 L74 44 M100 68 L126 44"/>' +
    '<path d="M56 34 H144"/>' +
    '<path d="M100 96 L82 118 M100 96 L118 118"/>' +
    '<path d="M62 122 H138"/>' +
    '</svg>',

  "curl":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V78"/>' +
    '<path d="M100 44 L74 62 L88 44 M100 44 L126 62 L112 44"/>' +
    '<path d="M84 44 H116"/>' +
    '<path d="M100 78 L88 104 L88 124 M100 78 L112 104 L112 124"/>' +
    '</svg>',

  "triceps-extension":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="22" r="10"/>' +
    '<path d="M100 32 V78"/>' +
    '<path d="M100 44 L120 62 L120 92"/>' +
    '<path d="M100 44 L84 58"/>' +
    '<path d="M60 30 V96"/>' +
    '<path d="M100 78 L88 104 L88 124 M100 78 L112 104 L112 124"/>' +
    '</svg>',

  "raise-side":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="100" cy="24" r="10"/>' +
    '<path d="M100 34 V80"/>' +
    '<path d="M100 46 H52 M100 46 H148"/>' +
    '<path d="M52 46 V60 M148 46 V60"/>' +
    '<circle cx="52" cy="68" r="7"/><circle cx="148" cy="68" r="7"/>' +
    '<path d="M100 80 L88 106 L88 126 M100 80 L112 106 L112 126"/>' +
    '</svg>',

  "fly-rear":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="78" cy="50" r="10"/>' +
    '<path d="M88 58 L120 78"/>' +
    '<path d="M120 78 L126 110 M120 78 L108 110"/>' +
    '<path d="M100 66 L62 76 M100 66 L138 76"/>' +
    '<circle cx="56" cy="78" r="7"/><circle cx="144" cy="78" r="7"/>' +
    '</svg>',

  "fly-chest":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M28 104 H172"/>' +
    '<path d="M44 104 V126 M156 104 V126"/>' +
    '<circle cx="66" cy="86" r="10"/>' +
    '<path d="M78 90 H146"/>' +
    '<path d="M100 90 L64 62 M126 90 L162 62"/>' +
    '<circle cx="60" cy="58" r="7"/><circle cx="166" cy="58" r="7"/>' +
    '</svg>',

  "plank-core":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<circle cx="52" cy="70" r="10"/>' +
    '<path d="M62 76 L146 88"/>' +
    '<path d="M74 80 L70 112"/>' +
    '<path d="M146 88 L152 114 M146 88 L140 114"/>' +
    '<path d="M38 118 H176"/>' +
    '</svg>',

  "crunch-core":
    '<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
    '<path d="M30 106 H170"/>' +
    '<circle cx="72" cy="72" r="10"/>' +
    '<path d="M82 78 L124 100"/>' +
    '<path d="M100 84 L92 62 M100 84 L112 66"/>' +
    '<path d="M124 100 L150 92 L156 106"/>' +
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
    slots: ["push-horizontal"], equipment: "dumbbell", minLevel: 2, compound: true,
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
    slots: ["push-vertical"], equipment: "none", minLevel: 2, compound: true,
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
    slots: ["rear-delt"], equipment: "none", minLevel: 2, compound: false,
    unilateral: false, art: "fly-rear",
    steps: [
      "Lie face down on the floor with your arms stretched out in a Y shape.",
      "Lift your arms off the floor as high as you can.",
      "Hold for a second, then lower them slowly."
    ],
    tips: ["Keep your neck relaxed and look at the floor."],
    mistakes: ["Lifting your head and chest off the floor."]
  }
];
