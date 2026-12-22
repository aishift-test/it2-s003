/* ============================================================
   Hassan's Dream Movie Project - "AURA"
   A 60 second superhero reel for Instagram. Portrait 1080x1920.
   There are NO words in the film. Everything is drawn with code.

   The whole film is one function: reelDraw(t)
   t = the time in seconds, from 0 to 60.
   Every frame is worked out from t alone and nothing is kept
   between frames, so the film can also be drawn frame by frame
   into a video file.
   ============================================================ */

var REEL_W = 1080;          /* the design width - all sizes use this */
var REEL_H = 1920;          /* the design height */
var REEL_SECONDS = 60;      /* how long the film is */

var DC = null;              /* the surface the film is drawn on */
var W = 1080, H = 1920;     /* the real size we are drawing at */
var S = 1;                  /* how much to shrink the design by (1 = full) */

/* helper surfaces */
var heroLayer = null, heroCtx = null;      /* the hero on his own, for his rim light */
var bloomLayer = null, bloomCtx = null;    /* small copy, for the glow */
var bloomBlur = null, bloomBlurCtx = null;
var vignette = null, grainTile = null;

var HERO_BASE_Y = 1560;     /* where his feet are */
var HERO_TALL = 640;        /* how tall he is */

/* ============================================================
   1. SMALL MATHS HELPERS
   ============================================================ */

function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function smooth(u) { return u * u * (3 - 2 * u); }

/* Sliding between keyframes: [[0,100],[5,300]] is 100 at time 0,
   300 at time 5, and a smooth slide in between. */
