import "./ui/controller.js";
import "./ui/content.js";
import "./ui/displayer.js";
import {sidebarObj} from "./ui/sidebar.js";
import { contentPaneObj } from "./ui/content.js";
import "../styles/styles.css";

function initialize() {
  addIcons();
  drawSidebar();
  drawContentPane();
  sidebarObj.initSidebarButtons();
  contentPaneObj.initContentPaneButtons();
}

function drawSidebar() {
  let sidebar = document.createElement("div");
  sidebar.className = "sidebar";
  sidebar.innerHTML = /*html*/ `
        <div class="sidebar-title">
        <span class="material-symbols-outlined">select_check_box</span>
        My Tasks
        </div>
        <div class="sidebar-projects">
            <div class="project-list">
    
            </div>
            <div class="add-project"><span class="material-symbols-outlined add-icon">add</span>Add project</div>
        </div>
    `;
  document.querySelector(".container").prepend(sidebar);
}

function drawContentPane() {
    let contentPane = document.createElement("div");
    contentPane.className = "contentPane";
    contentPane.innerHTML = /*html*/`
        <div class="content-pane-header hidden">
            <p id="project-title">My Tasks (temp)</p>
            <p id="num-active-tasks">X active tasks</p>
        </div>
        <div id="content-pane-divider"></div>
        <div class="content-pane-body hidden">
            <div class="content-pane-add-task">
                
                    <div id="add-task-component">
                    <div id="input-wrapper"><input class="input-form" type="text" name="addForm" placeholder = "add form"></div> <div id="add-task-button"><span class="material-symbols-outlined add-task-icon">add</span></div>
                    </div>
                    
                
            </div>
            <div class="content-pane-active">
                <h3>Active</h3>
                <div class="content-pane-active-tasks">
                    <div><p>activetask1</p></div>
                    <div><p>activetask2</p></div>
                    <div><p>activetask3</p></div>
                </div>
            </div>
            <div class="content-pane-completed">
                <h3>Completed</h3>
                <div class="content-pane-completed-tasks">
                    
                </div>
            </div>
        </div>
    `;
    document.querySelector(".container").appendChild(contentPane);
}

function addIcons() {
  let head = document.querySelector("head");
  let iconString = /*html*/ `
       <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=swap" />
        `;
  head.insertAdjacentHTML("afterbegin", iconString);
}

initialize();
