import { bus } from "../bus.js";

function initContentPaneButtons() {
  let contentPaneHeader = document.querySelector("#add-task-component");
  let inputForm = document.querySelector(".input-form");
  let contentPaneBody = document.querySelector(".content-pane-body");
  let firstTime = true;
  contentPaneHeader.addEventListener("click", function (event) {
    if (event.target.closest("#add-task-button")) {
        emitAddTaskEvent();
    }
    });

  inputForm.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        emitAddTaskEvent()
    }
    });
  
    contentPaneBody.addEventListener("click", function(event){
      
      if (event.target.closest(".task-checkbox")){
        bus.emit("completeTask:clicked", event.target.closest(".taskElement"));
      }
      if (event.target.closest(".task-delete")){
        bus.emit("deleteTask:clicked", event.target.closest(".taskElement"));
      }


    });

    
  
  
  function emitAddTaskEvent(event) {
    bus.emit("addTask:submitted", inputForm.value);
    inputForm.value = "";
  }
}

const contentPaneObj = {
  initContentPaneButtons,
};

export { contentPaneObj };