function kf(t, keys) {
  if (t <= keys[0][0]) { return keys[0][1]; }
  var last = keys.length - 1;
  if (t >= keys[last][0]) { return keys[last][1]; }
  for (var i = 0; i < last; i++) {
    var a = keys[i], b = keys[i + 1];
    if (t <= b[0]) {
      var u = (t - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * smooth(u);
    }
  }
  return keys[last][1];
}

/* A random number maker that always gives the same numbers.
   This matters: if the dust moved differently every frame the
   film would flicker. */
function makeRandom(seed) {
  var s = seed;
  return function () {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

/* Camera shake, built from waves rather than random numbers, so
   it is smooth and exactly the same every time we render. */
function shakeAt(t, amount) {
  if (amount <= 0) { return { x: 0, y: 0 }; }
  return {
    x: amount * (Math.sin(t * 47.3) * 0.6 + Math.sin(t * 23.1 + 1.0) * 0.4),
    y: amount * (Math.sin(t * 39.7 + 1.3) * 0.6 + Math.sin(t * 17.9 + 2.1) * 0.4)
  };
}

/* "#rrggbb" plus an amount of see-through becomes "rgba(...)". */
function hexA(hex, a) {
  a = clamp(a, 0, 1);
  var r = parseInt(hex.substr(1, 2), 16);
  var g = parseInt(hex.substr(3, 2), 16);
  var b = parseInt(hex.substr(5, 2), 16);
  return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
}

/* ============================================================
   2. THE COLOURS
   Each part of the film has its own mood.
   ============================================================ */

var GRADES = {
  cold:  { key: 'cold',   sky1: '#05070f', sky2: '#0a1226', rim: '#8fdcff', aura: '#35e0ff', accent: '#cff4ff' },
  storm: { key: 'storm',  sky1: '#04060c', sky2: '#0d1730', rim: '#a8e8ff', aura: '#2fd0ff', accent: '#e0f8ff' },
  teal:  { key: 'teal',   sky1: '#03080c', sky2: '#062430', rim: '#8ff4ff', aura: '#25e6e0', accent: '#d4ffff' },
  violet:{ key: 'violet', sky1: '#06040e', sky2: '#180f38', rim: '#d0b2ff', aura: '#7b4dff', accent: '#ece2ff' },
  gold:  { key: 'gold',   sky1: '#0a0604', sky2: '#2a1608', rim: '#ffdb9a', aura: '#ffb638', accent: '#fff4d6' },
  ember: { key: 'ember',  sky1: '#0a0503', sky2: '#2b0f05', rim: '#ffbc7a', aura: '#ff7a2f', accent: '#ffe6c8' },
  white: { key: 'white',  sky1: '#0a0a0c', sky2: '#3a3428', rim: '#fff6e0', aura: '#ffd166', accent: '#ffffff' }
};

function gradeAt(t) {
  if (t < 6) { return GRADES.cold; }
  if (t < 18) { return GRADES.storm; }
  if (t < 25) { return GRADES.teal; }
  if (t < 32.5) { return GRADES.violet; }
  if (t < 39.5) { return GRADES.gold; }
  if (t < 46.5) { return GRADES.ember; }
  if (t < 52) { return GRADES.cold; }
  return GRADES.white;
}

/* ============================================================
   3. WHERE THE CAMERA IS, AND WHERE THE HERO IS
   ============================================================

   The camera has a point it looks at (fx, fy) and a zoom.
   A design point P lands on screen at
       (P - focus) * zoom + the middle of the picture
   so zoom 1 shows the whole design and zoom 3 is three times
   closer. The hero is always the same size in design
   measurements - the zoom is what makes him look big. */

/* If his feet should sit at this height on screen, where must
   the camera look? */
function focusYFor(zoom, feetY, feetScreenY) {
  return feetY - (feetScreenY - REEL_H / 2) / zoom;
}

function frameAt(t) {
  var f = {
    heroX: 0, heroY: HERO_BASE_Y, bob: 0,
    fx: 0, fy: 1100,
    zoom: 1.3, roll: 0, shake: 0,
    feetScreen: 1640,
    lookAtHead: false
  };
  var s;

  if (t < 6) {
    /* 0-6  Ignition. He is a shape in the dark. The camera creeps in. */
    f.zoom = kf(t, [[0, 1.18], [6, 1.36]]);
    f.feetScreen = kf(t, [[0, 1630], [6, 1680]]);

  } else if (t < 11.5) {
    /* 6-11.5  The reveal. A slow push in. */
    f.heroX = kf(t, [[6, 0], [11.5, 34]]);
    f.zoom = kf(t, [[6, 1.38], [11.5, 1.72]]);
    f.feetScreen = kf(t, [[6, 1680], [11.5, 1710]]);

  } else if (t < 18) {
    /* 11.5-18  The eyes open. Close on his head, then pull back. */
    f.heroX = 34;
    f.zoom = kf(t, [[11.5, 6.4], [14.2, 4.4], [18, 2.06]]);
    f.fx = 34;
    f.fy = kf(t, [[11.5, 1000], [14.2, 1030], [18, 1240]]);
    f.lookAtHead = true;

  } else if (t < 25) {
    /* 18-25  He drops out of the sky and lands hard. */
    f.heroX = 20;
    f.heroY = kf(t, [[18, 700], [18.26, HERO_BASE_Y], [25, HERO_BASE_Y]]);
    f.bob = kf(t, [[18.26, 34], [18.75, -13], [19.3, 5], [20.2, 0]]);
    f.zoom = kf(t, [[18, 1.62], [18.4, 2.46], [21, 2.36], [25, 2.26]]);
    f.feetScreen = kf(t, [[18, 1500], [18.4, 1730], [25, 1680]]);
    f.shake = kf(t, [[17.9, 0], [18.06, 34], [18.9, 12], [20, 3], [25, 1.5]]);
    f.roll = kf(t, [[17.9, 0], [18.2, -0.035], [19.6, 0.012], [25, 0]]);

  } else if (t < 32.5) {
    /* 25-32.5  He lifts off the ground and rises. */
    f.heroX = 20;
    f.heroY = kf(t, [[25, HERO_BASE_Y], [28, 1430], [32.5, 1150]]);
    f.bob = Math.sin(t * 1.25) * 22;
    f.zoom = kf(t, [[25, 2.26], [32.5, 1.98]]);
    f.feetScreen = kf(t, [[25, 1680], [32.5, 1640]]);
    f.shake = 2.0;

  } else if (t < 39.5) {
    /* 32.5-39.5  The storm. Handheld flicks and fast jumps. */
    f.heroX = 20;
    f.heroY = kf(t, [[32.5, 1150], [33, 1310], [36, 1170], [39.5, 1240]]);
    f.bob = Math.sin(t * 1.9) * 28;
    f.zoom = kf(t, [[32.5, 1.98], [33.05, 2.32], [36, 2.08], [39.5, 2.02]]);
    f.feetScreen = 1635;
    f.shake = kf(t, [[32.5, 6], [33.05, 26], [35, 8], [39.5, 5]]);
    f.roll = Math.sin(t * 1.7) * 0.018;

  } else if (t < 46.5) {
    /* 39.5-46.5  Slow motion. He walks at us through the sparks. */
    f.heroY = kf(t, [[39.5, 1400], [46.5, 1500]]);
    f.bob = Math.sin(t * 5.4) * 8;
    f.zoom = kf(t, [[39.5, 2.62], [46.5, 3.05]]);
    f.feetScreen = kf(t, [[39.5, 1750], [46.5, 1810]]);
    f.roll = Math.sin(t * 0.9) * 0.008;

  } else if (t < 52) {
    /* 46.5-52  Still. The camera pulls right back. He is small
       and alone in a very big, very dark place. */
    f.heroY = kf(t, [[46.5, 1500], [52, 1520]]);
    f.zoom = kf(t, [[46.5, 3.05], [49, 1.30], [52, 0.90]]);
    f.feetScreen = kf(t, [[46.5, 1810], [49, 1570], [52, 1560]]);

  } else if (t < 53.5) {
    /* 52-53.5  The beat of nothing. The picture is black. */
    f.heroY = 1520; f.zoom = 0.90; f.feetScreen = 1560;

  } else {
    /* 53.5-60  The last hit. Into his eyes, then out and away. */
    f.heroY = kf(t, [[53.5, 1520], [56, 1490], [60, 1600]]);
    f.zoom = kf(t, [[53.5, 5.4], [54.2, 4.2], [56.6, 1.95], [60, 1.30]]);
    f.feetScreen = kf(t, [[53.5, 1640], [56.6, 1710], [60, 1700]]);
    f.shake = kf(t, [[53.5, 40], [54.6, 16], [57, 4], [60, 0]]);
    f.roll = kf(t, [[53.5, 0.02], [55, -0.01], [58, 0]]);
  }

  if (!f.lookAtHead) {
    f.fy = focusYFor(f.zoom, f.heroY, f.feetScreen);
  }

  s = shakeAt(t, f.shake);
  f.fx += s.x * 0.6;
  f.fy += s.y * 0.6;
  return f;
}

/* Put the camera on. Everything drawn after this is seen through
   it. depth: 0 is far away, 1 is the hero's own distance, 1.25 is
   in front of him. Only the zoom changes with depth, and that is
   what makes far things drift slowly and near things rush past. */
function applyCam(g, f, depth) {
  g.translate(W / 2, H / 2);
  g.rotate(f.roll);
  var z = (1 + (f.zoom - 1) * depth) * S;
  g.scale(z, z);
  g.translate(-f.fx, -f.fy);
}
function camPush(f, depth) { DC.save(); applyCam(DC, f, depth); }

/* ============================================================
   4. THE HERO
   He is drawn in his own little space: feet at 0, head at -640.
   Every piece is a separate shape, because shapes that overlap
   cancel each other out if they are put in one path.
   ============================================================ */

/* `hem` is where the bottom of the cape sits, in the same units as the
   body: y = 0 is the ground, y = -640 is the top of the head. So a hem
   of -150 leaves the shins and the feet showing below the cape. */
var POSE_STAND = {
  lean: 0.02, hipDrop: 0,
  armL: [44, 8], armR: [-44, 8],
  legL: [-9, 4], legR: [9, 4],
  cape: { spread: 0.22, hem: -150, drift: 0.55, wind: 1.1 }
};
var POSE_LAND = {
  lean: 0.16, hipDrop: 0.42,
  armL: [58, 78], armR: [-66, 42],
  legL: [-52, 96], legR: [34, 104],
  cape: { spread: 0.80, hem: 40, drift: -0.45, wind: 1.6 }
};
var POSE_FLOAT = {
  lean: -0.06, hipDrop: 0,
  armL: [36, 10], armR: [-36, 10],
  legL: [-3, 2], legR: [3, 2],
  cape: { spread: 1.05, hem: -110, drift: 0.20, wind: 0.9 }
};
var POSE_FISTS = {
  lean: 0.03, hipDrop: 0,
  armL: [26, 50], armR: [-26, 50],
  legL: [-9, 5], legR: [9, 5],
  cape: { spread: 0.85, hem: -195, drift: -0.30, wind: 1.7 }
};
var POSE_SPREAD = {
  lean: -0.10, hipDrop: 0,
  armL: [72, 12], armR: [-72, 12],
  legL: [-7, 2], legR: [7, 2],
  cape: { spread: 1.30, hem: -115, drift: 0.00, wind: 1.3 }
};

function copyPose(p) {
  return {
    lean: p.lean, hipDrop: p.hipDrop,
    armL: [p.armL[0], p.armL[1]], armR: [p.armR[0], p.armR[1]],
    legL: [p.legL[0], p.legL[1]], legR: [p.legR[0], p.legR[1]],
    cape: { spread: p.cape.spread, hem: p.cape.hem, drift: p.cape.drift, wind: p.cape.wind }
  };
}

function blendPose(a, b, u) {
  u = smooth(clamp(u, 0, 1));
  function mix(x, y) { return x + (y - x) * u; }
  return {
    lean: mix(a.lean, b.lean), hipDrop: mix(a.hipDrop, b.hipDrop),
    armL: [mix(a.armL[0], b.armL[0]), mix(a.armL[1], b.armL[1])],
    armR: [mix(a.armR[0], b.armR[0]), mix(a.armR[1], b.armR[1])],
    legL: [mix(a.legL[0], b.legL[0]), mix(a.legL[1], b.legL[1])],
    legR: [mix(a.legR[0], b.legR[0]), mix(a.legR[1], b.legR[1])],
    cape: {
      spread: mix(a.cape.spread, b.cape.spread),
      hem: mix(a.cape.hem, b.cape.hem),
      drift: mix(a.cape.drift, b.cape.drift),
      wind: mix(a.cape.wind, b.cape.wind)
    }
  };
}

function poseAt(t) {
  var p, ph;
  if (t < 6) { return POSE_STAND; }

  if (t < 11.5) {
    p = copyPose(POSE_STAND);
    p.cape.wind = 1.0 + 0.5 * Math.sin(t * 1.1);
    p.lean = 0.02 + 0.015 * Math.sin(t * 0.8);
    return p;
  }
  if (t < 18) {
    p = copyPose(POSE_STAND);
    p.cape.wind = 1.0 + 0.4 * Math.sin(t * 0.9);
    return p;
  }
  if (t < 25) {
    p = blendPose(POSE_LAND, POSE_STAND, clamp((t - 18.6) / 4.4, 0, 1));
    p.cape.wind = 2.4 - 1.3 * clamp((t - 18) / 4, 0, 1);
    p.cape.drift = -0.5 + 0.75 * clamp((t - 18) / 5, 0, 1);
    return p;
  }
  if (t < 32.5) {
    p = blendPose(POSE_STAND, POSE_FLOAT, clamp((t - 25) / 3.5, 0, 1));
    p.cape.spread = 0.45 + 0.70 * clamp((t - 26) / 5, 0, 1);
    p.cape.wind = 1.0 + 0.3 * Math.sin(t * 1.6);
    p.lean = -0.02 - 0.05 * clamp((t - 27) / 5, 0, 1);
    return p;
  }
  if (t < 39.5) {
    p = copyPose(POSE_FISTS);
    p.cape.wind = 1.5 + 0.6 * Math.sin(t * 3.1);
    p.cape.spread = 1.15 + 0.14 * Math.sin(t * 2.2);
    p.lean = 0.03 + 0.02 * Math.sin(t * 4.0);
    return p;
  }
  if (t < 46.5) {
    /* Walking at us, in slow motion. */
    ph = (t - 39.5) * 2.05;
    p = copyPose(POSE_STAND);
    p.legL = [-26 * Math.sin(ph), 6 + 34 * clamp(Math.sin(ph + 1.6), 0, 1)];
    p.legR = [26 * Math.sin(ph), 6 + 34 * clamp(-Math.sin(ph + 1.6), 0, 1)];
    p.armL = [28 - 24 * Math.sin(ph), 20];
    p.armR = [-28 + 24 * Math.sin(ph), 20];
    p.hipDrop = 0.03 + 0.03 * Math.abs(Math.sin(ph));
    p.lean = 0.05;
    p.cape = { spread: 0.70, hem: -120, drift: 0.62, wind: 2.2 };
    return p;
  }
  if (t < 52) {
    p = copyPose(POSE_STAND);
    p.cape.spread = 0.46; p.cape.wind = 0.7; p.cape.drift = 0.35;
    p.lean = 0.015;
    return p;
  }
  if (t < 53.5) { return POSE_STAND; }

  return blendPose(POSE_STAND, POSE_SPREAD, clamp((t - 53.5) / 1.7, 0, 1));
}

/* Add a limb: a four sided taper, thick at the top, thin at the
   ankle or wrist. */
function addLimb(p, x1, y1, x2, y2, w1, w2) {
  var dx = x2 - x1, dy = y2 - y1;
  var len = Math.sqrt(dx * dx + dy * dy) || 1;
  var nx = -dy / len, ny = dx / len;
  p.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
  p.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
  p.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2);
  p.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2);
  p.closePath();
}

function addBlob(p, x, y, r) {
  p.moveTo(x + r, y);
  p.arc(x, y, r, 0, 6.2832);
}

function addArm(p, sx, sy, ang) {
  var a1 = ang[0] * 0.01745;
  var ex = sx + Math.sin(a1) * 132;
  var ey = sy + Math.cos(a1) * 132;
  var a2 = (ang[0] + ang[1]) * 0.01745;
  var wx = ex + Math.sin(a2) * 122;
  var wy = ey + Math.cos(a2) * 122;
  addLimb(p, sx, sy, ex, ey, 54, 40);
  addBlob(p, ex, ey, 21);
  addLimb(p, ex, ey, wx, wy, 40, 29);
  addBlob(p, wx, wy, 20);
}

/* All the pieces of the hero, as separate shapes. */
function heroParts(t, pose) {
  var parts = [];
  var drop = pose.hipDrop * 130;
  var hipY = -330 + drop;
  var shY = -520 + drop * 0.72;
  var headY = -600 + drop * 0.72;
  var lean = pose.lean;

  var shLx = -95 + lean * 34, shRx = 95 + lean * 34;
  var hipLx = -42, hipRx = 42;
  var i, u, p;

  /* --- the cape, behind everything ---
     It hangs from the shoulders, flares out as it falls, and its hem
     stops short of the ground so the legs and the feet still show. */
  p = new Path2D();
  var N = 15;
  var topPts = [], botPts = [];
  var wind = pose.cape.wind, spread = pose.cape.spread, drift = pose.cape.drift;
  var hem = pose.cape.hem, tilt = -drift * 130;
  var hemHalf = 105 + spread * 115;
  /* Uneven hem lengths, so the bottom edge looks torn, not combed. */
  var jagSeed = [9, -5, 15, -13, 3, -17, 11, -7, 14, -11, 5, -14, 17, -3, 7];

  for (i = 0; i < N; i++) {
    u = i / (N - 1);
    var off = (u - 0.5) * 2;              /* -1 at the left edge, +1 at the right */
    var tx = shLx + (shRx - shLx) * u;
    topPts.push([tx, shY - 4 + 6 * Math.sin(u * 3.1)]);
    /* Each strip of the cape moves on its own little wave. */
    var wave = Math.sin(t * (2.1 + wind * 1.2) + u * 5.2) * (6 + 13 * wind) * (0.4 + 0.6 * Math.abs(off));
    var bx = off * hemHalf + drift * 230 * (1 - Math.abs(off) * 0.55) + wave;
    var jag = jagSeed[i] * (0.5 + spread * 0.5);
    var by = hem + tilt * off + jag
           + Math.sin(t * (1.5 + wind * 0.8) + u * 4.3) * (7 + 14 * wind);
    botPts.push([bx, by]);
  }
  p.moveTo(topPts[0][0], topPts[0][1]);
  for (i = 1; i < N; i++) { p.lineTo(topPts[i][0], topPts[i][1]); }

  /* Down the right hand side. It hugs the arm at the top and only
     flares out low down, so the arms stay clear of the cape. */
  var s;
  for (s = 1; s <= 4; s++) {
    var u2 = s / 4;
    p.lineTo(
      shRx + (botPts[N - 1][0] - shRx) * Math.pow(u2, 1.7) + spread * 20 * Math.sin(u2 * 3.14),
      shY + (botPts[N - 1][1] - shY) * Math.pow(u2, 0.88)
    );
  }
  /* Across the bottom, right to left. */
  for (i = N - 1; i >= 0; i--) { p.lineTo(botPts[i][0], botPts[i][1]); }
  /* Back up the left hand side. */
  for (s = 4; s >= 1; s--) {
    var u3 = s / 4;
    p.lineTo(
      shLx + (botPts[0][0] - shLx) * Math.pow(u3, 1.7) - spread * 20 * Math.sin(u3 * 3.14),
      shY + (botPts[0][1] - shY) * Math.pow(u3, 0.88)
    );
  }
  p.closePath();
  parts.push(p);

  /* --- the legs --- */
  var knLx = hipLx + Math.sin(pose.legL[0] * 0.01745) * 162;
  var knLy = hipY + Math.cos(pose.legL[0] * 0.01745) * 162;
  var anLa = (pose.legL[0] + pose.legL[1]) * 0.01745;
  var anLx = knLx + Math.sin(anLa) * 166;
  var anLy = knLy + Math.cos(anLa) * 166;
  p = new Path2D(); addLimb(p, hipLx, hipY, knLx, knLy, 64, 48); parts.push(p);
  p = new Path2D(); addBlob(p, knLx, knLy, 25); parts.push(p);
  p = new Path2D(); addLimb(p, knLx, knLy, anLx, anLy, 48, 31); parts.push(p);

  var knRx = hipRx + Math.sin(pose.legR[0] * 0.01745) * 162;
  var knRy = hipY + Math.cos(pose.legR[0] * 0.01745) * 162;
  var anRa = (pose.legR[0] + pose.legR[1]) * 0.01745;
  var anRx = knRx + Math.sin(anRa) * 166;
  var anRy = knRy + Math.cos(anRa) * 166;
  p = new Path2D(); addLimb(p, hipRx, hipY, knRx, knRy, 64, 48); parts.push(p);
  p = new Path2D(); addBlob(p, knRx, knRy, 25); parts.push(p);
  p = new Path2D(); addLimb(p, knRx, knRy, anRx, anRy, 48, 31); parts.push(p);

  /* --- the feet --- */
  p = new Path2D(); addLimb(p, anLx, anLy, anLx + 48, anLy + 15, 31, 21); parts.push(p);
  p = new Path2D(); addLimb(p, anRx, anRy, anRx + 48, anRy + 15, 31, 21); parts.push(p);

  /* --- the body --- */
  p = new Path2D();
  p.moveTo(shLx, shY);
  p.lineTo(-88 + lean * 30, shY + 58);
  p.lineTo(-62 + lean * 16, hipY - 40);
  p.lineTo(hipLx - 10, hipY);
  p.lineTo(hipRx + 10, hipY);
  p.lineTo(62 + lean * 16, hipY - 40);
  p.lineTo(88 + lean * 30, shY + 58);
  p.lineTo(shRx, shY);
  p.lineTo(shRx - 6, shY - 14);
  p.lineTo(46 + lean * 34, shY - 26);
  p.lineTo(lean * 34, shY - 32);
  p.lineTo(-46 + lean * 34, shY - 26);
  p.lineTo(shLx + 6, shY - 14);
  p.closePath();
  parts.push(p);

  /* --- the arms --- */
  p = new Path2D(); addArm(p, shLx, shY + 6, pose.armL); parts.push(p);
  p = new Path2D(); addArm(p, shRx, shY + 6, pose.armR); parts.push(p);

  /* --- the head --- */
  var hx = lean * 40 + 6;
  p = new Path2D();
  /* a head with a jaw, not a plain ball */
  p.moveTo(hx - 34, headY - 6);
  p.lineTo(hx - 26, headY - 34);
  p.lineTo(hx - 6, headY - 47);
  p.lineTo(hx + 18, headY - 42);
  p.lineTo(hx + 33, headY - 18);
  p.lineTo(hx + 36, headY + 8);
  p.lineTo(hx + 24, headY + 32);
  p.lineTo(hx + 6, headY + 44);
  p.lineTo(hx - 12, headY + 42);
  p.lineTo(hx - 26, headY + 26);
  p.lineTo(hx - 33, headY + 6);
  p.closePath();
  parts.push(p);

  /* hair, swept back off the forehead */
  p = new Path2D();
  p.moveTo(hx - 36, headY + 2);
  p.lineTo(hx - 44, headY - 26);
  p.lineTo(hx - 30, headY - 52);
  p.lineTo(hx + 4, headY - 58);
  p.lineTo(hx + 30, headY - 44);
  p.lineTo(hx + 40, headY - 18);
  p.lineTo(hx + 26, headY - 34);
  p.lineTo(hx - 2, headY - 42);
  p.lineTo(hx - 22, headY - 28);
  p.closePath();
  parts.push(p);

  /* the neck */
  p = new Path2D();
  addLimb(p, hx, headY + 38, lean * 36, shY - 18, 36, 46);
  parts.push(p);

  return parts;
}

/* Where the middle of his head is, in design measurements. */
function headAt(f, pose) {
  var drop = pose.hipDrop * 130;
  return {
    x: f.heroX + (pose.lean * 40 + 6),
    y: f.heroY + f.bob - 600 + drop * 0.72
  };
}

/* Draw him.

   He is built on his own surface first, so that all his pieces
   merge into ONE shape. Then that shape is coloured - that is
   his rim light. Then the same shape is turned black and laid
   on top, pushed a little to one side. What is left showing
   around the edge is the light coming from behind him. */
function drawHero(f, grade, pose) {
  var parts = heroParts(t_now, pose);
  var i;

  heroCtx.setTransform(1, 0, 0, 1, 0, 0);
  heroCtx.globalCompositeOperation = 'source-over';
  heroCtx.globalAlpha = 1;
  heroCtx.clearRect(0, 0, W, H);
  heroCtx.save();
  applyCam(heroCtx, f, 1);
  heroCtx.translate(f.heroX, f.heroY + f.bob);
  heroCtx.lineJoin = 'round';
  heroCtx.lineCap = 'round';
  heroCtx.fillStyle = '#ffffff';
  heroCtx.strokeStyle = '#ffffff';
  heroCtx.lineWidth = 8;
  for (i = 0; i < parts.length; i++) {
    heroCtx.fill(parts[i]);
    heroCtx.stroke(parts[i]);
  }
  heroCtx.restore();

  /* Colour the whole shape. */
  heroCtx.setTransform(1, 0, 0, 1, 0, 0);
  heroCtx.globalCompositeOperation = 'source-in';
  var g = heroCtx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, grade.rim);
  g.addColorStop(0.45, grade.accent);
  g.addColorStop(1, grade.rim);
  heroCtx.fillStyle = g;
  heroCtx.fillRect(0, 0, W, H);

  /* The camera is already baked into heroLayer, so it must go
     onto the picture as it is, with no camera of its own. */
  DC.save();
  DC.setTransform(1, 0, 0, 1, 0, 0);
  DC.globalCompositeOperation = 'source-over';

  /* Lay the bright shape down first - the glow will pick it up. */
  DC.drawImage(heroLayer, 0, 0);

  /* Turn the same shape black, and lay it on top, pushed to the
     bottom right. The bright edge left along the top and left is
     his rim light. */
  heroCtx.globalCompositeOperation = 'source-in';
  heroCtx.fillStyle = '#04050a';
  heroCtx.fillRect(0, 0, W, H);
  heroCtx.globalCompositeOperation = 'source-over';
  var off = clamp(9 * f.zoom, 11, 30) * S;
  DC.drawImage(heroLayer, off, off * 0.72);
  DC.restore();
}

