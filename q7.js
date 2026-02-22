let todoList = [];

function addTask(task) {
    todoList.push(task);
}

function viewTasks() {
    todoList.forEach((task, index) => {
        console.log(index + ": " + task);
    });
}

function updateTask(index, newTask) {
    if (index >= 0 && index < todoList.length) {
        todoList[index] = newTask;
    }
}

function deleteTask(index) {
    if (index >= 0 && index < todoList.length) {
        todoList.splice(index, 1);
    }
}

addTask("Study JS");
addTask("Complete Assignment");
addTask("Push to GitHub");

viewTasks();

updateTask(1, "Complete API Assignment");
deleteTask(0);

viewTasks();