function enquiry(name, concern, time) {
  name = name.trim();
  if (!name) return null;
  const text = `Hi Ikonic Aesthetic, I'm ${name}. I'd like to ask about: ${concern}. Preferred time: ${time}.`;
  return "https://wa.me/919606133111?text=" + encodeURIComponent(text);
}

if (typeof module !== "undefined") module.exports = { enquiry };

if (typeof document !== "undefined") {
  const form = document.querySelector("#enquiry");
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
