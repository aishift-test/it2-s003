// Two small extras.

// 1. The menu button at the top opens and closes the menu.
var burger = document.getElementById('burger');
var menu = document.getElementById('menu');

if (burger && menu) {
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close the menu after a link is picked.
  menu.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

// 2. When one FAQ answer opens, close the others.
document.querySelectorAll('.faq-item').forEach(function (item) {
  item.addEventListener('toggle', function () {
    if (!item.open) return;

    document.querySelectorAll('.faq-item').forEach(function (other) {
      if (other !== item) other.open = false;
    });
  });
});
