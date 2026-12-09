const navbar = document.querySelector("nav");
let siste;

window.addEventListener("scroll", () => {
  if (window.scrollY > siste) {
    navbar.style.display = "none";
  }
  else if (window.scrollY < siste) {
    navbar.style.display = "block";
  }

  siste = window.scrollY;
});