function loadComponent(placeholder, fileName) {
  var container = document.querySelector(placeholder);

  if (container === null) {
    return;
  }

  fetch(fileName)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Could not load " + fileName);
      }

      return response.text();
    })
    .then(function (html) {
      container.innerHTML = html;

      if (placeholder === '[data-component="navbar"]') {
        setupNavbar();
      }
    })
    .catch(function (error) {
      console.log("Component loading error:", error);
    });
}

function setupNavbar() {
  var navbar = document.querySelector(".main-navbar");
  var menuButton = document.querySelector(".menu-toggle");
  var menuLinks = document.querySelectorAll(".menu-links a");

  if (navbar === null || menuButton === null) {
    return;
  }

  menuButton.addEventListener("click", function () {
    var menuIsOpen = navbar.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", menuIsOpen);

    if (menuIsOpen) {
      menuButton.setAttribute("aria-label", "Close navigation menu");
    } else {
      menuButton.setAttribute("aria-label", "Open navigation menu");
    }
  });

  for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
      navbar.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    });
  }
}

function loadNavbar() {
  loadComponent('[data-component="navbar"]', "components/navbar.html");
}

function loadFooter() {
  loadComponent('[data-component="footer"]', "components/footer.html");
}

loadNavbar();
loadFooter();
