const btnOui = document.getElementById("btn-oui");
const btnNon = document.getElementById("btn-non");
const modal = document.getElementById("modal");
const btnClose = document.getElementById("btn-close");

// Fonction pour déplacer le bouton "Non" n'importe où sur l'écran
function fuirBouton() {
  // Passer le bouton en position fixed dès qu'il doit bouger
  btnNon.style.position = "fixed";

  // Calculer l'espace disponible (largeur et hauteur de la fenêtre minus taille du bouton)
  const maxX = window.innerWidth - btnNon.offsetWidth;
  const maxY = window.innerHeight - btnNon.offsetHeight;

  // Générer des coordonnées aléatoires sécurisées
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  // Appliquer les nouvelles coordonnées
  btnNon.style.left = randomX + "px";
  btnNon.style.top = randomY + "px";
}

// Événement pour ordinateur : le curseur approche (survol)
btnNon.addEventListener("mouseenter", fuirBouton);

// Événement pour téléphone/tactile : l'utilisateur clique ou tapote dessus
btnNon.addEventListener("click", (e) => {
  // Optionnel : empêche le comportement par défaut au cas où
  e.preventDefault();
  fuirBouton();
});

// Événement au clic sur "Oui" -> Affiche la modale
btnOui.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Fermer la modale et recharger proprement la page
btnClose.addEventListener("click", () => {
  // Cette ligne recharge instantanément la page web
  location.reload();
});
