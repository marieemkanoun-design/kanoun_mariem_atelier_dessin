const canvas = document.getElementById("monCanvas");
const ctx = canvas.getContext("2d");

const btnPinceau = document.getElementById("btnPinceau");
const btnGomme = document.getElementById("btnGomme");
const btnEffacer = document.getElementById("btnEffacer");
const btnSauvegarder = document.getElementById("btnSauvegarder");

const boutonsCouleur = document.querySelectorAll(".btn-couleur");
const choixCouleur = document.getElementById("choixCouleur");
const choixTaille = document.getElementById("choixTaille");
const valeurTaille = document.getElementById("valeurTaille");

// 2. Variables de base
let enTrainDeDessiner = false;
let modeGomme = false;
let couleur = "#000000";
let taille = 5;

// Remplir le fond en blanc au démarrage (pour que l'image sauvegardée ait un fond blanc)
function remplirFondBlanc() {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
remplirFondBlanc();

// 3. Fonctions de dessin avec la souris
canvas.addEventListener("mousedown", function (e) {
    enTrainDeDessiner = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("mousemove", function (e) {
    if (enTrainDeDessiner === false) return;

    ctx.lineWidth = taille;
    ctx.lineCap = "round"; // Rend le trait lisse et arrondi

    // Si la gomme est activée, on dessine en blanc, sinon avec la couleur choisie
    if (modeGomme) {
        ctx.strokeStyle = "#ffffff";
    } else {
        ctx.strokeStyle = couleur;
    }

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
});

canvas.addEventListener("mouseup", function () {
    enTrainDeDessiner = false;
});

canvas.addEventListener("mouseleave", function () {
    enTrainDeDessiner = false;
});

// 4. Gestion des outils (Pinceau / Gomme)
function activerPinceau() {
    modeGomme = false;
    btnPinceau.classList.add("actif");
    btnGomme.classList.remove("actif");
}

function activerGomme() {
    modeGomme = true;
    btnGomme.classList.add("actif");
    btnPinceau.classList.remove("actif");
}

btnPinceau.addEventListener("click", activerPinceau);
btnGomme.addEventListener("click", activerGomme);

// 5. Gestion des couleurs
boutonsCouleur.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        couleur = bouton.dataset.couleur;
        choixCouleur.value = couleur;
        activerPinceau();
    });
});

choixCouleur.addEventListener("input", function () {
    couleur = choixCouleur.value;
    activerPinceau();
});

// 6. Gestion de la taille
function changerTaille(nouvelleTaille) {
    if (nouvelleTaille >= 2 && nouvelleTaille <= 40) {
        taille = nouvelleTaille;
        choixTaille.value = taille;
        valeurTaille.textContent = taille;
    }
}

choixTaille.addEventListener("input", function () {
    changerTaille(Number(choixTaille.value));
});

// 7. Effacer et Sauvegarder
btnEffacer.addEventListener("click", function () {
    remplirFondBlanc();
});

function sauvegarderDessin() {
    const lien = document.createElement("a");
    lien.download = "mon-dessin.png";
    lien.href = canvas.toDataURL("image/png");
    lien.click();
}

btnSauvegarder.addEventListener("click", sauvegarderDessin);

// 8. Raccourcis clavier
document.addEventListener("keydown", function (e) {
    const touche = e.key.toLowerCase();

    if (touche === "b") {
        activerPinceau();
    } else if (touche === "e") {
        activerGomme();
    } else if (touche === "+") {
        changerTaille(taille + 2);
    } else if (touche === "-") {
        changerTaille(taille - 2);
    } else if (touche === "s") {
        sauvegarderDessin();
    }
});
