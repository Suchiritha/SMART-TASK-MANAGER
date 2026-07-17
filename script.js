let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editId = null;
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

const themeBtn = document.getElementById("themeBtn");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(list = tasks) {

    taskList.innerHTML = "";

    if (list.length === 0) {
        taskList.innerHTML = `
        <div class="empty">
            <h2>No Tasks Found</h2>
        </div>
        `;
        updateStats();
        return;
    }

    list.forEach(task => {

        const div = document.createElement("div");

        div.className = task.completed ? "task completed-task" : "task";

        div.innerHTML = `

        <div class="left">

            <h3>${task.title}</h3>

            <p>

                <span class="priority ${(task.priority || "Low").toLowerCase()}">
                    ${task.priority||"Low"}
                </span>

                📅 ${task.dueDate}

            </p>

        </div>

        <div class="actions">

            <button class="completeBtn"
                onclick="toggleComplete(${task.id})">

                <i class="fa-solid fa-check"></i>

            </button>

            <button class="editBtn"
                onclick="editTask(${task.id})">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button class="deleteBtn"
                onclick="deleteTask(${task.id})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(div);

    });

    updateStats();
}

function addTask() {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Enter Task");
        return;
    }

    if (editId === null) {

        tasks.push({

            id: Date.now(),

            title,

            priority: priority.value,

            dueDate: dueDate.value || "No Date",

            completed: false

        });

    } else {

        const task = tasks.find(t => t.id === editId);

        task.title = title;
        task.priority = priority.value;
        task.dueDate = dueDate.value;

        editId = null;

        addTaskBtn.innerHTML =
        `<i class="fa-solid fa-plus"></i> Add Task`;

    }

    taskInput.value = "";
    dueDate.value = "";

    saveTasks();
    renderTasks();

}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}

function toggleComplete(id) {

    const task = tasks.find(task => task.id === id);

    task.completed = !task.completed;

    saveTasks();

    renderTasks();

}

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    taskInput.value = task.title;

    priority.value = task.priority;

    dueDate.value = task.dueDate;

    editId = id;

    addTaskBtn.innerHTML =
    `<i class="fa-solid fa-floppy-disk"></i> Update Task`;

}
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    const percent =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    progressFill.style.width = percent + "%";
    progressPercent.textContent = percent + "%";

}

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    const filtered = tasks.filter(task =>
        task.title.toLowerCase().includes(value)
    );

    applyFilter(filtered);

});

function applyFilter(list = tasks) {

    let filtered = [...list];

    if (currentFilter === "completed") {

        filtered = filtered.filter(task => task.completed);

    }

    if (currentFilter === "pending") {

        filtered = filtered.filter(task => !task.completed);

    }

    renderTasks(filtered);

}

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelectorAll(".filter")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        applyFilter();

    });

});

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {

    if (e.key === "Enter") {

        addTask();

    }

});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML =
            `<i class="fa-solid fa-sun"></i>`;

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML =
            `<i class="fa-solid fa-moon"></i>`;

    }

});

renderTasks();