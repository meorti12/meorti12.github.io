// INTERACTION 1: Change the website theme

let themeButton = document.getElementById("theme-button");

function changeTheme() {
    document.body.classList.toggle("dark-theme");
}

themeButton.addEventListener("click", changeTheme);


// INTERACTION 2: Show a message when the input is selected

let messageInput = document.getElementById("message-input");
let inputMessage = document.getElementById("input-message");

function showInputMessage() {
    inputMessage.textContent = "You can type your message here! 💌";
}

messageInput.addEventListener("focus", showInputMessage);


// INTERACTION 3: Change the message when hovering over the card

let aboutCard = document.getElementById("about");
let hoverMessage = document.getElementById("hover-message");

function showSurprise() {
    hoverMessage.textContent = "You found a little surprise! 🍓";
}

function hideSurprise() {
    hoverMessage.textContent = "✨ Hover over this card for a little surprise!";
}

aboutCard.addEventListener("mouseenter", showSurprise);
aboutCard.addEventListener("mouseleave", hideSurprise);


// INTERACTION 4: Show and hide the navigation menu

let menuButton = document.getElementById("menu-button");
let navigation = document.getElementById("navigation");

function toggleMenu() {
    navigation.classList.toggle("hidden");
}

menuButton.addEventListener("click", toggleMenu);


// INTERACTION 5: Add tasks to the to-do list

let addTaskButton = document.getElementById("add-task");
let taskInput = document.getElementById("task-input");
let taskList = document.getElementById("task-list");

function addTask() {
    let taskValue = taskInput.value.trim();

    if (taskValue !== "") {
        let newTask = document.createElement("li");
        newTask.textContent = "♡ " + taskValue;

        taskList.appendChild(newTask);

        taskInput.value = "";
    }
}

addTaskButton.addEventListener("click", addTask);