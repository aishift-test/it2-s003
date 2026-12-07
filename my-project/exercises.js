// ============================================================
// The data for the Gym Plan Builder.
//
// Two things live in this file:
//   ART       - the moving line drawings, one per movement
//   EXERCISES - every exercise the app can choose from
//
// This file holds no logic. It is only data, so it is easy to
// read and easy to add to. Loaded before script.js.
// ============================================================

// ---------- the little person ----------
//
// Every drawing is the same body, seen from the side. You do not draw
// the arms and legs yourself. You only say where the hips, the feet
// and the hands go. The arms and legs then bend on their own to
// reach those spots, so the joints always stay joined.
//
// One drawing is two of these, a START pose and a FINISH pose.
// The picture moves from one to the other, and back.

var BODY = {
  torso: 42,   // hip up to shoulder
  neck:  10,   // shoulder up to the middle of the head
  headR: 10,
  upper: 26,   // shoulder to elbow
  fore:  22,   // elbow to wrist
  thigh: 40,   // hip to knee
  shin:  38,   // knee to ankle
  foot:  13    // ankle to toe
};

var GROUND = 154;   // the floor line, in drawing units

// a spot `len` away from (x, y), turned `a` degrees from straight down
function turn(x, y, len, a) {
  var r = a * Math.PI / 180;
  return { x: x + len * Math.sin(r), y: y + len * Math.cos(r) };
}

// Where the middle joint goes, so the limb reaches from A to B.
// `side` picks which way the joint bends.
function middle(A, B, l1, l2, side) {
  var dx = B.x - A.x, dy = B.y - A.y;
  var d = Math.sqrt(dx * dx + dy * dy);
  if (d < 0.01) d = 0.01;

  // you cannot reach further than the two bones added up
  var most = l1 + l2 - 0.4;
  var least = Math.abs(l1 - l2) + 0.4;
  if (d > most) { dx = dx * most / d; dy = dy * most / d; d = most; }
  if (d < least) { dx = dx * least / d; dy = dy * least / d; d = least; }

  var along = Math.atan2(dx, dy) * 180 / Math.PI;
  var c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
  if (c > 1) c = 1;
  if (c < -1) c = -1;
  var a = Math.acos(c) * 180 / Math.PI;
  var p = turn(A.x, A.y, l1, along + side * a);
  return { x: p.x, y: p.y, tip: { x: A.x + dx, y: A.y + dy } };
}

// work out every joint of the body for one pose
function joints(pose) {
  var hip = { x: pose.hip[0], y: pose.hip[1] };
  var lean = pose.lean || 0;

  // the shoulder sits up from the hip, tipped forward by `lean`
  var shoulder = turn(hip.x, hip.y, BODY.torso, 180 - lean);
  var head = turn(shoulder.x, shoulder.y, BODY.neck + BODY.headR, 180 - lean - (pose.head || 0));

  var hands = pose.hands || null;
  var wrists = pose.wrists || null;
  var side = pose.elbow || -1;

  function arm(i) {
    var want = wrists
      ? { x: wrists[i][0], y: wrists[i][1] }
      : { x: shoulder.x + hands[i][0], y: shoulder.y + hands[i][1] };
    var bend = middle(shoulder, want, BODY.upper, BODY.fore, side);
    return { elbow: bend, wrist: bend.tip };
  }

  function leg(i) {
    var want = { x: pose.ankles[i][0], y: pose.ankles[i][1] };
    var bend = middle(hip, want, BODY.thigh, BODY.shin, 1);
    return { knee: bend, ankle: bend.tip };
  }

  return {
    hip: hip, shoulder: shoulder, head: head,
    armA: arm(0), armB: arm(1),
    legA: leg(0), legB: leg(1),
    spread: pose.spread === undefined ? 5 : pose.spread
  };
}

function n(v) { return Math.round(v * 10) / 10; }

function bone(a, b, extra) {
  return '<line x1="' + n(a.x) + '" y1="' + n(a.y) + '" x2="' + n(b.x) +
         '" y2="' + n(b.y) + '"' + (extra || '') + '/>';
}

