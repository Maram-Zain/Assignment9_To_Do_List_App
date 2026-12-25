
const input = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");
const remainingTasks = document.querySelector("#remainingTasks");
const clearBtn = document.querySelector("#clearBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

// Add Task
function addTask() {
    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    renderTasks();
}

// Display Tasks
function renderTasks() {
    taskList.textContent = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.classList.add("task-item");

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.classList.add("task-text");
        span.textContent = task.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "Delete";

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            renderTasks();
        });

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    // Empty Message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    // Remaining Tasks
    const activeCount = tasks.filter(task => !task.completed).length;

    remainingTasks.textContent =
        `${activeCount} tasks remaining`;
}

// Filter Tasks
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;

        filterBtns.forEach(button => {
            button.classList.remove("active");
        });

        btn.classList.add("active");

        renderTasks();
    });
});

// Clear Completed Tasks
clearBtn.addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
});

// Add Button
addBtn.addEventListener("click", addTask);

// Enter Key
input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Initial Display
renderTasks();
