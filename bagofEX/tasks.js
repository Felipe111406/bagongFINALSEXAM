let totalTasks = 0;
let completedTasks = 0;

function addTask(){

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if(taskText == ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText;

    let buttonDiv = document.createElement("div");
    buttonDiv.className = "task-buttons";

    let doneButton = document.createElement("button");
    doneButton.innerText = "Done";

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";

    doneButton.onclick = function(){

        if(li.classList.contains("done")){
            li.classList.remove("done");
            completedTasks--;
        }
        else{
            li.classList.add("done");
            completedTasks++;
        }

        updateCounter();

    };

    deleteButton.onclick = function(){

        if(li.classList.contains("done")){
            completedTasks--;
        }

        li.remove();
        totalTasks--;

        updateCounter();

    };

    buttonDiv.appendChild(doneButton);
    buttonDiv.appendChild(deleteButton);

    li.appendChild(span);
    li.appendChild(buttonDiv);

    document.getElementById("taskList").appendChild(li);

    totalTasks++;

    updateCounter();

    taskInput.value = "";

}

function updateCounter(){

    document.getElementById("total").innerText = totalTasks;

    document.getElementById("completed").innerText = completedTasks;

    document.getElementById("pending").innerText = totalTasks - completedTasks;

}