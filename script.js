function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    let tasks=document.querySelectorAll("#taskList span");
    for (let i=0;i<tasks.length;i++){
        if (tasks[i].innerText.toLowerCase()===taskText.toLowerCase()){
            let msg = document.getElementById("message");
            msg.innerText = "Task already exists!";
            msg.style.display = "block";
            return
        }
    }
    let msg=document.getElementById("message");
    msg.style.display="none";
    

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText;

    span.onclick = function () {
        span.classList.toggle("completed");
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "DELETE";

    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}