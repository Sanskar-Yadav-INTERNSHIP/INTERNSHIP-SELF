
// Get HTML elements

let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");

let totalTasks = document.getElementById("totalTasks");

let completedTasks = document.getElementById("completedTasks");


// Function to update task count

function updateCount() {

    let total = taskList.children.length;

    let completed = taskList.querySelectorAll(
        ".completed"
    ).length;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

}


// Add Task Function

function addTask() {

    let taskValue = taskInput.value.trim();

    // Prevent empty task

    if (taskValue === "") {

        alert("Please enter a task!");

        return;

    }


    // Create list item

    let li = document.createElement("li");


    // Create checkbox

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";


    // Create task text

    let span = document.createElement("span");

    span.innerText = taskValue;

    span.className = "task-text";


    // Create delete button

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete-btn";


    // Mark task as completed

    checkbox.addEventListener("change", function() {

        span.classList.toggle("completed");

        updateCount();

    });


    // Delete task

    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();

    });


    // Add elements to list item

    li.appendChild(checkbox);

    li.appendChild(span);

    li.appendChild(deleteBtn);


    // Add list item to task list

    taskList.appendChild(li);


    // Clear input field

    taskInput.value = "";


    // Update task count

    updateCount();

}


// Add button click event

addBtn.addEventListener("click", addTask);
