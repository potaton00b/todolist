
let project_idCounter = 0;
let currentActiveProject = {};

const state = {
    projects: [],
    currentActiveProject,
    projectFactory,
    todoFactory,
    addProject,
    renameProject,
    getObjectByID,
    deleteProjectByID,
    deleteTaskByID,
    getTaskByID,
}

function addProject(project){
    state["projects"].push(project);
}

function projectFactory(name, todoArray = []){
    project_idCounter += 1;
    return {
        id: `p${project_idCounter}`,
        name,
        todoArray,
        isActive: false,
    }
}

function todoFactory(text){
    return {
        id: "td-"+crypto.randomUUID(),
        text,
        isCompleted: false,
    }
}

function getObjectByID(id){
    return state.projects.find(function(element){
        return element.id === id;
    });
}

function getTaskByID(projectObject, id){
    let obj = projectObject.todoArray.find(function(element){
        return element.id === id;
    });
    
    return obj;
}

function renameProject(projectID, newName){
    let tempObj = getObjectByID(projectID);
    tempObj.name= newName;
}

function deleteProjectByID(id){
    let previousProject;
    for (let i = 0; i < state.projects.length; i++){
        if (state.projects[i].id === id){
            if (i===0 && state.projects.length >= 2){
                previousProject = state.projects[1];
            } else {
                previousProject = state.projects[i-1];
            }
        }
    }
    state.projects = state.projects.filter(function(project) {
        return project.id !== id;
    });

    return previousProject;
}

function deleteTaskByID(taskID){
    
    state.currentActiveProject.todoArray = state.currentActiveProject.todoArray.filter(function(element){
        return element.id !== taskID;
    });
}



export {state};