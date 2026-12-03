// Small extra: when one FAQ answer opens, close the others.
// This keeps the list short so the reader is never lost.

document.querySelectorAll('.faq-item').forEach(function (item) {
  item.addEventListener('toggle', function () {
    if (!item.open) return;

    document.querySelectorAll('.faq-item').forEach(function (other) {
      if (other !== item) other.open = false;
    });
  });
});
