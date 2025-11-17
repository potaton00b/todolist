import {bus} from "../bus.js";

let content = document.querySelector("html");

function drawContent(text){
    let newText = document.createElement("div")
    newText.innerHTML = /*html*/`
        <h1>${text}</h1>
    `;
    content.appendChild(newText);
}

bus.on("addProject:created", function(objID){
    createNewProjectDOM(objID);
});

function createNewProjectDOM(objID){
    let projectListElement = document.querySelector(".project-list");
    let newProjectWrapper = document.createElement("div");
    let newProjectInput = document.createElement("input");
    newProjectWrapper.dataset.projectid = objID;
    newProjectWrapper.appendChild(newProjectInput);
    newProjectInput.placeholder = "New Project...";
    
    projectListElement.appendChild(newProjectWrapper);
    
    newProjectInput.focus();
    newProjectInput.select();

    newProjectInput.addEventListener("keydown", function(event){
        if (event.key === "Enter"){
            finishEditing();
        }
    });
    newProjectInput.addEventListener("blur", finishEditing);

    let done=false;
    function finishEditing(){
        if (done){
            return;
        }
        done=true;
        let finishedName = newProjectInput.value;
        if (finishedName === ""){
            finishedName = "New Project";
        }
        newProjectWrapper.innerHTML = /*html*/`
            <p>${finishedName}</p>  <span class="material-symbols-outlined delete-project-icon">delete</span>
        `;

        newProjectWrapper.className = "projectElement "+objID+"-wrapper";
        bus.emit("addProject:renamed", {objID, finishedName});
    }
}

bus.on("selectProject:display", function(projectObj){
    let contentPaneBody = document.querySelector(".content-pane-body");
    contentPaneBody.classList.remove("hidden");
    document.querySelector(".content-pane-header").classList.remove("hidden")

    drawContentPaneActive(projectObj);
    drawContentPaneCompleted(projectObj);
});

function createTaskElement(taskObject){
    let element = document.createElement("div");
    element.id = taskObject.id;
    element.classList = "taskElement";
    element.innerHTML = /*html*/`
        <span class="task-checkbox">  <span class="material-symbols-outlined checkbox-hidden">check</span>  </span><p>${taskObject.text}</p><span class="material-symbols-outlined task-delete">delete</span>
    `;
    return element;
}
function drawContentPaneActive(projectObj){
    let taskTitle = document.querySelector("#project-title");
    taskTitle.innerHTML=`${projectObj.name}`;

    let activePane = document.querySelector(".content-pane-active-tasks");
    activePane.innerHTML = "";
    for (let i = 0; i < projectObj.todoArray.length; i++){
        let taskElement = createTaskElement(projectObj.todoArray[i]);
        activePane.appendChild(taskElement);
    }
}

function drawContentPaneCompleted(projectObj){

}

bus.on("addTask:created", function(taskObj){
    let newTask = createTaskElement(taskObj);
    let activePane = document.querySelector(".content-pane-active-tasks");
    activePane.appendChild(newTask);

});

bus.on("deleteProject:deleted", function(projectWrapper){
    document.querySelector(`.${projectWrapper.projectID}-wrapper`).remove();
    console.log("num projects: " + projectWrapper.numProjects);
    if (projectWrapper.numProjects === 0){
        let contentPaneBody = document.querySelector(".content-pane-body");
        contentPaneBody.classList.add("hidden");
        document.querySelector(".content-pane-header").classList.add("hidden");
    } else {
        drawContentPaneActive(projectWrapper.previousProject)
    }
});

bus.on("deleteTask:deleted", function(taskID){
    document.querySelector(`#${taskID}`).remove();
});

bus.on("completeTask:completed", function(taskDOM){
    document.querySelector(`#${taskDOM.id}`).remove();
    taskDOM.classList.add("completed-task");
    document.querySelector(".content-pane-completed-tasks").appendChild(taskDOM);
    const hiddenEl = taskDOM.querySelector(".checkbox-hidden");
    if (hiddenEl){
        hiddenEl.classList.remove("checkbox-hidden");
    }
});

const displayer = {
    drawContent
}