/* ============================================================
   5. THE WORLD BEHIND HIM
   ============================================================ */

var cityPath = null, cityPathFar = null, groundPath = null;
var skyLayers = {};      /* clouds, drawn once for each mood */
var emberSprites = {};   /* the little round lights, drawn once */

function buildCity() {
  var r = makeRandom(4242), x, w, h;

  /* Far away, so the towers are small. */
  cityPathFar = new Path2D();
  cityPathFar.moveTo(-400, HORIZON_Y);
  x = -400;
  while (x < 1500) {
    w = 34 + r() * 52; h = 50 + r() * 150;
    cityPathFar.lineTo(x, HORIZON_Y - h);
    cityPathFar.lineTo(x + w, HORIZON_Y - h);
    x += w + 8 + r() * 26;
  }
  cityPathFar.lineTo(1500, HORIZON_Y);
  cityPathFar.closePath();

  /* Nearer, so the towers are taller. */
  cityPath = new Path2D();
  cityPath.moveTo(-400, HORIZON_Y + 40);
  x = -400;
  while (x < 1500) {
    w = 60 + r() * 90; h = 110 + r() * 300;
    cityPath.lineTo(x, HORIZON_Y + 40 - h);
    cityPath.lineTo(x + w, HORIZON_Y + 40 - h);
    x += w + 14 + r() * 40;
  }
  cityPath.lineTo(1500, HORIZON_Y + 40);
  cityPath.closePath();

  /* The ground, with a rough top edge. */
  groundPath = new Path2D();
  groundPath.moveTo(-400, HORIZON_Y + 60);
  x = -400;
  var rr = makeRandom(9797);
  while (x < 1500) {
    var gw = 40 + rr() * 120;
    groundPath.lineTo(x + gw * 0.5, HORIZON_Y + 60 - 4 - rr() * 14);
    x += gw;
    groundPath.lineTo(x, HORIZON_Y + 60 + rr() * 6);
  }
  groundPath.lineTo(1500, 2400);
  groundPath.lineTo(-400, 2400);
  groundPath.closePath();
}

