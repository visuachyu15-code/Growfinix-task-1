const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggleBtn.innerHTML = "☀️ Light Mode";
    }
    else{
        toggleBtn.innerHTML = "🌙 Dark Mode";
    }

});
const textArray = [
    "Frontend Developer",
    "Python Enthusiast",
    "UI Designer",
    "Web Creator"
];

let typingElement = document.getElementById("typing");

let textIndex = 0;
let charIndex = 0;

function typeEffect(){

    if(charIndex < textArray[textIndex].length){

        typingElement.innerHTML += textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else{

        setTimeout(eraseEffect, 1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typingElement.innerHTML =
        textArray[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }
    else{

        textIndex++;

        if(textIndex >= textArray.length){
            textIndex = 0;
        }

        setTimeout(typeEffect, 300);

    }

}

typeEffect();