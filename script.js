const taskInput = document.getElementById("taskInput");
const todoForm = document.querySelector("#todoForm");
const errorText = document.getElementById("errorText");
const taskList = document.getElementById("taskList");
const allList = document.querySelectorAll("#taskList li");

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
    list.style.alignItems = "center";
    list.style.justifyContent = "space-between";

    list.addEventListener("click", () => {
      list.classList.toggle("done");
      list.style.color = "green";
      list.style.textDecoration = "line-through";
    });

        const divButton = document.createElement("div");
    list.appendChild(divButton);
    divButton.style.display = "flex";
    divButton.style.gap = "10px";
    divButton.style.marginLeft = "10px";

    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Delete";
    divButton.appendChild(btnDelete);
    btnDelete.style.cursor = "pointer";
    btnDelete.style.border = "1px solid white";
    btnDelete.style.borderRadius = "8px";
    btnDelete.style.padding = "5px 10px";
    
    btnDelete.addEventListener("click", (event) => {
      event.stopPropagation();
      taskList.removeChild(list);
    });

    btnDelete.addEventListener("mouseover", () => {
      btnDelete.style.backgroundColor = "red";
      btnDelete.style.color = "white";
    });

    btnDelete.addEventListener("mouseout", () => {
      btnDelete.style.backgroundColor = "transparent";
      btnDelete.style.color = "white";
    });

    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Edit";
    divButton.appendChild(btnEdit);
    btnEdit.style.cursor = "pointer";
    btnEdit.style.border = "1px solid white";
    btnEdit.style.borderRadius = "8px";
    btnEdit.style.padding = "5px 10px";
    btnEdit.style.textDecoration = "none";
    

    btnEdit.addEventListener("click", (event) => {
      event.stopPropagation();
      const editTask = document.createElement("li");
      editTask.textContent = "Edited";
      taskList.replaceChild(editTask, list);
      editTask.style.color = "blue";
    });

    btnEdit.addEventListener("mouseover", () => {
      btnEdit.style.backgroundColor = "#3B82F6";
      btnEdit.style.color = "white";
    });

    btnEdit.addEventListener("mouseout", () => {
      btnEdit.style.backgroundColor = "transparent";
      btnEdit.style.color = "white";
    });
  }
});
