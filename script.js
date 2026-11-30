const todoColumn = document.getElementById("todo");
const progessColumn = document.getElementById("progress");
const doneColumn = document.getElementById("done");

const BoardColumns = document.querySelectorAll(".board-column");

const addTaskBtn = document.querySelector(".add-task-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const submitTaskBtn = document.querySelector(".submit-task-btn");

const addTaskModal = document.querySelector(".modal-overlay");

const taskTitleInput = document.getElementById("new-task-title");
const taskDescInput = document.getElementById("new-task-desc");

let draggedTask = null;

let taskArray = JSON.parse(localStorage.getItem("tasks")) || [];

updateTaskCount();

document.addEventListener("dragstart", (e) => {
  draggedTask = e.target.closest(".task-item");
});

BoardColumns.forEach((column) => {
  column.addEventListener("dragenter", () => {
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    if (!draggedTask) return;

    column.querySelector(".task-list").appendChild(draggedTask);

    const taskId = Number(draggedTask.dataset.id);

    const task = taskArray.find((task) => task.id === taskId);

    if (task) {
      task.status = column.id;
    }

    draggedTask = null;

    column.classList.remove("hover-over");

    storeTask();
    updateTaskCount();
  });
});

addTaskBtn.addEventListener("click", () => {
  addTaskModal.classList.add("open");
});

cancelBtn.addEventListener("click", () => {
  addTaskModal.classList.remove("open");
});

submitTaskBtn.addEventListener("click", () => {
  const taskTitle = taskTitleInput.value.trim();
  const taskDesc = taskDescInput.value.trim();

  if (taskTitle === "" || taskDesc === "") {
    alert("Enter Both Title and Description");
    return;
  }

  addTaskModal.classList.remove("open");
  addTaskItem(taskTitle, taskDesc);
  updateTaskCount();
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-task-btn")) {
    removeTask(e.target.closest(".task-item"));
  }
});

function addTaskItem(taskTitle, taskDesc) {
  const task = {
    id: Date.now(),
    title: taskTitle,
    description: taskDesc,
    status: "todo",
  };

  taskArray.push(task);

  addTaskToBoard(task);

  storeTask();
  updateTaskCount();

  taskTitleInput.value = "";
  taskDescInput.value = "";
}

function updateTaskCount() {
  BoardColumns.forEach((column) => {
    const taskList = column.querySelectorAll(".task-item");
    const taskCount = column.querySelector(".task-count");

    taskCount.textContent = taskList.length;
  });
}

function removeTask(task) {

  const taskId = Number(task.dataset.id);

  taskArray = taskArray.filter((item) => item.id !== taskId);

  task.remove();
  storeTask();
  updateTaskCount();
}

function storeTask() {
  localStorage.setItem("tasks", JSON.stringify(taskArray));
}

function loadTasks() {
  taskArray.forEach((task) => {
    addTaskToBoard(task);
  });

  updateTaskCount();
}

function addTaskToBoard(task) {
  const li = document.createElement("li");

  li.classList.add("task-item");
  li.setAttribute("draggable", "true");
  li.dataset.id = task.id;

  li.innerHTML = `
    <div class="task-content">
      <h3 class="task-title">${task.title}</h3>
      <p class="task-desc">${task.description}</p>
    </div>

    <div class="task-actions">
      <button class="delete-task-btn">Delete</button>
    </div>
  `;

  const column = document.getElementById(task.status);

  column.querySelector(".task-list").appendChild(li);
}

loadTasks();