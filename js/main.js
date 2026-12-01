// Faso Build, site officiel : le contenu est dans index.html, ce fichier ne gère que WhatsApp et l'année.
(function () {
  "use strict";
  const NUM = "22676604963";   // numéro WhatsApp Business (à changer aussi dans index.html)
  const wa = (msg) => "https://wa.me/" + NUM + "?text=" + encodeURIComponent(msg);

  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = wa(a.getAttribute("data-wa"));
  });

  const an = document.getElementById("an");
  if (an) an.textContent = new Date().getFullYear();

  document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById(id).value.trim();
    let msg = "Bonjour Faso Build, je voudrais un devis.";
    if (v("f-nom")) msg += "\nNom : " + v("f-nom");
    if (v("f-activite")) msg += "\nActivité : " + v("f-activite");
    msg += "\nIntérêt : " + v("f-offre");
    window.open(wa(msg), "_blank", "noopener");
  });
})();
