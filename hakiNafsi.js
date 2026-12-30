(function () {
  var body = document.body;
  var sidebar = document.getElementById("sidebar");
  var toggle = document.querySelector(".hamburger");
  var closeButton = document.querySelector(".close");

  function setMenu(open) {
    if (!sidebar || !toggle) return;
    sidebar.classList.toggle("is-open", open);
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    (open ? closeButton : toggle).focus();
  }

  if (sidebar && toggle) {
    toggle.addEventListener("click", function () {
      setMenu(true);
    });

    if (closeButton) {
      closeButton.addEventListener("click", function () {
        setMenu(false);
      });
    }

    sidebar.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        sidebar.classList.remove("is-open");
        body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
        setMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && sidebar.classList.contains("is-open")) {
        sidebar.classList.remove("is-open");
        body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll(".image_logo").forEach(function (img) {
    img.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    });
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var phone = "96171518385";

      var text = "Name: " + name + "\nEmail: " + email + "\nMessage: " + message;

      window.open(
        "https://wa.me/" + phone + "?text=" + encodeURIComponent(text),
        "_blank",
        "noopener"
      );

      form.reset();
    });
  }
})();