/* The clouds, drawn once for each mood and then just copied. */
function buildSkyLayers() {
  var keys = ['cold', 'storm', 'teal', 'violet', 'gold', 'ember', 'white'];
  for (var k = 0; k < keys.length; k++) {
    var key = keys[k];
    var g0 = null;
    for (var name in GRADES) { if (GRADES[name].key === key) { g0 = GRADES[name]; } }
    var cv = document.createElement('canvas');
    cv.width = 700; cv.height = 1100;
    var c = cv.getContext('2d');
    var r = makeRandom(5150);
    for (var i = 0; i < 22; i++) {
      var cx = -100 + r() * 900;
      var cy = -100 + r() * 900;
      var cr = 160 + r() * 380;
      var a = 0.05 + r() * 0.11;
      var rg = c.createRadialGradient(cx, cy, 0, cx, cy, cr);
      rg.addColorStop(0, hexA(g0.rim, a));
      rg.addColorStop(1, hexA(g0.rim, 0));
      c.fillStyle = rg;
      c.beginPath();
      c.arc(cx, cy, cr, 0, 6.2832);
      c.fill();
    }
    /* Some of those soft clouds run off the edge of the canvas,
       and the cut-off would show as a hard straight line. Fade
       the whole layer away at its edges so there is no line. */
    c.globalCompositeOperation = 'destination-in';
    var edge = c.createRadialGradient(350, 550, 120, 350, 550, 620);
    edge.addColorStop(0, 'rgba(255,255,255,1)');
    edge.addColorStop(0.55, 'rgba(255,255,255,0.85)');
    edge.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = edge;
    c.fillRect(0, 0, 700, 1100);
    c.globalCompositeOperation = 'source-over';
    skyLayers[key] = cv;
  }
}

