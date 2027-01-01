function applyStyle() {
    let style = localStorage.getItem("currentStyle") || "css/stil1.css";
    document.getElementById("stil").setAttribute("href", style);
    console.log("stil actual:", style);
}

function changeStyle() {
    let style = localStorage.getItem("currentStyle") || "css/stil1.css";

    if (style === "css/stil1.css") {
        localStorage.setItem("currentStyle", "css/stil2.css");
        console.log("stil schimbat in stil2");
    } else {
        localStorage.setItem("currentStyle", "css/stil1.css");
        console.log( "stil schimbat in stil1");
    }

    applyStyle();
}

applyStyle();
//  INTREBARE - vrem sa pastram stilul ales pentru toate paginile sau fiecare sa aiba istoricul lui de alegeri

function applyBackground() {
    let background = localStorage.getItem("currentBackground") || "default";
    let mainElement = document.getElementById("main");
    mainElement.setAttribute("class", background);
}

function changeBackground() {
    let background = localStorage.getItem("currentBackground") || "default";
    console.log("fundal actual:", background);

  if (background === "default") {
    localStorage.setItem("currentBackground", "background1");
    console.log("fundal schimbat in background1");
  }else {
    localStorage.setItem("currentBackground", "default");
    console.log("fundal schimbat in default");
  }

  applyBackground();
  
}
// așteaptă să existe #main în pagină
document.addEventListener("DOMContentLoaded", applyBackground);

// Functie pentru schimbarea imaginii la hover
function applyGrayFilter(imageElement) {
    
    imageElement.style.filter = "grayscale(100%)"; // Aplică efectul de gri
}

function applyColorFilter(imageElement) {
    
    imageElement.style.filter = "none"; // Elimină efectul de gri
}

// Adauga cate un paragraf imediat inainte si imediat dupa tabelul cu cafele (doar la primul click)
let addedParagraphs = false;

function adaugaElement() {
    
    if (addedParagraphs) {
        return;
    }

    let tabel = document.getElementById("tabelCafele");

    let paragrafBefore = document.createElement("p");
    paragrafBefore.textContent = "Paragraf adăugat cu JS înaintea tabelului - Bogdan Alexandra";
    tabel.before(paragrafBefore);

    let paragrafAfter = document.createElement("p");
    paragrafAfter.textContent = "Paragraf adăugat cu JS după tabel - Bogdan Alexandra";
    tabel.after(paragrafAfter);

    addedParagraphs = true;
}

localStorage.setItem("paragraphsAdded", "false");

function adaugaElementLocalStorage() {
    if (localStorage.getItem("paragraphsAdded") === "true") {
        console.log("Paragrafele au fost deja adăugate.");
        return;
    }

    let tabel = document.getElementById("tabelCafele");

    let paragrafBefore = document.createElement("p");
    paragrafBefore.textContent = "Paragraf adăugat cu JS înaintea tabelului - Bogdan Alexandra";
    tabel.before(paragrafBefore);
    console.log("Paragraf adăugat înaintea tabelului.");

    let paragrafAfter = document.createElement("p");
    paragrafAfter.textContent = "Paragraf adăugat cu JS după tabel - Bogdan Alexandra";
    tabel.after(paragrafAfter);

    localStorage.setItem("paragraphsAdded", "true");
}


function afiseazaMesajAutentificare(mesaj, tip) {
    let mesajElement = document.getElementById("mesajAutentificare");
    mesajElement.textContent = mesaj;
    mesajElement.className = tip; 
}

function inregistrare(){
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        afiseazaMesajAutentificare("Toate câmpurile sunt obligatorii.", "eroare");
        return;
    }

    if (localStorage.getItem("username") !== null) {
        afiseazaMesajAutentificare("Acest username este deja folosit. Vă rugăm să vă autentificați.", "eroare");
        return;
    }
    
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    afiseazaMesajAutentificare("Înregistrare reușită!", "succes");
}

function autentificare(event){ 

    event.preventDefault(); // Previne reîncărcarea paginii la submit

    let name = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    console.log("Nume de utilizator introdus:", name);
    console.log("Parolă introdusă:", password);

    let storedUsername = localStorage.getItem("username");
    let storedPassword = localStorage.getItem("password");

    if (name === storedUsername && password === storedPassword) {
        afiseazaMesajAutentificare("Autentificare reușită! Bine ai venit, " + name + "!", "succes");
    } else {
        afiseazaMesajAutentificare("Nume de utilizator sau parolă incorecte.", "eroare");
    }

}
