document.addEventListener("DOMContentLoaded", () => {
  const btnOpenDrawer = document.getElementById("btnOpenDrawer");
  const btnCloseDrawer = document.getElementById("btnCloseDrawer");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const btnToggleSearch = document.getElementById("btnToggleMobileSearch");
  const mobileSearchBar = document.getElementById("mobileSearchBar");
  const btnScrollTop = document.getElementById("btnScrollTop");

  function openDrawer() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    btnOpenDrawer.setAttribute("aria-expanded", "true");
    backdrop.hidden = false;
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    btnOpenDrawer.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
  }

  if (btnOpenDrawer && btnCloseDrawer && backdrop) {
    btnOpenDrawer.addEventListener("click", openDrawer);
    btnCloseDrawer.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
  }

  document.querySelectorAll(".drawer__accordion").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const subMenu = btn.nextElementSibling;
      const plusIcon = btn.querySelector(".drawer__plus");

      btn.setAttribute("aria-expanded", String(!expanded));
      if (subMenu) subMenu.classList.toggle("is-open", !expanded);
      if (plusIcon) plusIcon.textContent = expanded ? "+" : "−";
    });
  });

  if (btnToggleSearch && mobileSearchBar) {
    btnToggleSearch.addEventListener("click", () => {
      mobileSearchBar.hidden = !mobileSearchBar.hidden;
    });
  }

  if (btnScrollTop) {
    btnScrollTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});