/* A small soft round light, drawn once for each mood. */
function buildEmberSprites() {
  for (var name in GRADES) {
    var g0 = GRADES[name];
    var cv = document.createElement('canvas');
    cv.width = 64; cv.height = 64;
    var c = cv.getContext('2d');
    var rg = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, hexA(g0.accent, 1));
    rg.addColorStop(0.25, hexA(g0.aura, 0.55));
    rg.addColorStop(1, hexA(g0.aura, 0));
    c.fillStyle = rg;
    c.fillRect(0, 0, 64, 64);
    emberSprites[g0.key] = cv;
  }
}

/* Lightning. Each bolt is made once and kept. */
var BOLTS = [];
function buildBolts() {
  var r = makeRandom(31337);
  var times = [6.0, 7.9, 9.6, 15.3, 21.8, 24.6, 30.4, 34.1, 36.6, 42.0, 55.2];
  for (var i = 0; i < times.length; i++) {
    var pts = [];
    var x0 = -300 + r() * 800;
    var y0 = 60 + r() * 200;
    var x1 = x0 + (r() - 0.5) * 620;
    var y1 = 1180 + r() * 260;
    splitBolt(pts, x0, y0, x1, y1, 120 + r() * 90, 6, r);
    BOLTS.push({ t: times[i], pts: pts });
  }
}

function splitBolt(out, x0, y0, x1, y1, disp, depth, r) {
  if (depth <= 0) { out.push([x0, y0], [x1, y1]); return; }
  var mx = (x0 + x1) / 2 + (r() - 0.5) * disp;
  var my = (y0 + y1) / 2 + (r() - 0.5) * disp * 0.35;
  splitBolt(out, x0, y0, mx, my, disp * 0.55, depth - 1, r);
  splitBolt(out, mx, my, x1, y1, disp * 0.55, depth - 1, r);
}

function flashAt(t) {
  var best = 0;
  for (var i = 0; i < BOLTS.length; i++) {
    var d = t - BOLTS[i].t;
    if (d < 0 || d > 0.75) { continue; }
    var v = Math.exp(-d * 13) + 0.55 * Math.exp(-Math.abs(d - 0.16) * 26);
    if (v > best) { best = v; }
  }
  return clamp(best, 0, 1);
}

/* ============================================================
   6. PARTICLES
   Their places are worked out from the time and never stored, so
   they move smoothly and never flicker.
   ============================================================ */

var embers = [], motes = [], rain = [], debris = [], sparks = [];

function buildParticles() {
  var r = makeRandom(777), i;
  for (i = 0; i < 120; i++) {
    embers.push({
      x: -500 + r() * 2100, y: r(), size: 8 + r() * 26,
      speed: 0.05 + r() * 0.16, swing: r() * 6.28, sway: 20 + r() * 60,
      bright: 0.45 + r() * 0.55
    });
  }
  for (i = 0; i < 90; i++) {
    motes.push({
      a: r() * 6.28, rad: 0.5 + r() * 1.5, rise: 0.1 + r() * 0.35,
      size: 1.6 + r() * 4.0, phase: r() * 6.28
    });
  }
  for (i = 0; i < 170; i++) {
    rain.push({ x: -400 + r() * 1900, y: r(), len: 40 + r() * 90, sp: 1.5 + r() * 2.4 });
  }
  for (i = 0; i < 60; i++) {
    debris.push({
      x: -300 + r() * 1700, size: 4 + r() * 16, rise: 0.15 + r() * 0.55,
      spin: (r() - 0.5) * 3, phase: r() * 6.28, dir: r() < 0.5 ? -1 : 1
    });
  }
  for (i = 0; i < 46; i++) {
    sparks.push({ a: r() * 6.28, sp: 0.5 + r() * 1.6, life: r(), size: 1.4 + r() * 2.6 });
  }
}

/* ============================================================
   7. THE PIECES OF THE PICTURE
   ============================================================ */

var HORIZON_Y = 1500;

function drawSky(t, grade) {
  var g = DC.createLinearGradient(0, -700, 0, 1750);
  g.addColorStop(0, grade.sky1);
  g.addColorStop(0.45, grade.sky2);
  g.addColorStop(0.78, '#05070c');
  g.addColorStop(1, '#020305');
  DC.fillStyle = g;
  DC.fillRect(-800, -800, 2800, 3100);

  /* The clouds, copied from the one we drew at the start. */
  DC.save();
  DC.globalAlpha = 0.9;
  DC.drawImage(skyLayers[grade.key], -140 + Math.sin(t * 0.05) * 40, -260, 1500, 2360);
  DC.restore();

  /* A band of light along the horizon. He stands in front of it,
     and that is what turns him into a black shape instead of a
     dark shape lost in the dark. */
  var p = Math.min(auraPower(t), 2.0);
  var hg = DC.createLinearGradient(0, HORIZON_Y - 760, 0, HORIZON_Y + 320);
  hg.addColorStop(0, hexA(grade.aura, 0));
  hg.addColorStop(0.42, hexA(grade.aura, 0.10 + 0.09 * p));
  hg.addColorStop(0.58, hexA(grade.accent, 0.18 + 0.14 * p));
  hg.addColorStop(0.72, hexA(grade.aura, 0.08 + 0.06 * p));
  hg.addColorStop(1, hexA(grade.aura, 0));
  DC.save();
  DC.globalCompositeOperation = 'lighter';
  DC.fillStyle = hg;
  DC.fillRect(-800, HORIZON_Y - 760, 2800, 1080);
  DC.restore();
}

function drawBolts(t, grade) {
  for (var i = 0; i < BOLTS.length; i++) {
    var b = BOLTS[i];
    var d = t - b.t;
    if (d < 0 || d > 0.75) { continue; }
    var a = clamp(Math.exp(-d * 9) + 0.4 * Math.exp(-Math.abs(d - 0.16) * 20), 0, 1);
    DC.save();
    DC.globalCompositeOperation = 'lighter';
    DC.lineJoin = 'round';
    for (var pass = 0; pass < 2; pass++) {
      DC.strokeStyle = pass === 0
        ? hexA(grade.accent, a * 0.35)
        : 'rgba(255,255,255,' + (a * 0.9) + ')';
      DC.lineWidth = pass === 0 ? 26 : 5;
      DC.beginPath();
      DC.moveTo(b.pts[0][0], b.pts[0][1]);
      for (var p = 1; p < b.pts.length; p++) { DC.lineTo(b.pts[p][0], b.pts[p][1]); }
      DC.stroke();
    }
    DC.restore();
  }
}

/* The city. The buildings need a bright top edge or they just
   disappear into the dark. */
function drawCity(grade, t) {
  DC.fillStyle = '#070a14';
  DC.fill(cityPathFar);
  DC.save();
  DC.strokeStyle = hexA(grade.rim, 0.16);
  DC.lineWidth = 2;
  DC.stroke(cityPathFar);
  DC.restore();

  DC.fillStyle = '#030408';
  DC.fill(cityPath);
  DC.save();
  DC.strokeStyle = hexA(grade.rim, 0.26);
  DC.lineWidth = 2.5;
  DC.stroke(cityPath);
  DC.restore();

  DC.fillStyle = '#020306';
  DC.fill(groundPath);
  DC.save();
  DC.strokeStyle = hexA(grade.rim, 0.22);
  DC.lineWidth = 3;
  DC.stroke(groundPath);
  DC.restore();
}

/* The big soft light behind him. This is what makes him look
   like he is standing in front of something powerful. */
