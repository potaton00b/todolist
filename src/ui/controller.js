import {bus} from "../bus.js";
import {state} from "../state.js";



bus.on("test-press", function(){
    let tempObj = state.projectFactory("testProject");
    state.addProject(tempObj);
    
});

bus.on("addProject:clicked", function(){
    let tempObj = state.projectFactory("New Project");

    //TESTING (DELETE LATER)
    //tempObj.todoArray.push(state.todoFactory("TEST TEXT DELETE LATER IN CONTROLLER.JS"));
    //tempObj.todoArray.push(state.todoFactory("SECOND TEST TEXT DELETE IN CONTROLLER.JS"));
    //TESTING ABOVE

    state.addProject(tempObj);
    bus.emit("addProject:created", tempObj.id);
});

bus.on("addProject:renamed", function(obj){
    state.renameProject(obj.objID, obj.finishedName);
});

bus.on("selectProject:clicked", function(projectID){
    for (let i = 0; i < state.projects.length; i++){
        state.projects[i].isActive = false;
    }
    let tempObj = state.getObjectByID(projectID);
    tempObj.isActive = true;
    state.currentActiveProject = tempObj;
    bus.emit("selectProject:display", tempObj);
});

bus.on("addTask:submitted", function(taskText){
    let taskObj = state.todoFactory(taskText)
    state.currentActiveProject.todoArray.push(taskObj);
    bus.emit("addTask:created", taskObj);
});

bus.on("deleteProject:clicked", function(projectElement){
    let projectID = projectElement.dataset.projectid;
    

    let previousProject = state.deleteProjectByID(projectID);

    bus.emit("deleteProject:deleted", {projectID, numProjects: state.projects.length, previousProject,});
    
    
});

bus.on("deleteTask:clicked", function(taskDOM){
    let taskID = taskDOM.id;
    state.deleteTaskByID(taskID);
    bus.emit("deleteTask:deleted", taskID);
    
});

bus.on("completeTask:clicked", function(taskDOM){
    state.getTaskByID(state.currentActiveProject, taskDOM.id).isCompleted=true;
    bus.emit("completeTask:completed", taskDOM);
});


