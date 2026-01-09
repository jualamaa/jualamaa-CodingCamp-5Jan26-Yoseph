const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filter = document.getElementById("filter");

let todos = [];

// Add todo
form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (todoInput.value === "" || dateInput.value === "") {
    alert("Please fill all fields!");
    return;
  }

  todos.push({
    text: todoInput.value,
    date: dateInput.value
  });

  displayTodos(todos);

  todoInput.value = "";
  dateInput.value = "";
});

// Display todos
function displayTodos(data) {
  todoList.innerHTML = "";

  data.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${todo.text} <small>(${todo.date})</small></span>
      <span class="delete" onclick="removeTodo('${todo.text}','${todo.date}')">delete</span>
    `;

    todoList.appendChild(li);
  });
}

// Delete 
function removeTodo(text, date) {
  todos = todos.filter(todo => !(todo.text === text && todo.date === date));
  applyFilter();
}

// Filter
filter.addEventListener("change", applyFilter);

function applyFilter() {
  const today = new Date().toISOString().split("T")[0];
  let filtered = [];

  if (filter.value === "today") {
    filtered = todos.filter(todo => todo.date === today);
  } 
  else if (filter.value === "future") {
    filtered = todos.filter(todo => todo.date > today);
  } 
  else {
    filtered = todos;
  }

  displayTodos(filtered);
}
