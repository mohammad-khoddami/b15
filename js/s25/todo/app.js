var todoDiv = document.getElementById("todo-list");
var todoInput = document.getElementById("input-task");

var todoList = [];

var isEdit = false;
var editIndex = null;

function print() {
    var finalHtml = "";
    for (var i = 0; i < todoList.length; i++) {
        finalHtml += `
            <div class="todo-item">
                <p>${todoList[i]}</p>
                <div>
                    <button onclick="deleteTodo(${i})">Delete</button>
                    <button onclick="editTodo(${i})">Edit</button>
                </div>
            </div>
        `;
    }
    todoDiv.innerHTML = finalHtml;
}

function addTodo(e) {
    var value = e.target.value;

    if (e.key === "Enter" && value !== "") {
        if (isEdit) {
            todoList[editIndex] = value;
            isEdit = false;
            editIndex = null;
        } else {
            todoList[todoList.length] = value;
        }
        e.target.value = "";
        print();
    }
}

function deleteTodo(index) {
    var newTodo = [];
    for (var i = 0; i < todoList.length; i++) {
        if (i !== index) {
            newTodo[newTodo.length] = todoList[i];
        }
    }
    todoList = newTodo;
    print();
}

function deleteAll() {
    todoList = [];
    print();
}

function editTodo(index) {
    todoInput.value = todoList[index];
    isEdit = true;
    editIndex = index;
}

print();
