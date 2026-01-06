// Variables & tableaux

let score = 0; 
let questions = [
    { question: "Quelle balise HTML sert à insérer une image ?", reponse: "img" },
    { question: "Quelle propriété CSS change la couleur du texte ?", reponse: "color" },
    { question: "En JavaScript, comment déclarer une variable ?", reponse: "let" }
];

// Classe & POO

class Utilisateur {
    constructor(nom) {
        this.nom = nom;
        this.points = 0;
    }

    ajouterPoints(nb) {
        this.points += nb;
    }
}

let joueur = new Utilisateur("Invité");

// Fonctions principales

function poserQuestion(index) {
    let rep = prompt(questions[index].question);
    // Structure conditionnelle
    if (rep && rep.toLowerCase() === questions[index].reponse) {
        alert("Bonne réponse !");
        score++;
        joueur.ajouterPoints(10);
    } else {
        alert("Mauvaise réponse...");
    }
}


function lancerQuiz() {
    
    for (let i = 0; i < questions.length; i++) {
        poserQuestion(i);
    }
    afficherResultats();
}


function afficherResultats() {
   
    let message = `${joueur.nom}, vous avez ${score} bonnes réponses et ${joueur.points} points.`;
    alert(message);
}
// Affichage dynamique
function afficherHeure() {
    let maintenant = new Date();
    document.getElementById("heure").textContent = maintenant.toLocaleTimeString();
}

setInterval(afficherHeure, 1000);

function direJour() {
    let jour = new Date().getDay();
    let nomJour;
    switch (jour) {
        case 0: nomJour = "Dimanche"; break;
        case 1: nomJour = "Lundi"; break;
        case 2: nomJour = "Mardi"; break;
        case 3: nomJour = "Mercredi"; break;
        case 4: nomJour = "Jeudi"; break;
        case 5: nomJour = "Vendredi"; break;
        case 6: nomJour = "Samedi"; break;
    }
    document.getElementById("jour").textContent = nomJour;
}
// Interactions avec le site
direJour();
document.getElementById("btnEpisode1").addEventListener("click", function() {
    window.open("https://vostfree.tv/", "_blank");
});
document.getElementById("btnPaiement").addEventListener("click", function() {
    let choix = document.getElementById("choixPaiement");
    choix.style.display = (choix.style.display === "none") ? "block" : "none";
});