function drawBackLight(t, grade, f) {
  var power = auraPower(t);
  var cx = f.heroX, cy = f.heroY - 380;
  var rad = 620 + 460 * Math.min(power, 1.6);
  var a = Math.min(0.42, 0.15 + 0.17 * power);

  DC.save();
  DC.globalCompositeOperation = 'lighter';
  var rg = DC.createRadialGradient(cx, cy, 0, cx, cy, rad);
  rg.addColorStop(0, hexA(grade.accent, a));
  rg.addColorStop(0.45, hexA(grade.aura, a * 0.45));
  rg.addColorStop(1, hexA(grade.aura, 0));
  DC.fillStyle = rg;
  DC.beginPath();
  /* Taller than it is wide, because the picture is tall. */
  DC.ellipse(cx, cy, rad, rad * 1.3, 0, 0, 6.2832);
  DC.fill();
  DC.restore();
}

/* Long beams of light fanning out from behind him. This is the
   thing that says "aura". */
function drawBeams(t, grade, f) {
  var power = auraPower(t);
  if (power <= 0.55) { return; }
  var cx = f.heroX, cy = f.heroY - 400;
  var n = 14;
  var spin = t * 0.09;
  var reach = Math.min(power, 1.8);

  DC.save();
  DC.globalCompositeOperation = 'lighter';
  for (var i = 0; i < n; i++) {
    var a0 = spin + (i / n) * 6.2832;
    var w = 0.030 + 0.014 * Math.sin(t * 0.9 + i * 2.1);
    var len = 900 + 420 * Math.sin(t * 0.7 + i);
    var al = 0.030 * reach * (0.6 + 0.4 * Math.sin(t * 1.3 + i * 1.7));
    if (al <= 0.003) { continue; }
    var g = DC.createLinearGradient(cx, cy, cx + Math.cos(a0) * len, cy + Math.sin(a0) * len);
    g.addColorStop(0, hexA(grade.accent, al));
    g.addColorStop(0.4, hexA(grade.aura, al * 0.5));
    g.addColorStop(1, hexA(grade.aura, 0));
    DC.fillStyle = g;
    DC.beginPath();
    DC.moveTo(cx, cy);
    DC.lineTo(cx + Math.cos(a0 - w) * len, cy + Math.sin(a0 - w) * len);
    DC.lineTo(cx + Math.cos(a0 + w) * len, cy + Math.sin(a0 + w) * len);
    DC.closePath();
    DC.fill();
  }
  DC.restore();
}

function auraPower(t) {
  if (t < 11.5) { return 0.10 + 0.06 * (t / 11.5); }
  if (t < 18) { return kf(t, [[11.5, 0.16], [13, 0.6], [18, 0.65]]); }
  if (t < 25) { return kf(t, [[18, 1.1], [20, 0.75], [25, 0.65]]); }
  if (t < 32.5) { return 0.65 + 0.45 * ((t - 25) / 7.5); }
  if (t < 39.5) { return 1.55 + 0.25 * Math.sin(t * 6.0); }
  if (t < 46.5) { return 1.05; }
  if (t < 52) { return 0.35; }
  if (t < 53.5) { return 0; }
  return kf(t, [[53.5, 2.8], [56.5, 1.5], [60, 0.45]]);
}

/* Rings pushing out of him, one after another, plus little
   lights floating up around him. */
function drawAura(t, grade, f) {
  var power = auraPower(t);
  if (power <= 0.02) { return; }
  var cx = f.heroX, cy = f.heroY - 430;

  DC.save();
  DC.globalCompositeOperation = 'lighter';

  for (var i = 0; i < 4; i++) {
    var ph = ((t * 0.55) + i / 4) % 1;
    var rr = 150 + ph * 900;
    var al = (1 - ph) * (1 - ph) * 0.5 * power;
    DC.strokeStyle = hexA(grade.aura, al);
    DC.lineWidth = 6 - ph * 4;
    DC.beginPath();
    DC.ellipse(cx, cy, rr, rr * 1.18, 0, 0, 6.2832);
    DC.stroke();
  }

  for (var m = 0; m < motes.length; m++) {
    var mo = motes[m];
    var rise = (t * mo.rise) % 1;
    var my = f.heroY + 260 - rise * 950;
    var mx = cx + Math.cos(mo.a + t * 0.6 + mo.phase) * mo.rad * 300;
    var ma = Math.sin(rise * 3.14159) * 0.75 * power;
    DC.fillStyle = hexA(grade.accent, ma);
    DC.beginPath();
    DC.arc(mx, my, mo.size, 0, 6.2832);
    DC.fill();
  }
  DC.restore();
}

/* His eyes. */
function drawEyes(t, grade, f, pose, strength) {
  if (strength <= 0.02) { return; }
  var hp = headAt(f, pose);
  var eye = 13, gap = 26;

  DC.save();
  DC.globalCompositeOperation = 'lighter';
  for (var s = -1; s <= 1; s += 2) {
    var ex = hp.x + s * gap + 6;
    var ey = hp.y + 6;
    /* A small tight glow, so the two eyes stay two eyes and do
       not blur into one big ball of light. */
    var g = DC.createRadialGradient(ex, ey, 0, ex, ey, eye * 3.6);
    g.addColorStop(0, 'rgba(255,255,255,' + (0.95 * strength) + ')');
    g.addColorStop(0.24, hexA(grade.accent, 0.5 * strength));
    g.addColorStop(1, hexA(grade.aura, 0));
    DC.fillStyle = g;
    DC.beginPath();
    DC.arc(ex, ey, eye * 3.6, 0, 6.2832);
    DC.fill();

    DC.fillStyle = 'rgba(255,255,255,' + clamp(strength, 0, 1) + ')';
    DC.beginPath();
    DC.ellipse(ex, ey, eye, eye * 0.50, -0.16 * s, 0, 6.2832);
    DC.fill();
  }
  DC.restore();
}

function eyesStrength(t) {
  if (t < 11.5) { return 0; }
  if (t < 13) { return clamp((t - 11.9) / 0.9, 0, 1) * 0.95; }
  if (t < 18) { return 0.95; }
  if (t < 25) { return 0.8; }
  if (t < 52) { return 0.65; }
  if (t < 53.5) { return 0; }
  return kf(t, [[53.5, 1.5], [56, 1.05], [60, 0.2]]);
}

function drawRain(t, grade, amount) {
  if (amount <= 0.01) { return; }
  DC.save();
  DC.strokeStyle = hexA(grade.accent, 0.30 * amount);
  DC.lineWidth = 1.5;
  DC.beginPath();
  for (var i = 0; i < rain.length; i++) {
    var d = rain[i];
    var y = ((d.y * 3000 + t * d.sp * 1500) % 3000) - 400;
    var x = d.x + Math.sin(t * 0.3 + i) * 20;
    DC.moveTo(x, y);
    DC.lineTo(x - 14, y + d.len);
  }
  DC.stroke();
  DC.restore();
}

/* Waves blasting out along the ground when he lands. */
function drawShockwave(t, grade, f) {
  var times = [18.0, 18.38, 25.0, 33.0, 53.55];
  for (var k = 0; k < times.length; k++) {
    var d = t - times[k];
    if (d < 0 || d > 2.2) { continue; }
    var u = d / 2.2;
    var r = 80 + u * 1500;
    var a = (1 - u) * (1 - u) * 0.55;
    DC.save();
    DC.globalCompositeOperation = 'lighter';
    DC.strokeStyle = hexA(grade.accent, a);
    DC.lineWidth = 14 * (1 - u) + 2;
    DC.beginPath();
    DC.ellipse(f.heroX, f.heroY + 30, r, r * 0.20, 0, 0, 6.2832);
    DC.stroke();
    DC.strokeStyle = hexA(grade.aura, a * 0.6);
    DC.lineWidth = 34 * (1 - u) + 3;
    DC.stroke();
    DC.restore();
  }
}

