// select elements
const input = document.getElementById('todo-input')
const addbtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')
// get data from localstorage in form of string
let saved = localStorage.getItem('todos')
// converted that string formatted data to array if present
let todos = saved?JSON.parse(saved):[];
 addbtn.addEventListener("click", addtodo);
function addtodo(){
    let inp = input.value.trim();
    if(inp=="")return;
    todos.push({
        text: inp,
        completed:false
    });
    input.value = "";
    saveAndRender();
}
function saveAndRender(){
    localStorage.setItem("todos",JSON.stringify(todos));
    render();
}
function render(){
    list.innerHTML=""
    todos.forEach((todo,index) => {
       let li = document.createElement('li');
       const checkbox = document.createElement('input');
       checkbox.type = "checkbox";
       checkbox.checked = todo.completed;
       checkbox.addEventListener("change",()=>{
          toggle(index);
       });
      const span = document.createElement('span');
      span.textContent = todo.text;
      if(todo.completed){
       span.classList.add("completed")
      }
      const button = document.createElement('button');
      button.textContent = 'X'
      button.addEventListener('click',()=>{
            delete_task(index)
      })
      li.appendChild(span);
      li.appendChild(button);
      li.appendChild(checkbox)
      list.appendChild(li);
    })
}
function toggle(index){
    todos[index].completed = !todos[index].completed;
    saveAndRender();
}
function delete_task(index){
    todos.splice(index,1);
    saveAndRender();
}
render();
