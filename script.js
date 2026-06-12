let iconMoon = document.querySelector(".icon-moon");

iconMoon.addEventListener("click", function(){
    document.body.classList.toggle("dark");

    iconMoon.src = document.body.classList.contains("dark")
        ? "images/icon-sun.svg"
        : "images/icon-moon.svg";

});


const todoForm = document.querySelector(".input-box");

const todoInput = document.querySelector(".todo-input");

const todoListUL = document.querySelector(".todo-list");

const numOfItems = document.querySelector(".num-of-items");

const clearCompleted = document.querySelector(".clear-Completed");

const allSection = document.querySelectorAll(".all-section");

const activeSection = document.querySelectorAll(".active-section");

const completedSection = document.querySelectorAll(".completed-section");

let draggedIndex = null;
let allTodos = getTodos();
let currentFilter = "all";
updateTodoList();

todoForm.addEventListener("submit", function(e){
    e.preventDefault();
    addTodo();
});

function addTodo(){
    const todoText = todoInput.value.trim();
    if(todoText.length > 0){
        const todoObject = {
            text: todoText,
            completed: false
        }
        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = "";
    }
}

function updateTodoList(){
    console.log(currentFilter);
    todoListUL.innerHTML = "";

    let todosToShow = allTodos;

    if(currentFilter === "active"){

        todosToShow = allTodos.filter(todo => !todo.completed);

    }else if(currentFilter === "completed"){

        todosToShow = allTodos.filter(todo => todo.completed);
        
    }


    todosToShow.forEach((todo, todoIndex) => {
        let todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    });

    updateItemsLeft();
    updateFilterButtons()
}

allSection.forEach(section => {
    section.addEventListener("click", () => {
    currentFilter = "all";
    updateTodoList();
});
});

activeSection.forEach(section => {
    section.addEventListener("click", () => {
    currentFilter = "active";
    updateTodoList();
});
});

completedSection.forEach(section => {
    section.addEventListener("click",() => {
    currentFilter = "completed";
    updateTodoList();
});
});



function createTodoItem(todo, todoIndex){
    let todoId = "todo-"+todoIndex;
    const todoLI = document.createElement("li");
    const todoText = todo.text;
    todoLI.className = "todo";
    todoLI.draggable = true;
    todoLI.addEventListener("dragstart", () => {
        draggedIndex = todoIndex;
    });

    todoLI.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    todoLI.addEventListener("drop", () => {
        const draggedTodo = allTodos[draggedIndex];
        allTodos.splice(draggedIndex, 1);
        allTodos.splice(todoIndex, 0, draggedTodo);

        saveTodos();
        updateTodoList();
    })
    todoLI.innerHTML = `
        <input type="checkbox" id="${todoId}">
        <label class="custom-checkbox-1" for="${todoId}">
        <img src="images/icon-check.svg" alt="icon-check">
        </label>

        <label class="todo-text" for="${todoId}">
        ${todoText}
        </label>

        <button class="delete-btn">
        <img src="images/icon-cross.svg" alt="icon-cross">
        </button>
        `;

    
    const deleteButton = todoLI.querySelector(".delete-btn");
    deleteButton.addEventListener("click",() => {
        deleteTodoItem(todoIndex);
    })

    const checkbox = todoLI.querySelector("input");
    checkbox.addEventListener("change", ()=>{
        allTodos[todoIndex].completed = checkbox.checked;
        saveTodos();
        updateItemsLeft();
    })
    checkbox.checked = todo.completed;
    return todoLI;
}

function deleteTodoItem(todoIndex){
    allTodos = allTodos.filter((_, i)=> i !== todoIndex);
    saveTodos();
    updateTodoList();
}

function saveTodos(){
    const todosJson = JSON.stringify(allTodos);
    localStorage.setItem("todos", todosJson);
}

saveTodos();

function getTodos(){
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}


function updateItemsLeft() {
    const activeTodos = allTodos.filter(todo => !todo.completed);
    numOfItems.textContent = activeTodos.length;
}

clearCompleted.addEventListener("click", () => {
    clearCompletedTodos();
})

function clearCompletedTodos(){
    allTodos = allTodos.filter(todo => !todo.completed);
    saveTodos();
    updateTodoList();
}

function updateFilterButtons(){ 

    document.querySelectorAll(".all-section").forEach(btn => btn.classList.remove("active-filter"));

    document.querySelectorAll(".active-section").forEach(btn => btn.classList.remove("active-filter"));

    document.querySelectorAll(".completed-section").forEach(btn => btn.classList.remove("active-filter"));

    if(currentFilter === "all"){

        document.querySelectorAll(".all-section").forEach(btn => btn.classList.add("active-filter"));

    }else if(currentFilter === "active"){

        document.querySelectorAll(".active-section").forEach(btn => btn.classList.add("active-filter"));

    }else if(currentFilter === "completed"){

        document.querySelectorAll(".completed-section").forEach(btn => btn.classList.add("active-filter"));
        
    }
}
