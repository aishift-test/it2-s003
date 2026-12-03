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
// Each one is a small line drawing of a MOVEMENT, not of one
// exact exercise. stroke="currentColor" means the drawing takes
// the colour of the text around it, so it works in print too.

var ART = {};

// ---------- the exercises ----------
// Filled in next. Each exercise will look like this:
//
//   {
//     id: "bb-bench-press",
//     name: "Barbell Bench Press",
//     muscleGroup: "Chest",
//     slots: ["push-horizontal"],
//     equipment: ["barbell", "bench"],
//     minLevel: 2,
//     compound: true,
//     unilateral: false,
//     art: "press-flat",
//     steps: [],
//     tips: [],
//     mistakes: []
//   }

var EXERCISES = [];
