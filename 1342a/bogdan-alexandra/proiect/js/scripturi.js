function applyStyle() {
    let currentStyle = localStorage.getItem("currentStyle") || "css/stil1.css";
    document.getElementById("stil").setAttribute("href", currentStyle);
    console.log(currentStyle);
}

function changeStyle() {
    let currentStyle = localStorage.getItem("currentStyle") || "css/stil1.css";

    if (currentStyle === "css/stil1.css") {
        localStorage.setItem("currentStyle", "css/stil2.css");
        console.log(currentStyle);
    } else {
        localStorage.setItem("currentStyle", "css/stil1.css");
        console.log(currentStyle);
    }

    applyStyle();
}

applyStyle();
