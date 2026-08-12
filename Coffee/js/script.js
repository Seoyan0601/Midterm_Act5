const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});


const tipButton =
  document.getElementById("tipButton");

const tipText =
  document.getElementById("tipText");


const tips = [
  "Put your phone away for 25 minutes.",
  "Start with the easiest task on your list.",
  "Take a short break after finishing a chapter.",
  "Drink some water while you study.",
  "Try explaining what you learned out loud."
];


let tipIndex = 0;


tipButton.addEventListener("click", () => {

  tipIndex++;

  if (tipIndex >= tips.length) {
    tipIndex = 0;
  }

  tipText.textContent = tips[tipIndex];

});



const moreButton =
  document.getElementById("moreButton");

const moreContent =
  document.getElementById("moreContent");


moreButton.addEventListener("click", () => {

  moreContent.classList.toggle("show");


  if (moreContent.classList.contains("show")) {

    moreButton.textContent =
      "- Hide study advice";

  } else {

    moreButton.textContent =
      "+ Show more study advice";

  }

});

const year =
  document.getElementById("year");


year.textContent =
  new Date().getFullYear();
