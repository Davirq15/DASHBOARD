/* ===============================
   1. SELECCIONAR ELEMENTOS DEL DOM
   =============================== */

const input = document.getElementById("taskInput");
const button = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressTasks = document.getElementById("progress");

const sortAZ = document.getElementById("sortAZ");
const sortZA = document.getElementById("sortZA");

// BOTON COMPLETAR TODAS
const completeAll = document.getElementById("completeAll");


/* ===============================
   ORDENAR TAREAS
   =============================== */

sortAZ.addEventListener("click", function() {

   const tasks = Array.from(document.querySelectorAll(".task-item"));

   tasks.sort(function(a,b) {
      const textA = a.querySelector("span").textContent.toLowerCase();
      const textB = b.querySelector("span").textContent.toLowerCase();
      return textA.localeCompare(textB);
   });

   taskList.innerHTML = "";

   tasks.forEach(function(task) {
      taskList.appendChild(task);
   });

});

sortZA.addEventListener("click", function() {

   const tasks = Array.from(document.querySelectorAll(".task-item"));

   tasks.sort(function(a,b) {
      const textA = a.querySelector("span").textContent.toLowerCase();
      const textB = b.querySelector("span").textContent.toLowerCase();
      return textB.localeCompare(textA);
   });

   taskList.innerHTML = "";

   tasks.forEach(function(task){
      taskList.appendChild(task);
   });

});


/* ===============================
   EVENTOS
   =============================== */

button.addEventListener("click", function() {
    createTask();
});

input.addEventListener("keypress", function(tecla) {
   if(tecla.key === "Enter") {
      createTask();
   }
});


/* ===============================
   ACTUALIZAR ESTADISTICAS
   =============================== */

function updateStats() {

   const tasks = document.querySelectorAll(".task-item");
   const completed = document.querySelectorAll(".task-item.completed");

   const total = tasks.length;
   const done = completed.length;

   totalTasks.textContent = total;
   completedTasks.textContent = done;
   pendingTasks.textContent = total - done;

   let porcentaje = 0;

   if(total > 0) {
      const resultado = (done / total) * 100
      porcentaje = Math.round(resultado);
   }

   progressTasks.textContent = porcentaje + "%";
}


/* ===============================
   CREAR TAREA
   =============================== */

function createTask() {

    // TRIM elimina espacios al inicio y final
    const taskText = input.value.trim();

    // VALIDAR MINIMO 5 CARACTERES
    if(taskText.length < 5){
      alert("La tarea debe tener mínimo 5 caracteres");
      return;
    }

    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    const taskLeft = document.createElement("div");
    taskLeft.classList.add("task-left");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskText;

    /* ===== FECHA DE CREACION ===== */

    const fecha = document.createElement("small");
    const ahora = new Date();
    fecha.textContent = ahora.toLocaleString();


    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Eliminar";
    deleteButton.classList.add("delete-btn");


    /* ===== CONFIRMACION ELIMINAR ===== */

    deleteButton.addEventListener("click", function() {

      const confirmar = confirm("¿Seguro que deseas eliminar la tarea?");

      if(confirmar){
         taskItem.remove();
         updateStats();
      }

    });


    /* ===== COMPLETAR TAREA ===== */

    checkbox.addEventListener("change", function() {

      taskItem.classList.toggle("completed");

      if(checkbox.checked){
         taskList.appendChild(taskItem);
      }else{
         taskList.prepend(taskItem);
      }

      updateStats();
    });


    /* ===== ESTRUCTURA ===== */

    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    taskItem.appendChild(taskLeft);
    taskItem.appendChild(fecha);
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);

    input.value = "";

    updateStats();
}


/* ===============================
   COMPLETAR TODAS LAS TAREAS
   =============================== */

completeAll.addEventListener("click", function(){

   const tasks = document.querySelectorAll(".task-item");

   tasks.forEach(function(task){

      const checkbox = task.querySelector("input[type='checkbox']");

      checkbox.checked = true;
      task.classList.add("completed");

   });

   updateStats();

});