function enquiry(name, concern, time) {
  name = name.trim();
  if (!name) return null;
  const text = `Hi Ikonic Aesthetic, I'm ${name}. I'd like to ask about: ${concern}. Preferred time: ${time}.`;
  return "https://wa.me/919606133111?text=" + encodeURIComponent(text);
}

if (typeof module !== "undefined") module.exports = { enquiry };

if (typeof document !== "undefined") {
  const menu = document.querySelector(".menu");
  if (menu) {
    menu.hidden = false;
    menu.parentElement.classList.add("collapsible");
    menu.addEventListener("click", () => {
      const open = menu.parentElement.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "Close" : "Menu";
    });
  }

  const pause = document.querySelector(".pause");
  if (pause) {
    pause.hidden = false;
    pause.addEventListener("click", () => {
      const paused = pause.parentElement.classList.toggle("paused");
      pause.setAttribute("aria-pressed", String(paused));
      pause.textContent = paused ? "Play" : "Pause";
    });
  }

  const form = document.querySelector("#enquiry");
  form?.elements.name.addEventListener("input", (event) => {
    if (!event.target.value.trim()) return;
    event.target.removeAttribute("aria-invalid");
    form.querySelector(".error").hidden = true;
  });
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const { name, text, time } = form.elements;
    const url = enquiry(name.value, text.value, time.value);
    name.setAttribute("aria-invalid", String(!url));
    form.querySelector(".error").hidden = !!url;
    if (url) location.href = url;
    else name.focus();
  });
}
