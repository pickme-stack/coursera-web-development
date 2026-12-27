"use strict";

const toggle = document.querySelector(".site-nav .navbar-toggle");
const menu = document.getElementById("mobile-menu");

function setMenuExpanded(expanded) {
  menu.classList.toggle("in", expanded);
  toggle.classList.toggle("collapsed", !expanded);
  toggle.setAttribute("aria-expanded", String(expanded));
}

toggle.addEventListener("click", () => {
  setMenuExpanded(toggle.getAttribute("aria-expanded") !== "true");
});

document.querySelector(".site-nav").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenuExpanded(false);
    toggle.focus();
  }
});
