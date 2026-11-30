console.log("JavaScript veikia Labaaaaaas");

let antraste = document.querySelector("h2");
console.log(antraste);

console.log(antraste.textContent);

antraste.style.color = "red";

let tema = document.querySelector("#tema");

tema.addEventListener
    (
        "click", 
        function() {
        document.body.classList.toggle("tamsi");
        }
    );



