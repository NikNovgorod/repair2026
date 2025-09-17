/*-------------------------------------*/
const form = document.querySelector("#form");
const taskInput = document.querySelector("#taskInput");
const tasksList = document.querySelector("#tasksList");
const emptyList = document.querySelector("#emptyList");

let tasks = [];

/*------------------get local storage----------------------*/
if (localStorage.getItem("tasks")) {
  tasks = JSON.parse(localStorage.getItem("tasks"));
}

tasks.forEach(function (item) {
  /*----------------create css class------------------*/
  const cssClass = item.done ? "task-title task-title--done" : "task-title";
  /*-----------------------------------------------*/

  const taskHTML = `
  
          <li id="${item.id}" class="list-group-item d-flex justify-content-between task-item">
            <span class="${cssClass}">${item.text}----Дата: ${item.date}</span>
            <div class="task-item__buttons">
              <button type="button" data-action="done" class="btn-action">
                <img src="./img/tick.svg" alt="Done" width="18" height="18" />
              </button>
              <button disabled type="button" data-action="delete" class="btn-action">
                <img src="./img/cross.svg" alt="Done" width="18" height="18" />
              </button>
            </div>
          </li>
  `;

  tasksList.insertAdjacentHTML("beforeend", taskHTML);
});

/*----------------------------------------------------------*/

checkEmptyList();

form.addEventListener("submit", addTask);
tasksList.addEventListener("click", deleteTask);
tasksList.addEventListener("click", doneTask);

/*---------------function addTask---------------------*/
function addTask(e) {
  e.preventDefault();

  const taskText = taskInput.value;

  /*--------------------------DATE-----------------------------------*/
  const dateObject = new Date();
  let formattedDate = `${dateObject.getDate()}.${
    dateObject.getMonth() + 1
  }.${dateObject.getFullYear()} ${dateObject.getHours()}:${dateObject.getMinutes()}:${dateObject.getSeconds()}`;

  /*----------create object---------------*/
  const newTask = {
    id: Date.now(),
    text: taskText,
    done: false,
    date: formattedDate,
  };

  /*---------------add task to Array-------------------------*/
  tasks.push(newTask);
  /*----------------save--------------------*/
  saveToLocalStorage();

  /*----------------create css class------------------*/
  const cssClass = newTask.done ? "task-title task-title--done" : "task-title";
  /*-----------------------------------------------*/

  const taskHTML = `
  
          <li id="${newTask.id}" class="list-group-item d-flex justify-content-between task-item">
            <span class="${cssClass}">${newTask.text}----Дата замечания: ${formattedDate}</span>
            <div class="task-item__buttons">
              <button type="button" data-action="done" class="btn-action">
                <img src="./img/tick.svg" alt="Done" width="18" height="18" />
              </button>
              <button type="button" data-action="delete" class="btn-action" disabled>
                <img src="./img/cross.svg" alt="Done" width="18" height="18" />
              </button>
            </div>
          </li>
  `;

  tasksList.insertAdjacentHTML("beforeend", taskHTML);
  taskInput.value = "";
  taskInput.focus();
  checkEmptyList();
}

/*-------------------function deleteTask----------------------------*/
function deleteTask(e) {
  if (e.target.dataset.action !== "delete") {
    return;
  } else {
    const parentNode = e.target.closest(".list-group-item");
    /*-------id deleteTask-------*/
    const id = Number(parentNode.id);
    /*------find index deleteTask in Array  tasks-------*/
    tasks = tasks.filter((task) => task.id !== id);

    /*----------------save-------------------*/
    saveToLocalStorage();
    /*---------------------------------------*/

    parentNode.remove();
  }
  checkEmptyList();
}

/*----------------function doneTask----------------*/
function doneTask(e) {
  if (e.target.dataset.action !== "done") {
    return;
  } else {
    const parentNode = e.target.closest(".list-group-item");

    /*------------------------------------------------*/
    const id = Number(parentNode.id);
    const task = tasks.find((task) => task.id === id);

    task.done = !task.done;
    /*--------------------save----------------------------*/
    saveToLocalStorage();
    /*-----------------------------------------------*/

    const taskTitle = parentNode.querySelector(".task-title");
    taskTitle.classList.toggle("task-title--done");
  }
}

/*-----------------check empty list-----------------*/
function checkEmptyList() {
  if (tasks.length === 0) {
    const emptyListHTML = `
    <li id="emptyList" class="list-group-item empty-list">
            <img src="./img/leaf.svg" alt="Empty" width="48" class="mt-3" />
            <div class="empty-list__title">
              список задач на ремонт пуст
            </div>
          </li>
    `;
    tasksList.insertAdjacentHTML("afterbegin", emptyListHTML);
  }

  if (tasks.length > 0) {
    const emptyListEl = document.querySelector("#emptyList");
    emptyListEl ? emptyListEl.remove() : null;
  }
}

/*------------saveToLocalStorage--------------*/

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