// ---------- the equipment ----------

// a barbell, drawn across the hands
function barbell(wristA, wristB) {
  var y = (wristA.y + wristB.y) / 2;
  var x1 = Math.min(wristA.x, wristB.x) - 30;
  var x2 = Math.max(wristA.x, wristB.x) + 30;
  var out = '<g class="rig-bar">';
  out += '<line x1="' + n(x1) + '" y1="' + n(y) + '" x2="' + n(x2) + '" y2="' + n(y) + '"/>';
  out += '<line x1="' + n(x1) + '" y1="' + n(y - 11) + '" x2="' + n(x1) + '" y2="' + n(y + 11) + '"/>';
  out += '<line x1="' + n(x2) + '" y1="' + n(y - 11) + '" x2="' + n(x2) + '" y2="' + n(y + 11) + '"/>';
  out += '<line x1="' + n(x1 + 6) + '" y1="' + n(y - 8) + '" x2="' + n(x1 + 6) + '" y2="' + n(y + 8) + '"/>';
  out += '<line x1="' + n(x2 - 6) + '" y1="' + n(y - 8) + '" x2="' + n(x2 - 6) + '" y2="' + n(y + 8) + '"/>';
  out += '</g>';
  return out;
}

// one small dumbbell, lying along the forearm
function dumbbell(wrist, elbow) {
  var dx = wrist.x - elbow.x, dy = wrist.y - elbow.y;
  var d = Math.sqrt(dx * dx + dy * dy) || 1;
  var ux = dx / d, uy = dy / d;      // along the arm
  var px = -uy, py = ux;             // across it
  var out = '<g class="rig-dumbbell">';
  out += '<line x1="' + n(wrist.x - px * 9) + '" y1="' + n(wrist.y - py * 9) +
         '" x2="' + n(wrist.x + px * 9) + '" y2="' + n(wrist.y + py * 9) + '"/>';
  out += '<line x1="' + n(wrist.x - px * 9 - ux * 4) + '" y1="' + n(wrist.y - py * 9 - uy * 4) +
         '" x2="' + n(wrist.x - px * 9 + ux * 4) + '" y2="' + n(wrist.y - py * 9 + uy * 4) + '"/>';
  out += '<line x1="' + n(wrist.x + px * 9 - ux * 4) + '" y1="' + n(wrist.y + py * 9 - uy * 4) +
         '" x2="' + n(wrist.x + px * 9 + ux * 4) + '" y2="' + n(wrist.y + py * 9 + uy * 4) + '"/>';
  out += '</g>';
  return out;
}

// a low bench, for the lying-down movements
function bench() {
  return '<g class="rig-bench">'
       + '<rect x="34" y="104" width="104" height="12"/>'
       + '<line x1="46" y1="116" x2="46" y2="' + GROUND + '"/>'
       + '<line x1="126" y1="116" x2="126" y2="' + GROUND + '"/>'
       + '</g>';
}

// a post with a stack of weights, for the pulldown
function cableFrame() {
  var out = '<g class="rig-cable" stroke-width="4" opacity=".7">';
  out += '<line x1="30" y1="26" x2="30" y2="' + GROUND + '" stroke-width="6"/>';
  out += '<line x1="30" y1="26" x2="76" y2="26" stroke-width="6"/>';
  for (var i = 0; i < 4; i++) {
    out += '<rect x="14" y="' + (104 + i * 12) + '" width="32" height="9"/>';
  }
  out += '</g>';
  return out;
}

// a line from the frame across to the hands
function cableLine(fromX, fromY, to) {
  return '<g class="rig-cable"><line x1="' + n(fromX) + '" y1="' + n(fromY) +
         '" x2="' + n(to.x) + '" y2="' + n(to.y) + '"/></g>';
}

// ---------- one whole drawing ----------

