function loadTasks() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", "/tasks", true);

    xhr.onload = function () {
        let data = JSON.parse(xhr.responseText);

        let list = document.getElementById("list");
        list.innerHTML = "";

        data.forEach((task, i) => {
            list.innerHTML += `
            <li>
                ${task}
                <button onclick="deleteTask(${i})">Delete</button>
                <button onclick="editTask(${i})">Edit</button>
            </li>`;
        });
    };

    xhr.send();                               
}


function addTask() {
    let task = document.getElementById("taskInput").value;

    let xhr = new XMLHttpRequest();
    xhr.open("POST", "/tasks", true);


    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = loadTasks;

    xhr.send(JSON.stringify({task}));
}


function deleteTask(id) {
    let xhr = new XMLHttpRequest();
    xhr.open("DELETE", "/tasks/" + id, true);

    xhr.onload = loadTasks;

    xhr.send();
}


function editTask(id) {
    let newTask = prompt("Edit task:");

    if (!newTask) return;

    let xhr = new XMLHttpRequest();
    xhr.open("PUT", "/tasks/" + id, true);

    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = loadTasks;

    xhr.send(JSON.stringify({task: newTask}));
}


loadTasks();