import {bus} from "../bus.js";


function initSidebarButtons() {
  let sidebarHandler = document.querySelector(".sidebar-projects");
  sidebarHandler.addEventListener("click", function (event) {
    const t = event.target;
    switch (true) {
      case t.matches(".add-project"):
        bus.emit("addProject:clicked");
        break;
    }

    checkIfProjectClicked(event);

    checkIfDeleteProjectClicked(event);

  });
}

function checkIfProjectClicked(event){
    let currentProjectElement = event.target.closest(".projectElement");
    if (!currentProjectElement){
        
    } else{
        bus.emit("selectProject:clicked", currentProjectElement.dataset.projectid);
        
    }
}

function checkIfDeleteProjectClicked(event){
  let element = event.target.closest(".delete-project-icon");
  if (element){
    let projectParent = element.closest(".projectElement");
    bus.emit("deleteProject:clicked", projectParent);
  }

}


const sidebarObj = {
    initSidebarButtons
}


export {sidebarObj};
