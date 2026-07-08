function randomcolor(){
    const presentColors = ["#637266", "#839788", "#738577"];
    let chosen_color = Math.floor(Math.random(presentColors) * presentColors.length);
    return presentColors[chosen_color];
}

function addnote() {
    const generatedColor = randomcolor();
    let html = `<div class="sticky_note_container" contenteditable="true" style ="background-color: ${generatedColor}">make a note...</div>`

    let container = document.querySelector(".container");

    container.insertAdjacentHTML("beforeend", html);


    console.log("sticky note added");
};

let btn = document.getElementById("click_me");

btn.addEventListener("click", addnote);