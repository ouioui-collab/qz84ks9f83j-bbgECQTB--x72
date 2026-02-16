// ---------- Helpers ----------
function hideAll(images) {
  images.forEach(img => {
    if (img) img.style.display = "none";
  });
}

function show(img) {
  if (img) img.style.display = "block";
}

// ---------- Question 1 ----------

const input = document.getElementById("reponse");
const resultat = document.getElementById("resultat");

const photoNormal = document.getElementById("photoNormal");
const photoShrek = document.getElementById("photoShrek");
const photoIngrid = document.getElementById("photoIngrid");

function hideAllQ1() {
  photoNormal.style.display = "none";
  photoShrek.style.display = "none";
  photoIngrid.style.display = "none";
}

hideAllQ1();

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {

    let value = input.value.trim().toLowerCase();

    resultat.textContent = "Merci pour ta réponse !";

    hideAllQ1();

    // SHREK
    if (value === "shrek") {
      photoShrek.style.display = "block";
    }

    // INGRID / DIDIER BOURDON / DIDIER
    else if (
      value === "ingrid" ||
      value === "didier bourdon" ||
      value === "didier" 
    ) {
      photoIngrid.style.display = "block";
    }

    // AUTRE
    else {
      photoNormal.style.display = "block";
    }
  }
});


// ---------- Question 2 ----------
const choix = document.getElementById("choix");
const envoyer = document.getElementById("envoyer");

const photoOui = document.getElementById("photoOui");
const photoNon = document.getElementById("photoNon");

const q2Images = [photoOui, photoNon];

// Cacher images question 2 au chargement
hideAll(q2Images);

if (envoyer) {
  envoyer.addEventListener("click", () => {
    hideAll(q2Images);

    const v = (choix?.value || "").trim().toLowerCase();

    if (v === "oui") {
      show(photoOui);
    } else if (v === "non") {
      show(photoNon);
    } else {
      // rien choisi
      alert("Choisis Oui ou Non.");
    }
  });
}
