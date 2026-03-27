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

// --- 3.2 / 3.3 / 3.4 - Connexion au serveur ---

var serverUrl = document.getElementById("server-url").value.trim();

function setStatus(msg, isError) {
  var el = document.getElementById("server-status");
  el.textContent = msg;
  el.className = "status " + (isError ? "error" : "ok");
}

// Affiche la liste des messages dans la page.
// Accepte un tableau de strings ou d'objets {msg, pseudo, date}.
function update(tableau) {
  var liste = document.getElementById("message-list");
  liste.innerHTML = "";

  if (!tableau || tableau.length === 0) {
    var vide = document.createElement("li");
    vide.className = "placeholder";
    vide.textContent = "Aucun message.";
    liste.appendChild(vide);
    return;
  }

  for (var i = 0; i < tableau.length; i++) {
    var m = tableau[i];

    // 🔴 Filtre : ignorer les objets invalides
    if (
      m === null ||
      m === undefined ||
      (typeof m === "object" && !m.msg) ||
      (typeof m === "string" && m.includes("[object Object]"))
    ) {
      continue;
    }

    var li = document.createElement("li");

    var texte = document.createElement("p");
    texte.className = "msg-text";
    texte.textContent = (typeof m === "string") ? m : m.msg;

    li.appendChild(texte);

    if (typeof m === "object" && (m.pseudo || m.date)) {
      var meta = document.createElement("p");
      meta.className = "msg-meta";
      var pseudo = m.pseudo || "Anonyme";
      var dateStr = m.date ? " — " + new Date(m.date).toLocaleDateString("fr-FR") + " à " +
        new Date(m.date).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
      meta.textContent = pseudo + dateStr;
      li.appendChild(meta);
    }

    liste.appendChild(li);
  }
}

// 3.2 - Récupère tous les messages depuis le serveur
function fetchMessages() {
  serverUrl = document.getElementById("server-url").value.trim();
  setStatus("Connexion en cours...", false);

  fetch(serverUrl + "/msg/getAll")
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Réponse serveur : " + response.status);
      }
      return response.json();
    })
    .then(function(data) {
      update(data);
      setStatus("Connecté à " + serverUrl, false);
      console.log("Messages reçus :", data);
    })
    .catch(function(err) {
      setStatus("Erreur : " + err.message, true);
      console.error("Erreur fetch getAll :", err);
      update([]);
    });
}

// 3.3 - Poste un nouveau message sur le serveur
// Route : GET /msg/post/[message]  (le message est encodé dans l'URL)
function postMessage(pseudo, texte) {
  serverUrl = document.getElementById("server-url").value.trim();

  // On préfixe le texte avec le pseudo pour l'inclure dans le message
  var contenu = "[" + pseudo + "] " + texte;
  var url = serverUrl + "/msg/post/" + encodeURIComponent(contenu);

  fetch(url)
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Réponse serveur : " + response.status);
      }
      return response.json();
    })
    .then(function(data) {
      console.log("Message posté, index :", data.index);
      fetchMessages();
    })
    .catch(function(err) {
      console.error("Erreur post :", err);
      setStatus("Envoi échoué : " + err.message, true);
    });
}

// Chargement initial
fetchMessages();

// Bouton "Connecter" / "Mise à jour"
document.getElementById("connect-btn").addEventListener("click", fetchMessages);
document.getElementById("refresh-btn").addEventListener("click", fetchMessages);

// Bouton "Envoyer"
document.getElementById("send-btn").addEventListener("click", function() {
  var pseudo = document.getElementById("pseudo-input").value.trim() || "Anonyme";
  var texte = document.getElementById("new-message").value.trim();
  if (texte !== "") {
    document.getElementById("new-message").value = "";
    postMessage(pseudo, texte);
  }
});

// Thème clair / sombre
document.getElementById("theme-btn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark") ? "☀️ Mode clair" : "🌙 Mode sombre";
});
