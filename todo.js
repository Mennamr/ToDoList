toggleBtn("add");
var taskTitle=document.getElementById('taskTitle');
var taskDesc=document.getElementById('taskDesc');
var taskList=[];
var searchInput=document.getElementById("search");

if (localStorage.getItem("taskItem")) {
 
  var res = JSON.parse(localStorage.getItem("taskItem"));
  console.log(res);

  taskList = res;

  displayTasks(taskList);
}


function addTask(){
    var task={
        title:taskTitle.value,
        desc: taskDesc.value,
        completed: false
    }


    if(task.title==''){
        window.alert("cannot add an empty task");
    }
    else{
    taskList.push(task);
    displayTasks(taskList);
    localStorage.setItem("taskItem",JSON.stringify(taskList));
    }
    toggleBtn("add");
}
function displayTasks(list){
    var box=` `;
    for(var i=0; i<list.length;i++){
        if (!list[i]|| list[i]=='') continue; // skip if null/undefined
        
        box += `  <div class="item" id="task-${i}">
                <div class="item-title">
                <h5 class="${list[i].completed === true? 'done' : ''}">${list[i].title}</h5>
                </div>

                <div class="actions">
                <button class="doneBtn" id="check" onClick="checkItem(${i})"
                ${check=list[i].completed === true? 'uncheck' : '&#10004'}>${check}</button>
                <button class="editBtn" onClick="editItem(${i})">&#9998;</button>
                <button class="dltBtn" onClick="deleteItem(${i})">&#10006;</button>

                </div>
            </div>`;
    }
    document.getElementById('content').innerHTML=box;
}

function editItem(index){
    sessionStorage.setItem("index",index);
    toggleBtn("update");
    title=document.getElementById('taskTitle');
    desc=document.getElementById('taskDesc');
    title.value=taskList[index].title;
    desc.value=taskList[index].desc;

    localStorage.setItem("taskItem", JSON.stringify(taskList));
    search();
}
function update(){
    index=sessionStorage.getItem("index");
    taskList[index].title=title.value;
    taskList[index].desc=desc.value;
    localStorage.setItem("taskItem", JSON.stringify(taskList));
    displayTasks(taskList);
}


function deleteItem(index){
   taskList.splice(index, 1);
   displayTasks(taskList);
   localStorage.setItem("taskItem", JSON.stringify(taskList));
}


function checkItem(index){

    taskList[index].completed=!(taskList[index].completed);
    localStorage.setItem("taskItem", JSON.stringify(taskList));
    displayTasks(taskList);
}

function toggleBtn(state){

    if(state=="add"){
        document.getElementById("updateBtn").style.display = "none";
        document.getElementById("addBtn").style.display = "inline-block";
    }
    else if(state=="update"){
        document.getElementById("updateBtn").style.display = "inline-block";
        document.getElementById("addBtn").style.display = "none";
    }

}

function search(){
    var value=searchInput.value.toLowerCase();
    console.log(value);

    taskList.forEach((task, index)=>{
       
        var taskCards=document.getElementById(`task-${index}`);
        var isVisible=task.title.toLowerCase().includes(value) || task.desc.includes(value);
        taskCards.classList.toggle("hide", !isVisible);     
})
    
}

