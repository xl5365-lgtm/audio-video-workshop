// AI use: ChatGPT drafted and simplified the dance club button using DOM and classList methods from class.
const teachingButton = document.querySelector("#teaching-button");
const teachingNote = document.querySelector("#teaching-note");

if (teachingButton && teachingNote) {
  teachingNote.classList.add("hidden");
  teachingButton.hidden = false;
  teachingButton.addEventListener("click", toggleTeachingNote);
}

function toggleTeachingNote() {
  teachingNote.classList.toggle("hidden");

  if (teachingNote.classList.contains("hidden")) {
    teachingButton.textContent = "Read more about my dance club";
    teachingButton.setAttribute("aria-expanded", "false");
  } else {
    teachingButton.textContent = "Show less about my dance club";
    teachingButton.setAttribute("aria-expanded", "true");
  }
}
