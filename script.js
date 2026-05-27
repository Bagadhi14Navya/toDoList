// Get Elements
const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskDescription = document.getElementById("taskDescription");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");

// Array to store tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display Tasks
function displayTasks(taskArray) {

    taskList.innerHTML = "";

    taskArray.map((task, index) => {

        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task");

        taskDiv.innerHTML = `
            <h3>${task.name}</h3>
            <p>${task.description}</p>
            <button class="delete-btn" onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(taskDiv);
    });
}

// Add Task
taskForm.onsubmit = function(event) {

    event.preventDefault();

    const newTask = {
        name: taskName.value,
        description: taskDescription.value
    };

    tasks.push(newTask);

    // Save to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Display tasks
    displayTasks(tasks);

    // Clear inputs
    taskForm.reset();
};

// Delete Task
function deleteTask(index) {

    tasks.splice(index, 1);

    // Update localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks(tasks);
}

// Filter Tasks
searchTask.addEventListener("keyup", function() {

    const keyword = searchTask.value.toLowerCase();

    const filteredTasks = tasks.filter((task) => {
        return task.name.toLowerCase().includes(keyword);
    });

    displayTasks(filteredTasks);
});

// Load tasks on page refresh
displayTasks(tasks);