/* Broken stone floating up around him. */
function drawDebris(t, grade, amount) {
  if (amount <= 0.01) { return; }
  for (var i = 0; i < debris.length; i++) {
    var d = debris[i];
    var life = (t * d.rise + d.phase) % 1;
    var y = 1620 - life * 1250;
    var x = d.x + Math.sin(t * 0.7 + d.phase) * 70 + d.dir * life * 120;
    var a = Math.sin(life * 3.14159) * 0.85 * amount;
    DC.save();
    DC.globalAlpha = clamp(a, 0, 1);
    DC.translate(x, y);
    DC.rotate(d.phase + t * d.spin);
    DC.fillStyle = '#1a1c22';
    DC.strokeStyle = hexA(grade.rim, 0.7);
    DC.lineWidth = 2.5;
    DC.beginPath();
    DC.moveTo(-d.size, -d.size * 0.6);
    DC.lineTo(d.size * 0.8, -d.size);
    DC.lineTo(d.size, d.size * 0.5);
    DC.lineTo(-d.size * 0.5, d.size);
    DC.closePath();
    DC.fill();
    DC.stroke();
    DC.restore();
  }
}

/* Floating sparks and embers. */
function drawEmbers(t, grade, amount) {
  if (amount <= 0.01) { return; }
  var sprite = emberSprites[grade.key];
  DC.save();
  DC.globalCompositeOperation = 'lighter';
  for (var i = 0; i < embers.length; i++) {
    var e = embers[i];
    var life = (t * e.speed + e.y) % 1;
    var y = 2100 - life * 2500;
    var x = e.x + Math.sin(t * 0.8 + e.swing) * e.sway;
    var a = Math.sin(life * 3.14159) * e.bright * amount;
    var flick = 0.7 + 0.3 * Math.sin(t * 9 + i);
    DC.globalAlpha = clamp(a * flick, 0, 1);
    DC.drawImage(sprite, x - e.size, y - e.size, e.size * 2, e.size * 2);
  }
  DC.restore();
}

function drawSparks(t, grade, f, amount) {
  if (amount <= 0.01) { return; }
  var cx = f.heroX, cy = f.heroY - 400;
  DC.save();
  DC.globalCompositeOperation = 'lighter';
  for (var i = 0; i < sparks.length; i++) {
    var s = sparks[i];
    var life = (t * s.sp + s.life) % 1;
    var r = life * 540;
    var ang = s.a + t * 1.3;
    var x = cx + Math.cos(ang) * r;
    var y = cy + Math.sin(ang) * r * 1.2;
    var a = (1 - life) * 0.8 * amount;
    DC.strokeStyle = hexA(grade.accent, a);
    DC.lineWidth = s.size * 1.6;
    DC.beginPath();
    DC.moveTo(x, y);
    DC.lineTo(x + Math.cos(ang) * 28, y + Math.sin(ang) * 28);
    DC.stroke();
  }
  DC.restore();
}

/* Streaks flying past, for the fastest moments. */
function drawSpeedLines(t, grade, f, amount) {
  if (amount <= 0.01) { return; }
  var cx = f.fx, cy = f.fy;
  DC.save();
  DC.globalCompositeOperation = 'lighter';
  DC.strokeStyle = hexA(grade.accent, 0.16 * amount);
  for (var i = 0; i < 70; i++) {
    var a = (i / 70) * 6.2832 + Math.sin(t * 3 + i) * 0.05;
    var r0 = 500 + ((i * 137 + t * 900) % 700);
    var len = 90 + (i % 5) * 60;
    DC.lineWidth = 1 + (i % 3);
    DC.beginPath();
    DC.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    DC.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len));
    DC.stroke();
  }
  DC.restore();
}

/* The huge light in the very last shot. */
function drawFinalSun(t, grade, f) {
  var u = clamp((t - 53.5) / 2.6, 0, 1);
  var power = kf(t, [[53.5, 0], [53.78, 1.35], [55, 1.0], [60, 0.28]]);
  if (power <= 0.01) { return; }
  var cx = f.heroX, cy = f.heroY - 470;
  var r = 220 + 900 * u;

  DC.save();
  DC.globalCompositeOperation = 'lighter';
  var g = DC.createRadialGradient(cx, cy, 0, cx, cy, r);
  /* A small white hot middle, and a wide soft glow around it, so
     he stays a black shape in front of the light. */
  g.addColorStop(0, 'rgba(255,255,255,' + (power * 0.95).toFixed(3) + ')');
  g.addColorStop(0.09, hexA(grade.accent, power * 0.62));
  g.addColorStop(0.30, hexA(grade.aura, power * 0.26));
  g.addColorStop(1, hexA(grade.aura, 0));
  DC.fillStyle = g;
  DC.beginPath();
  DC.arc(cx, cy, r, 0, 6.2832);
  DC.fill();
  DC.restore();
}

/* ============================================================
   8. HOW MUCH OF EACH EFFECT, AT THIS MOMENT
   ============================================================ */

function emberAmount(t) {
  if (t < 6) { return 0.10 + 0.12 * (t / 6); }
  if (t < 18) { return 0.22; }
  if (t < 25) { return 1.7; }
  if (t < 32.5) { return 0.9; }
  if (t < 39.5) { return 1.6; }
  if (t < 46.5) { return 1.4; }
  if (t < 52) { return 0.35; }
  if (t < 53.5) { return 0; }
  return 2.1;
}
function debrisAmount(t) {
  if (t < 18) { return 0; }
  if (t < 25) { return kf(t, [[18, 1.7], [20, 1.0], [25, 0.35]]); }
  if (t < 32.5) { return 0.35; }
  if (t < 39.5) { return 0.85; }
  if (t < 46.5) { return 0.5; }
  return 0;
}
function rainAmount(t) {
  if (t < 5.5) { return 0; }
  if (t < 11.5) { return kf(t, [[5.5, 0], [7, 0.95], [11.5, 0.6]]); }
  if (t < 18) { return 0.6; }
  if (t < 32.5) { return kf(t, [[18, 0.5], [25, 0.25], [32.5, 0.15]]); }
  return 0;
}
function sparkAmount(t) {
  if (t < 11.5) { return 0; }
  if (t < 18) { return 0.5; }
  if (t < 25) { return 1.3; }
  if (t < 32.5) { return 0.9; }
  if (t < 39.5) { return 1.7; }
  if (t < 46.5) { return 0.6; }
  return 0;
}
function speedAmount(t) {
  if (t < 17.8 || t > 25) { return 0; }
  return kf(t, [[17.8, 0], [18.2, 1], [19.4, 0.35], [25, 0]]);
}
function bloomAmount(t) {
  if (t < 11.5) { return 0.30; }
  if (t < 18) { return 0.42; }
  if (t < 25) { return 0.62; }
  if (t < 32.5) { return 0.55; }
  if (t < 39.5) { return 0.68; }
  if (t < 46.5) { return 0.60; }
  if (t < 52) { return 0.34; }
  if (t < 53.5) { return 0.15; }
  return 0.85;
}

/* How bright the whole picture is. The first seconds are almost
   dark: one small light in a black room. */
function exposureAt(t) {
  if (t < 2) { return kf(t, [[0, 0.05], [2, 0.34]]); }
  if (t < 6) { return kf(t, [[2, 0.34], [4.5, 0.6], [6, 1]]); }
  return 1;
}

/* ============================================================
   9. THE GLOW
   A small copy of the picture is blurred, and only the bright
   parts are kept by multiplying it by itself twice. Laid back
   on top, that is what makes light look like it is spilling.
   ============================================================ */

