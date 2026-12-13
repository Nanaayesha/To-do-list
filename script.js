const taskInput = document.getElementById("taskInput");
const todoForm = document.querySelector("#todoForm");
const errorText = document.getElementById("errorText");
const taskList = document.getElementById("taskList");
const allTasks = document.querySelectorAll("#taskList li");
const button = document.querySelectorAll("button");

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskInputValue = taskInput.value.trim();
  console.log(taskInputValue);

  if (taskInputValue.length < 3) {
    errorText.textContent = "Task should be atleast 3 Characters ";
    errorText.style.color = "red";
  } else {
    errorText.textContent = "";

    const list = document.createElement("li");
    list.textContent = taskInputValue;
    taskList.appendChild(list);
    list.style.marginBottom = "15px";
    list.style.color = "white";
    list.style.cursor = "pointer";
    list.style.display = "flex";
    list.style.justifyContent = "space-between";

    taskInput.value = "";

    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Delete";
    list.appendChild(btnDelete);
    btnDelete.style.cursor = "pointer";
    btnDelete.style.border = "1px solid white";
    btnDelete.style.padding = "5px 10px";
    btnDelete.style.borderRadius = "5px";
    btnDelete.style.marginLeft = "10px";
    

    btnDelete.addEventListener("click", (event) => {
      event.stopPropagation();
      taskList.removeChild(list);
      
    });

    list.addEventListener("click", () => {
      list.classList.toggle("done");
      list.style.color = "green";
      list.style.textDecoration = "line-through";
    });

    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Edit";
    list.appendChild(btnEdit);
    btnEdit.style.cursor = "pointer";
    btnEdit.style.border = "1px solid white";
    btnEdit.style.padding = "5px 10px";
    btnEdit.style.borderRadius = "5px";
    btnEdit.style.marginLeft = "10px";
    btnEdit.style.textDecoration = "none";

    btnEdit.addEventListener("click", (event) => {
      event.stopPropagation();
      const editTask = document.createElement("li");
      editTask.textContent = "Edited";
      taskList.replaceChild(editTask, list);
      editTask.style.marginBottom = "15px";
      editTask.style.color = "blue";
    });
  }
});
