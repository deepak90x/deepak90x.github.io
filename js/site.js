/* The only script file on the site.
   Shows the "Top" button once the page has been scrolled a little.
   Each page also has one line in its <head> that adds the class "js" to the
   <html> element, so the button starts hidden only when scripts can run.
   Without JavaScript the button is simply always visible. */
(function () {
  var button = document.querySelector(".to-top");
  if (!button) { return; }
  function update() {
    button.classList.toggle("is-visible", window.scrollY > 600);
  }
  update();
  window.addEventListener("scroll", update, { passive: true });
})();
