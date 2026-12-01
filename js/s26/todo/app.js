var todoDiv = document.getElementById("todo-list");
var todoInput = document.getElementById("input-task");

var todoList = JSON.parse(localStorage.getItem("todo-list")) || [];

var isEdit = false;
var editIndex = null;

function print(filter = "all") {
    var finalHtml = "";
    for (var i = 0; i < todoList.length; i++) {
        if (todoList[i].status === filter || filter === "all") {
            var isChecked = todoList[i].status === "complete" ? "checked" : "";
            finalHtml += `
                <div class="todo-item">
                    <div style="display: flex">
                        <input type="checkbox" ${isChecked} onclick="handleChangeStatus(event, ${i})" />
                        <p>${todoList[i].title}</p>                
                    </div>
                    <div>
                        <button onclick="deleteTodo(${i})">Delete</button>
                        <button onclick="editTodo(${i})">Edit</button>
                    </div>
                </div>
            `;
        }
    }
    todoDiv.innerHTML = finalHtml;
}

function handleChangeStatus(e, index) {
    if (e.target.checked) {
        todoList[index].status = "complete";
    } else {
        todoList[index].status = "pending";
    }
    console.log(todoList);
}

function addTodo(e) {
    var value = e.target.value;
    // value = value.trim();

    if (e.key === "Enter" && value !== "") {
        if (isEdit) {
            todoList[editIndex].title = value;
            isEdit = false;
            editIndex = null;
            saveToLocalStorage();
        } else {
            todoList[todoList.length] = { title: value, status: "pending" };
            saveToLocalStorage();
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
    saveToLocalStorage();
    print();
}

function deleteAll() {
    todoList = [];
    saveToLocalStorage();
    print();
}

function editTodo(index) {
    todoInput.value = todoList[index].title;
    isEdit = true;
    editIndex = index;
}

function saveToLocalStorage() {
    localStorage.setItem("todo-list", JSON.stringify(todoList));
}

print();
