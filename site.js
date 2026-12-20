const header = document.querySelector(".masthead");
const toggle = header.querySelector(".menu");

function setExpanded(expanded) {
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.textContent = expanded ? "Tutup" : "Menu";
}

toggle.addEventListener("click", () => {
  setExpanded(toggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setExpanded(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (toggle.getAttribute("aria-expanded") === "true" && !toggle.contains(event.target)) {
    setExpanded(false);
  }
});

header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setExpanded(false);
});

toggle.hidden = false;

document.addEventListener("DOMContentLoaded", () => {
  const viewer = document.querySelector("dialog");
  if (!viewer?.showModal) return;

  const preview = viewer.querySelector(".preview");
  const label = viewer.querySelector("#preview-name");

  document.querySelectorAll(".screen").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const picture = new Image();
      picture.alt = link.querySelector("img").alt;
      picture.src = link.href;
      label.textContent = link.closest("article").querySelector("h3").textContent;
      preview.replaceChildren(picture);
      viewer.showModal();
    });
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
});
