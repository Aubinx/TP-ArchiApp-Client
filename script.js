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
  { "msg": "Hello World" },
  { "msg": "Blah Blah" },
  { "msg": "I love cats" }
];

function update(tableau) {
  var liste = document.getElementById("message-list");
  liste.innerHTML = "";
  for (var i = 0; i < tableau.length; i++) {
    var li = document.createElement("li");
    li.textContent = tableau[i].msg;
    liste.appendChild(li);
  }
}

document.getElementById("send-btn").addEventListener("click", function() {
  var textarea = document.getElementById("new-message");
  var texte = textarea.value.trim();
  if (texte !== "") {
    msgs.push({ "msg": texte });
    textarea.value = "";
  }
  update(msgs);
});
