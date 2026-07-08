const container = document.querySelector(".container")

function randomcolor() {
    const presentColors = ["#637266", "#839788", "#738577"];
    let chosen_color = Math.floor(Math.random() * presentColors.length);
    return presentColors[chosen_color];
}

function addnote() {
    const generatedColor = randomcolor();
    let html = `<div class="sticky_note_container" style="background-color: ${generatedColor}">
            <p contenteditable="true">make a note...</p>
            <button class="delete_btn">&#x1F5D1;</button>
        </div>`;

    container.insertAdjacentHTML("beforeend", html);


    console.log("sticky note added");
};

let btn = document.getElementById("click_me");
btn.addEventListener("click", addnote);

// container.addEventListener("click",function(event){
//     if(event.target.classList.contains("delete_btn")){
//         let confirm_event = confirm("are you sure you want to delete the note?");
//         if(confirm_event){
//             let note = event.target.closest(".sticky_note_container");
//             note.remove();
//             console.log("sticky note deleted");
//         }
//     }
// });

container.addEventListener("click", function(event) {
    // 1. Zoom out from the exact text clicked to find the button wrapping it
    let deleteButton = event.target.closest(".delete_btn");

    // 2. If we successfully found the button, move forward
    if (deleteButton) {
        let confirm_event = confirm("are you sure you want to delete the note?");
        if (confirm_event) {

            // 3. Zoom out even further from the button to find the whole sticky note
            let note = deleteButton.closest(".sticky_note_container");
            // 4. Delete the whole note box
            note.remove();
            console.log("sticky note deleted");
        }
    }
});