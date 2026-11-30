// Finder rækken og de to knapper i HTML
const raekke = document.querySelector(".anmeldelsesraekke");
const naeste = document.querySelector(".naeste");
const forrige = document.querySelector(".forrige");

// Når man trykker på næste, rulles rækken mod højre
naeste.addEventListener("click", function () {
    raekke.scrollBy({ left: 244, behavior: "smooth" });
});

// Når man trykker på forrige, rulles rækken mod venstre
forrige.addEventListener("click", function () {
    raekke.scrollBy({ left: -244, behavior: "smooth" });
});