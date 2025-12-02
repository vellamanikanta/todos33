

let ulContainerList = document.getElementById("todosListContainer");

let addbtn = document.getElementById("addTodoBtn");
let saveBtnEl = document.getElementById("saveButton");



function getListFromLocalStorage(){
    let stringified = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringified);
    if(parsedTodoList===null){
        return [];
    }else{
        return parsedTodoList;
    }
}
let todoList =getListFromLocalStorage();


let todosCount = 0;
saveBtnEl.onclick=function(){
    localStorage.setItem("todoList",JSON.stringify(todoList));
}


addbtn.onclick=function(){

    newTodo();
   
}
     




function onStatusChange(checkboxid, labelId){
    let checkboxEl = document.getElementById(checkboxid);
    let labelEl = document.getElementById(labelId);

    labelEl.classList.toggle("checked");
}
function listDelte(listId){
    let listEl = document.getElementById(listId)
    ulContainerList.removeChild(listEl);

    let indexOfList = todoList.findIndex(function(each){
       let eachtodoId = "list"+each.uniqueNo;
       console.log("listId "+listId)
       console.log("eachtodoId "+eachtodoId);
       if(eachtodoId===listId){
        return true;
       }else{
        return false
       }
        
        
    });
    todoList.splice(indexOfList, 1)
    
    
    
}



function createAndAppend(todo){

        let checkboxid = "checkbox"+todo.uniqueNo;
        let labelId = "label"+todo.uniqueNo;
        let removeId = "delete"+todo.uniqueNo;
        let listId = "list"+todo.uniqueNo;
    

        let listEl = document.createElement("li");
        listEl.classList.add("list-style", "d-flex")
        listEl.id = listId;
        ulContainerList.appendChild(listEl);

        let inputEl = document.createElement("input");
        inputEl.classList.add("input-style");
        inputEl.type="checkbox";
        inputEl.id=checkboxid;
        listEl.appendChild(inputEl);

        let divEl = document.createElement("div");
        divEl.classList.add("todo-container", "d-flex");
        listEl.appendChild(divEl);

        let labelEl = document.createElement("label");
        labelEl.classList.add("label-style");
        labelEl.id=labelId;
        labelEl.setAttribute("for", checkboxid);
        labelEl.textContent=todo.text;
        divEl.appendChild(labelEl);
        inputEl.onclick=function(){
            onStatusChange(checkboxid, labelId);
        }

        let deleteEl = document.createElement("i");
        deleteEl.classList.add("fa-regular", "fa-trash-can", "delete-icon");
        deleteEl.id=removeId
        divEl.appendChild(deleteEl);

        deleteEl.onclick=function(){
            listDelte(listId);
        }

}



function newTodo(){
    
    let userText = document.getElementById("inputText");
    let userValue=userText.value;

    
    if(userValue===""){
        return alert("Please valid text")
    }
     todosCount=todosCount+1;
     console.log(todosCount)
    let newTodoList ={
        text:userValue,
        uniqueNo:todosCount

    };

    todoList.push(newTodoList);

    createAndAppend(newTodoList);
    userText.value="";
    
     
}
for(let todo of todoList){
    createAndAppend(todo);
}




