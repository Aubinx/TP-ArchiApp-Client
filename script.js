// --- 3.1 Fonctions de base ---

function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}

console.log("Factorielle de 6 : " + fact(6));

function applique(f, tab) {
  var result = [];
  for (var i = 0; i < tab.length; i++) {
    result.push(f(tab[i]));
  }
  return result;
}

console.log("Factorielles de [1..6] : ", applique(fact, [1, 2, 3, 4, 5, 6]));
console.log("Incréments de [1..6] : ", applique(function(n) { return (n + 1); }, [1, 2, 3, 4, 5, 6]));

// --- 3.2 Dynamique de la page ---

var msgs = [
  { "pseudo": "Alice",   "msg": "Hello World",               "date": "2026-03-25T08:00:00" },
  { "pseudo": "Bob",     "msg": "Blah Blah",                 "date": "2026-03-25T09:15:00" },
  { "pseudo": "Charlie", "msg": "I love cats",               "date": "2026-03-25T10:30:00" }
];

function formatDate(dateStr) {
  var d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR") + " à " + d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

function update(tableau) {
  var liste = document.getElementById("message-list");
  liste.innerHTML = "";
  for (var i = 0; i < tableau.length; i++) {
    var m = tableau[i];

    var li = document.createElement("li");

    var texte = document.createElement("p");
    texte.className = "msg-text";
    texte.textContent = m.msg;

    var meta = document.createElement("p");
    meta.className = "msg-meta";
    meta.textContent = (m.pseudo || "Anonyme") + " — " + formatDate(m.date);

    li.appendChild(texte);
    li.appendChild(meta);
    liste.appendChild(li);
  }
}

// Affichage initial
update(msgs);

// Bouton Envoyer
document.getElementById("send-btn").addEventListener("click", function() {
  var pseudoInput = document.getElementById("pseudo-input");
  var textarea = document.getElementById("new-message");
  var pseudo = pseudoInput.value.trim() || "Anonyme";
  var texte = textarea.value.trim();
  if (texte !== "") {
    msgs.push({
      "pseudo": pseudo,
      "msg": texte,
      "date": new Date().toISOString()
    });
    textarea.value = "";
  }
  update(msgs);
});

// Bouton Mise à jour (permet de refléter les changements faits dans la console)
document.getElementById("refresh-btn").addEventListener("click", function() {
  update(msgs);
});

// Bouton Thème clair / sombre
document.getElementById("theme-btn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    this.textContent = "☀️ Mode clair";
  } else {
    this.textContent = "🌙 Mode sombre";
  }
});
