
function openLetter() {
  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letter");
  const hint = document.getElementById("hint");

  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");

  hint.textContent = "Opening a little something for you... ♡";

  setTimeout(() => {
    letter.style.display = "block";
    hint.textContent = "A little message from the heart ♡";

    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 900);
}
