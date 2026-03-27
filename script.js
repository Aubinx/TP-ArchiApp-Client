var serverUrl = document.getElementById("server-url").value.trim();

function setStatus(msg, isError) {
  var el = document.getElementById("server-status");
  el.textContent = msg;
  el.className = "status " + (isError ? "error" : "ok");
}

// Affiche la liste des messages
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

    // 🔴 Filtre objets invalides
    if (
      !m ||
      typeof m !== "object" ||
      !m.content
    ) {
      continue;
    }

    var li = document.createElement("li");

    // 🔹 Contenu du message
    var texte = document.createElement("p");
    texte.className = "msg-text";
    texte.textContent = m.content;
    li.appendChild(texte);

    // 🔹 Métadonnées (pseudo + date)
    var meta = document.createElement("p");
    meta.className = "msg-meta";

    var pseudo = m.pseudo || "Anonyme";

    var dateStr = "";
    if (m.datetime) {
      var d = new Date(m.datetime);
      dateStr = " — " +
        d.toLocaleDateString("fr-FR") + " à " +
        d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    }

    meta.textContent = pseudo + dateStr;
    li.appendChild(meta);

    liste.appendChild(li);
  }
}

// 3.2 - Récupère tous les messages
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

// 3.3 - Poste un message (nouvelle API)
function postMessage(pseudo, texte) {
  serverUrl = document.getElementById("server-url").value.trim();

  var url = serverUrl + "/msg/post/" +
    encodeURIComponent(pseudo) + "/" +
    encodeURIComponent(texte);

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

// Boutons
document.getElementById("connect-btn").addEventListener("click", fetchMessages);
document.getElementById("refresh-btn").addEventListener("click", fetchMessages);

// Envoi message
document.getElementById("send-btn").addEventListener("click", function() {
  var pseudo = document.getElementById("pseudo-input").value.trim() || "Anonyme";
  var texte = document.getElementById("new-message").value.trim();

  if (texte !== "") {
    document.getElementById("new-message").value = "";
    postMessage(pseudo, texte);
  }
});

// Thème
document.getElementById("theme-btn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark")
    ? "☀️ Mode clair"
    : "🌙 Mode sombre";
});
