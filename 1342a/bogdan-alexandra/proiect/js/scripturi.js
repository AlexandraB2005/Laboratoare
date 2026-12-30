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
