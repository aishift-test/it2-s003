/* ============================================================
   2029 Vision Board - the working part.

   What it does:
   1. Shows how many days are left until 2029.
   2. Lets you add a dream, with a picture if you want one.
   3. Keeps every dream in this browser (localStorage), so the
      board is still there when you come back tomorrow.
   4. Lets you remove one dream, or clear the whole board.

   Pictures are made smaller before they are saved. A phone
   photo is many megabytes; the browser only gives us about
   five, so we shrink every picture to fit.
   ============================================================ */

(function () {
  "use strict";

  var STORE_KEY = "vision-board-2029";

  // How big a saved picture may be, in pixels, on its longest side.
  var PIC_MAX = 900;
  // How much the saved picture is squeezed. 0.72 looks fine and is small.
  var PIC_QUALITY = 0.72;

  var form = document.getElementById("add-form");
  var textBox = document.getElementById("dream-text");
  var picBox = document.getElementById("dream-pic");
  var note = document.getElementById("form-note");
  var grid = document.getElementById("grid");
  var empty = document.getElementById("empty");
  var count = document.getElementById("count");
  var clearAll = document.getElementById("clear-all");
  var countdown = document.getElementById("countdown");

  // Every dream looks like this:
  //   { id: "k3f9", text: "run a half marathon", pic: "data:image/jpeg;..." }
  // "pic" may be an empty string when there is no picture.
  var dreams = [];

  /* ---------- the countdown ---------- */

  function showCountdown() {
    var start = new Date(2029, 0, 1);            // 1 January 2029
    var days = Math.ceil((start - new Date()) / 86400000);

    if (days > 1) {
      countdown.textContent = days.toLocaleString() + " days to go";
    } else if (days === 1) {
      countdown.textContent = "1 day to go";
    } else {
      countdown.textContent = "2029 is here";
    }
  }

  /* ---------- saving and loading ---------- */

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(dreams));
      return true;
    } catch (err) {
      // The browser storage is full. Say so in plain words.
      say("The board is full. Remove a picture, then try again.", true);
      return false;
    }
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var saved = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(saved)) return;
      dreams = saved.filter(function (d) {
        return d && typeof d.text === "string";
      });
    } catch (err) {
      dreams = [];   // damaged data. Start clean rather than break the page.
    }
  }

  /* ---------- drawing the board ---------- */

  function draw() {
    grid.textContent = "";   // empty the list, then build it again

    dreams.forEach(function (dream) {
      grid.appendChild(makeCard(dream));
    });

    empty.hidden = dreams.length > 0;
    clearAll.hidden = dreams.length === 0;
    count.textContent = dreams.length === 1
      ? "1 dream"
      : dreams.length + " dreams";
  }

  function makeCard(dream) {
    var card = document.createElement("li");
    card.className = "card";

    if (dream.pic) {
      var box = document.createElement("div");
      box.className = "card-pic";
      var img = document.createElement("img");
      img.src = dream.pic;
      img.alt = "";                 // the words below already say what it is
      img.loading = "lazy";
      box.appendChild(img);
      card.appendChild(box);
    } else {
      card.className += " card-no-pic";
    }

    // textContent, never innerHTML: whatever you type stays plain words,
    // so nothing you type can break the page.
    var words = document.createElement("p");
    words.className = "card-text";
    words.textContent = dream.text;
    card.appendChild(words);

    var del = document.createElement("button");
    del.className = "del";
    del.type = "button";
    del.textContent = "×";     // a multiplication sign, used as a cross
    del.setAttribute("aria-label", "Remove: " + dream.text);
    del.addEventListener("click", function () {
      remove(dream.id);
    });
    card.appendChild(del);

    return card;
  }

  /* ---------- adding and removing ---------- */

  function makeId() {
    return Math.random().toString(36).slice(2, 9);
  }

  // Gives back true when the dream was added and saved.
  function add(text, pic) {
    dreams.push({ id: makeId(), text: text, pic: pic || "" });
    if (!save()) {
      dreams.pop();                 // the save failed, so do not show it
      return false;
    }
    draw();
    return true;
  }

  function remove(id) {
    dreams = dreams.filter(function (d) { return d.id !== id; });
    save();
    draw();
  }

  /* ---------- making a picture small ---------- */

  // Turns the chosen file into a small JPEG. Gives back a promise.
  function shrink(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();

      reader.onload = function () {
        var img = new Image();

        img.onload = function () {
          var w = img.naturalWidth;
          var h = img.naturalHeight;
          var scale = Math.min(1, PIC_MAX / Math.max(w, h));
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));

          var ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", PIC_QUALITY));
        };

        img.onerror = function () { reject(new Error("bad image")); };
        img.src = reader.result;
      };

      reader.onerror = function () { reject(new Error("bad file")); };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- small helpers ---------- */

  function say(message, isBad) {
    note.textContent = message;
    note.className = isBad ? "note is-bad" : "note";
  }

  /* ---------- the form ---------- */

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var text = textBox.value.trim();
    if (!text) {
      say("Please write a few words first.", true);
      textBox.focus();
      return;
    }

    var file = picBox.files && picBox.files[0];
    if (!file) {
      if (add(text, "")) {
        form.reset();
        say("Added. It is on the board.");
      }
      textBox.focus();
      return;
    }

    say("Getting the picture ready...");

    shrink(file)
      .then(function (small) {
        if (add(text, small)) {
          form.reset();
          say("Added, with your picture.");
        }
      })
      .catch(function () {
        // Still keep the dream, just without the picture.
        if (add(text, "")) {
          form.reset();
          say("That picture could not be read, so I saved the words only.", true);
        }
      })
      .then(function () {
        textBox.focus();
      });
  });

  clearAll.addEventListener("click", function () {
    var sure = window.confirm(
      "Remove all " + dreams.length + " dreams from the board? This cannot be undone."
    );
    if (!sure) return;
    dreams = [];
    save();
    draw();
    say("The board is empty again.");
  });

  /* ---------- start ---------- */

  load();
  draw();
  showCountdown();
  setInterval(showCountdown, 60000);   // the number changes at midnight
})();
