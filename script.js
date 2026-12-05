
// Get HTML elements

const taskInput = document.getElementById("taskInput");

const addButton = document.getElementById("addButton");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");

const completedTasks = document.getElementById("completedTasks");


// Store tasks in an array

let tasks = [];


// Function to display tasks

function displayTasks() {

    // Clear the existing list

    taskList.innerHTML = "";

    // Loop through every task

    tasks.forEach(function(task, index) {

        // Create a list item

        const li = document.createElement("li");

        // Create checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        // Create task text

        const span = document.createElement("span");

        span.textContent = task.name;

        span.classList.add("task-text");

        // Check if task is completed

        if (task.completed) {

            span.classList.add("completed");

        }

        // Mark task as completed or incomplete

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            displayTasks();

        });

        // Create delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-btn");

        // Delete selected task

        deleteButton.addEventListener("click", function() {

            tasks.splice(index, 1);

            displayTasks();

        });

        // Add elements to list item

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteButton);

        // Add list item to task list

        taskList.appendChild(li);

    });


    // Update task statistics

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = tasks.filter(function(task) {

        return task.completed;

    }).length;


    // Show message if there are no tasks

    if (tasks.length === 0) {

        taskList.innerHTML =
            '<p class="empty-message">No tasks yet. Add one! ♡</p>';

    }

}


// Function to add a new task

function addTask() {

    const taskName = taskInput.value.trim();

    // Check if input is empty

    if (taskName === "") {

        alert("Please enter a task!");

        return;

    }

    // Create a new task object

    const newTask = {

        name: taskName,

        completed: false

    };

    // Add task to array

    tasks.push(newTask);

    // Clear input field

    taskInput.value = "";

    // Display updated tasks

    displayTasks();

}


// Add task when button is clicked

addButton.addEventListener("click", addTask);


// Add task when Enter key is pressed

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Display empty list when application starts

displayTasks();
