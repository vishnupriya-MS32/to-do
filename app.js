const STORAGE_KEY = "todos";

let state = {
    todos: [],
    filter: "all"
};

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

// Load tasks from localStorage
function loadTodos() {
    const savedTodos = localStorage.getItem(STORAGE_KEY);

    if (savedTodos) {
        state.todos = JSON.parse(savedTodos);
    }
}

// Save tasks to localStorage
function saveTodos() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.todos)
    );
}

// Add task
function addTodo(text) {
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    state.todos.push(todo);

    saveTodos();
    render();
}

// Toggle completed status
function toggleTodo(id) {
    state.todos = state.todos.map(todo => {
        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }
        return todo;
    });

    saveTodos();
    render();
}

// Edit task
function editTodo(id) {
    const todo = state.todos.find(todo => todo.id === id);

    if (!todo) return;

    const updatedText = prompt("Edit Task:", todo.text);

    if (
        updatedText !== null &&
        updatedText.trim() !== ""
    ) {
        todo.text = updatedText.trim();

        saveTodos();
        render();
    }
}

// Delete task
function deleteTodo(id) {
    state.todos = state.todos.filter(
        todo => todo.id !== id
    );

    saveTodos();
    render();
}

// Filter tasks
function getFilteredTodos() {
    if (state.filter === "active") {
        return state.todos.filter(
            todo => !todo.completed
        );
    }

    if (state.filter === "completed") {
        return state.todos.filter(
            todo => todo.completed
        );
    }

    return state.todos;
}

// Render tasks
function render() {
    list.innerHTML = "";

    const todos = getFilteredTodos();

    todos.forEach(todo => {
        const li = document.createElement("li");

        li.dataset.id = todo.id;

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${todo.text}</span>
            <div class="actions">
                <button class="done">
                    ${todo.completed ? "Undo" : "Done"}
                </button>

                <button class="edit">
                    Edit
                </button>

                <button class="delete">
                    Delete
                </button>
            </div>
        `;

        list.appendChild(li);
    });
}

// Add task event
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = input.value.trim();

    if (text === "") return;

    addTodo(text);

    input.value = "";
});

// Event delegation for buttons
list.addEventListener("click", function (e) {

    const button = e.target;

    const li = button.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    if (button.classList.contains("done")) {
        toggleTodo(id);
    }

    else if (button.classList.contains("edit")) {
        editTodo(id);
    }

    else if (button.classList.contains("delete")) {
        deleteTodo(id);
    }
});

// Filter buttons
document.querySelectorAll(".filters button")
    .forEach(button => {

        button.addEventListener("click", function () {

            document.querySelectorAll(".filters button")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            this.classList.add("active");

            state.filter = this.dataset.filter;

            render();
        });

    });

// Initialize app
function init() {
    loadTodos();
    render();
}

init();