// Draw the body at one moment. `t` runs from 0 (start) to 1 (finish).
function figure(art, t, gear) {
  var a = art.start, b = art.end;

  function mix(key, i, j) {
    var u = a[key][i], v = b[key][i];
    if (j === undefined) {
      return [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
    }
    return [u[i][j] + (v[i][j] - u[i][j]) * t, u[i + 1][j] + (v[i + 1][j] - u[i + 1][j]) * t];
  }

  // the hips, the lean and the feet slide from one pose to the other
  var pose = {
    hip: [a.hip[0] + (b.hip[0] - a.hip[0]) * t, a.hip[1] + (b.hip[1] - a.hip[1]) * t],
    ankles: [
      [a.ankles[0][0] + (b.ankles[0][0] - a.ankles[0][0]) * t, a.ankles[0][1] + (b.ankles[0][1] - a.ankles[0][1]) * t],
      [a.ankles[1][0] + (b.ankles[1][0] - a.ankles[1][0]) * t, a.ankles[1][1] + (b.ankles[1][1] - a.ankles[1][1]) * t]
    ],
    lean: (a.lean || 0) + ((b.lean || 0) - (a.lean || 0)) * t,
    head: (a.head || 0) + ((b.head || 0) - (a.head || 0)) * t,
    elbow: a.elbow === undefined ? -1 : a.elbow,
    spread: a.spread === undefined ? 5 : a.spread
  };

  if (a.wrists && b.wrists) {
    pose.wrists = [
      [a.wrists[0][0] + (b.wrists[0][0] - a.wrists[0][0]) * t, a.wrists[0][1] + (b.wrists[0][1] - a.wrists[0][1]) * t],
      [a.wrists[1][0] + (b.wrists[1][0] - a.wrists[1][0]) * t, a.wrists[1][1] + (b.wrists[1][1] - a.wrists[1][1]) * t]
    ];
  } else {
    pose.hands = [
      [a.hands[0][0] + (b.hands[0][0] - a.hands[0][0]) * t, a.hands[0][1] + (b.hands[0][1] - a.hands[0][1]) * t],
      [a.hands[1][0] + (b.hands[1][0] - a.hands[1][0]) * t, a.hands[1][1] + (b.hands[1][1] - a.hands[1][1]) * t]
    ];
  }

  var j = joints(pose);
  var far = j.spread;

  // the far leg and the far arm sit a little behind and are paler,
  // so the body reads as a body and not as a tangle of lines
  var backLeg = { knee: { x: j.legA.knee.x - far, y: j.legA.knee.y },
                  ankle: { x: j.legA.ankle.x - far, y: j.legA.ankle.y } };
  var backArm = { elbow: { x: j.armA.elbow.x - far, y: j.armA.elbow.y },
                  wrist: { x: j.armA.wrist.x - far, y: j.armA.wrist.y } };

  // The body is drawn around the hip at y=72 and the floor at y=154.
  // The whole picture is then slid down 30, which leaves room above
  // the head for arms reaching straight up.
  var out = '<svg viewBox="0 0 220 200" fill="none" stroke="currentColor" '
          + 'stroke-width="9" stroke-linecap="round" stroke-linejoin="round">'
          + '<g transform="translate(0,30)">';

  // 1. what the body rests on, behind everything
  if (art.rig === 'bench') out += bench();
  if (art.rig === 'cable') out += cableFrame();

  // 2. the far side of the body
  out += '<g class="far" opacity=".34">';
  out += bone(j.hip, backLeg.knee) + bone(backLeg.knee, backLeg.ankle);
  out += bone(j.shoulder, backArm.elbow) + bone(backArm.elbow, backArm.wrist);
  out += '</g>';

  // 3. the middle of the body
  out += bone(j.hip, j.shoulder, ' stroke-width="13"');
  out += '<circle cx="' + n(j.head.x) + '" cy="' + n(j.head.y) + '" r="' + BODY.headR + '"/>';

  // 4. the near side of the body
  out += '<g class="near">';
  out += bone(j.hip, j.legB.knee) + bone(j.legB.knee, j.legB.ankle);
  out += bone(j.shoulder, j.armB.elbow) + bone(j.armB.elbow, j.armB.wrist);
  out += '</g>';

  // 5. the feet
  out += '<g class="near">';
  out += bone(j.legB.ankle, { x: j.legB.ankle.x + BODY.foot, y: GROUND }, ' stroke-width="8"');
  out += '<g opacity=".34">' + bone(backLeg.ankle, { x: backLeg.ankle.x + BODY.foot, y: GROUND }, ' stroke-width="8"') + '</g>';
  out += '</g>';

  // 6. what the hands are holding
  if (gear === 'gym') {
    if (art.rig === 'bar') out += barbell(j.armB.wrist, j.armA.wrist);
    if (art.rig === 'cable') {
      out += cableLine(24, 40, j.armB.wrist);
      out += barbell(j.armB.wrist, j.armA.wrist);
    }
  } else if (gear === 'dumbbell') {
    out += dumbbell(j.armB.wrist, j.armB.elbow);
    out += '<g opacity=".34">' + dumbbell(j.armA.wrist, j.armA.elbow) + '</g>';
  }

  // 7. the floor, drawn last so it sits in front of the feet
  if (art.rig !== 'bench') {
    out += '<line x1="14" y1="' + GROUND + '" x2="206" y2="' + GROUND +
           '" stroke-width="3" opacity=".35"/>';
  }

  out += '</svg>';
  return out;
}


var ART = {

  // ---------- squatting down and standing up ----------

  "squat-barbell": {
    rig: "bar",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-11, -7], [-11, -7]], lean: 6 },
    end:   { hip: [100, 108], ankles: [[100, 148], [118, 148]], hands: [[-13, -5], [-13, -5]], lean: 26 }
  },

  "squat-bodyweight": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], wrists: [[128, 60], [124, 68]], lean: 5 },
    end:   { hip: [100, 108], ankles: [[100, 148], [118, 148]], wrists: [[136, 76], [132, 84]], lean: 24 }
  },

  // ---------- bending at the hips ----------

  "hinge-barbell": {
    rig: "bar",
    start: { hip: [96, 88], ankles: [[104, 148], [116, 148]], wrists: [[124, 112], [120, 118]], lean: 60 },
    end:   { hip: [110, 72], ankles: [[104, 148], [116, 148]], wrists: [[112, 76], [108, 82]], lean: 6 }
  },

  "hinge-bodyweight": {
    rig: "none",
    start: { hip: [96, 88], ankles: [[104, 148], [116, 148]], hands: [[-6, 30], [-6, 30]], lean: 60 },
    end:   { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-4, 34], [-4, 34]], lean: 6 }
  },

  // ---------- one leg forward, one leg back ----------

  "lunge": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-8, 30], [-8, 30]], lean: 4 },
    end:   { hip: [104, 98], ankles: [[74, 142], [136, 148]], hands: [[-8, 28], [-8, 28]], lean: 10, spread: 2 }
  },

  // ---------- hips up off the floor ----------

  "hip-thrust": {
    rig: "bench",
    start: { hip: [118, 116], ankles: [[142, 148], [146, 148]], hands: [[-4, 14], [-4, 14]], lean: -68, spread: 3 },
    end:   { hip: [118, 94], ankles: [[142, 148], [146, 148]], hands: [[-4, 14], [-4, 14]], lean: -96, spread: 3 }
  },

  // ---------- up on the toes ----------

  "calf-raise": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], wrists: [[104, 82], [116, 82]], lean: 2 },
    end:   { hip: [110, 62], ankles: [[104, 148], [116, 148]], wrists: [[104, 72], [116, 72]], lean: 2 }
  },

  // ---------- lying on a bench, pushing away ----------

  "press-flat": {
    rig: "bench",
    start: { hip: [120, 110], ankles: [[150, 148], [156, 148]], wrists: [[146, 84], [150, 90]], lean: -80, spread: 3 },
    end:   { hip: [120, 110], ankles: [[150, 148], [156, 148]], wrists: [[146, 46], [150, 52]], lean: -80, spread: 3 }
  },

  "press-incline": {
    rig: "bench",
    start: { hip: [122, 112], ankles: [[150, 148], [156, 148]], wrists: [[140, 76], [144, 82]], lean: -62, spread: 3 },
    end:   { hip: [122, 112], ankles: [[150, 148], [156, 148]], wrists: [[128, 40], [132, 46]], lean: -62, spread: 3 }
  },

  // ---------- standing, pushing up over the head ----------

  "press-overhead": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], wrists: [[112, 44], [118, 48]], lean: 2 },
    end:   { hip: [110, 72], ankles: [[104, 148], [116, 148]], wrists: [[110, 6], [116, 10]], lean: 0 }
  },

  // ---------- the floor, pushing away ----------

  "push-up": {
    rig: "none",
    start: { hip: [118, 128], ankles: [[176, 146], [180, 148]], wrists: [[74, 140], [78, 144]], lean: -76, spread: 3 },
    end:   { hip: [118, 104], ankles: [[176, 146], [180, 148]], wrists: [[74, 140], [78, 144]], lean: -76, spread: 3 }
  },

  // ---------- pulling towards you ----------

  "row-horizontal": {
    rig: "bar",
    start: { hip: [96, 90], ankles: [[104, 148], [116, 148]], wrists: [[128, 118], [124, 124]], lean: 58 },
    end:   { hip: [96, 90], ankles: [[104, 148], [116, 148]], wrists: [[120, 96], [116, 102]], lean: 58 }
  },

  "pulldown-vertical": {
    rig: "cable",
    start: { hip: [116, 72], ankles: [[108, 148], [120, 148]], wrists: [[128, 24], [132, 30]], lean: 4 },
    end:   { hip: [116, 72], ankles: [[108, 148], [120, 148]], wrists: [[124, 56], [128, 62]], lean: 4 }
  },

  // ---------- arms only ----------

  "curl": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-4, 46], [-4, 46]], lean: 2 },
    end:   { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[16, 16], [16, 16]], lean: 2 }
  },

  "triceps-extension": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-6, -26], [-6, -26]], lean: 2 },
    end:   { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-8, -46], [-8, -46]], lean: 2 }
  },

  "raise-side": {
    rig: "none",
    start: { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[-4, 46], [-4, 46]], lean: 2 },
    end:   { hip: [110, 72], ankles: [[104, 148], [116, 148]], hands: [[44, 22], [44, 26]], lean: 2 }
  },

  "fly-rear": {
    rig: "none",
    start: { hip: [96, 88], ankles: [[104, 148], [116, 148]], hands: [[-4, 44], [-4, 44]], lean: 58 },
    end:   { hip: [96, 88], ankles: [[104, 148], [116, 148]], hands: [[-46, 20], [-46, 24]], lean: 58 }
  },

  "fly-chest": {
    rig: "bench",
    start: { hip: [120, 110], ankles: [[150, 148], [156, 148]], wrists: [[118, 74], [122, 80]], lean: -80, spread: 3 },
    end:   { hip: [120, 110], ankles: [[150, 148], [156, 148]], wrists: [[146, 62], [150, 68]], lean: -80, spread: 3 }
  },

  // ---------- the middle of the body ----------

  "plank-core": {
    rig: "none",
    start: { hip: [118, 126], ankles: [[176, 146], [180, 148]], wrists: [[74, 144], [78, 148]], lean: -76, spread: 3 },
    end:   { hip: [118, 122], ankles: [[176, 146], [180, 148]], wrists: [[74, 144], [78, 148]], lean: -76, spread: 3 }
  },

  "crunch-core": {
    rig: "none",
    start: { hip: [120, 138], ankles: [[160, 146], [164, 148]], hands: [[-6, -30], [-6, -30]], lean: -88, spread: 3 },
    end:   { hip: [120, 138], ankles: [[160, 146], [164, 148]], hands: [[-16, -26], [-16, -26]], lean: -58, spread: 3 }
  }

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