function doBloom(amount) {
  if (amount <= 0.01) { return; }
  var bw = bloomLayer.width, bh = bloomLayer.height;

  bloomCtx.setTransform(1, 0, 0, 1, 0, 0);
  bloomCtx.globalCompositeOperation = 'source-over';
  bloomCtx.globalAlpha = 1;
  bloomCtx.clearRect(0, 0, bw, bh);
  bloomCtx.drawImage(DC.canvas, 0, 0, bw, bh);
  /* Multiplying by itself twice keeps only the brightest parts. */
  bloomCtx.globalCompositeOperation = 'multiply';
  bloomCtx.drawImage(bloomLayer, 0, 0);
  bloomCtx.drawImage(bloomLayer, 0, 0);

  /* Blur it while it is still small - much faster than blurring
     the full size picture. */
  bloomBlurCtx.setTransform(1, 0, 0, 1, 0, 0);
  bloomBlurCtx.globalCompositeOperation = 'source-over';
  bloomBlurCtx.clearRect(0, 0, bw, bh);
  bloomBlurCtx.filter = 'blur(4px)';
  bloomBlurCtx.drawImage(bloomLayer, 0, 0);
  bloomBlurCtx.filter = 'none';

  DC.save();
  DC.globalCompositeOperation = 'lighter';
  DC.globalAlpha = clamp(amount, 0, 1);
  DC.drawImage(bloomBlur, 0, 0, W, H);
  DC.restore();
}

/* ============================================================
   10. THE FINISHING TOUCHES
   ============================================================ */

function buildFinish() {
  vignette = document.createElement('canvas');
  vignette.width = 540; vignette.height = 960;
  var vc = vignette.getContext('2d');
  var g = vc.createRadialGradient(270, 430, 130, 270, 480, 640);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(0.62, 'rgba(0,0,0,0.20)');
  g.addColorStop(1, 'rgba(0,0,0,0.84)');
  vc.fillStyle = g;
  vc.fillRect(0, 0, 540, 960);

  grainTile = document.createElement('canvas');
  grainTile.width = 160; grainTile.height = 160;
  var gc = grainTile.getContext('2d');
  var img = gc.createImageData(160, 160);
  var r = makeRandom(1234);
  for (var i = 0; i < img.data.length; i += 4) {
    var v = 80 + r() * 110;
    img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  gc.putImageData(img, 0, 0);
}

function drawFinish(t, grade) {
  DC.save();
  DC.globalAlpha = 0.95;
  DC.drawImage(vignette, 0, 0, W, H);
  DC.restore();

  /* Film grain. It shifts every frame, like real film. */
  DC.save();
  DC.globalCompositeOperation = 'overlay';
  DC.globalAlpha = 0.06;
  var tile = 160 * S;
  var ox = -((t * 331) % 160) * S;
  var oy = -((t * 197) % 160) * S;
  for (var y = oy; y < H; y += tile) {
    for (var x = ox; x < W; x += tile) {
      DC.drawImage(grainTile, x, y, tile, tile);
    }
  }
  DC.restore();

  /* The blue streak a film camera lens makes across bright light. */
  if (grade === GRADES.gold || grade === GRADES.ember || grade === GRADES.white) {
    var a = t > 53.5 ? 0.24 : 0.11;
    var lg = DC.createLinearGradient(0, 760, 0, 1160);
    lg.addColorStop(0, 'rgba(120,180,255,0)');
    lg.addColorStop(0.5, 'rgba(150,200,255,' + a + ')');
    lg.addColorStop(1, 'rgba(120,180,255,0)');
    DC.save();
    DC.globalCompositeOperation = 'lighter';
    DC.fillStyle = lg;
    DC.fillRect(0, 760, W, 400);
    DC.restore();
  }
}

/* ============================================================
   11. DRAWING ONE FRAME
   ============================================================ */

var t_now = 0;

function reelDraw(t) {
  if (!DC) { return; }
  t_now = t;

  var f = frameAt(t);
  var grade = gradeAt(t);
  var pose = poseAt(t);

  DC.setTransform(1, 0, 0, 1, 0, 0);
  DC.globalAlpha = 1;
  DC.globalCompositeOperation = 'source-over';
  DC.filter = 'none';
  DC.fillStyle = '#000';
  DC.fillRect(0, 0, W, H);

  /* ---- far away: sky and lightning ---- */
  camPush(f, 0.30);
  drawSky(t, grade);
  drawBolts(t, grade);
  DC.restore();

  /* ---- the city ---- */
  camPush(f, 0.58);
  drawCity(grade, t);
  DC.restore();

  /* ---- the opening is almost dark: the world is barely there,
     and the only light is the one small spark ---- */
  var expo = exposureAt(t);
  if (expo < 0.999) {
    DC.fillStyle = 'rgba(0,0,0,' + (1 - expo).toFixed(3) + ')';
    DC.fillRect(0, 0, W, H);
  }

  /* ---- light behind him, his beams and his aura ---- */
  camPush(f, 1);
  drawBackLight(t, grade, f);
  drawBeams(t, grade, f);
  drawAura(t, grade, f);
  DC.restore();

  /* ---- the hero ---- */
  camPush(f, 1);
  if (t >= 53.5) { drawFinalSun(t, grade, f); }
  drawHero(f, grade, pose);
  drawSparks(t, grade, f, sparkAmount(t));
  drawShockwave(t, grade, f);
  DC.restore();

  /* ---- things in front of him ---- */
  camPush(f, 1.22);
  drawRain(t, grade, rainAmount(t));
  drawEmbers(t, grade, emberAmount(t));
  drawDebris(t, grade, debrisAmount(t));
  drawSpeedLines(t, grade, f, speedAmount(t));
  DC.restore();

  /* ---- his eyes, always on top of him ---- */
  camPush(f, 1);
  drawEyes(t, grade, f, pose, eyesStrength(t));
  DC.restore();

  doBloom(bloomAmount(t));

  /* ---- the lightning flash washes over everything ---- */
  var fl = flashAt(t);
  if (fl > 0.01) {
    DC.save();
    DC.globalCompositeOperation = 'lighter';
    DC.fillStyle = 'rgba(200,225,255,' + (fl * 0.30).toFixed(3) + ')';
    DC.fillRect(0, 0, W, H);
    DC.restore();
  }

  drawFinish(t, grade);

  /* ---- fade in at the start, the black beat, and the end ---- */
  var fade = 0;
  if (t < 1.8) { fade = 1 - t / 1.8; }
  if (t > 58.2) { fade = Math.max(fade, (t - 58.2) / 1.8); }
  if (t >= 51.7 && t < 52) { fade = Math.max(fade, (t - 51.7) / 0.3); }
  if (t >= 52 && t < 53.5) { fade = 1; }
  if (t >= 53.5 && t < 53.62) { fade = 1 - (t - 53.5) / 0.12; }
  if (fade > 0.001) {
    DC.fillStyle = 'rgba(0,0,0,' + clamp(fade, 0, 1).toFixed(3) + ')';
    DC.fillRect(0, 0, W, H);
  }

  /* Thin black edges, top and bottom, like a film frame. */
  DC.fillStyle = 'rgba(0,0,0,0.5)';
  DC.fillRect(0, 0, W, 5 * S);
  DC.fillRect(0, H - 5 * S, W, 5 * S);
}

/* ============================================================
   12. STARTING UP
   ============================================================ */

function reelInit(canvas, realW, realH) {
  DC = canvas.getContext('2d');
  W = realW; H = realH;
  S = W / REEL_W;
  canvas.width = W;
  canvas.height = H;

  heroLayer = document.createElement('canvas');
  heroLayer.width = W; heroLayer.height = H;
  heroCtx = heroLayer.getContext('2d');

  bloomLayer = document.createElement('canvas');
  bloomLayer.width = Math.max(2, Math.round(W / 5));
  bloomLayer.height = Math.max(2, Math.round(H / 5));
  bloomCtx = bloomLayer.getContext('2d');

  bloomBlur = document.createElement('canvas');
  bloomBlur.width = bloomLayer.width;
  bloomBlur.height = bloomLayer.height;
  bloomBlurCtx = bloomBlur.getContext('2d');

  buildCity();
  buildSkyLayers();
  buildEmberSprites();
  buildBolts();
  buildParticles();
  buildFinish();

  reelDraw(0);
}

if (typeof window !== 'undefined') {
  window.reelInit = reelInit;
  window.reelDraw = reelDraw;
  window.REEL_SECONDS = REEL_SECONDS;
}
