
let todos = [
  {
    id: Date.now() + 1,
    text: "go to gym",
    isCompleted: false
  },
  {
    id: Date.now() + 2,
    text: "study",
    isCompleted: true
  },
  {
    id: Date.now() + 3,
    text: "rest",
    isCompleted: false
  }]

const todofrom = document.querySelector("#todo-form")
const todoInput = document.querySelector("#todo-input")
const todoList = document.querySelector("#todo-list")
const fromBtn =document.querySelector("#from-btn")
const taskCount =document.querySelector("#task-count")
const completeCount =document.querySelector("#complete-count")



todoList.style.flexDirection = "column";


// let isEdit = false //flag

let editTodoid = null //flag



todofrom.addEventListener(`submit`, (e) => {
  e.preventDefault()
  // const todoValue = todoInput.value;
  const todoValue = todoInput.value.trim();  //trim extra space trim karde ga 

  //
  if(!todoValue){
    return
  }
  console.log({editTodoid, todoValue});

  if(editTodoid){
    //edit
    todos =todos.map((todo) => {
      if(todo.id === Number(editTodoid)){
        return {
          ...todo,
          text : todoValue
        } 
      }return todo
    })
        // RESET EDIT MODE
    editTodoid = null;
    todoInput.value = "";
    fromBtn.textContent = "Add";


    //remov cancel editing button edit wala
    document.querySelector(".cancel-edit-btn")?.remove()
   

  }else{
    //adding
  let newTodo = {
    id: Date.now(),
    text: todoValue,
    isCompleted: false
  } 
 todos.push(newTodo)  //jb hn naya todo addhoga firse updated todos render ho jayenge
 }
 todoInput.value = ""
 renderTodo() //jb koi naya todo add hoga firse updated todos ho jayenge
})
// console.log(todofrom);


function renderTodo() {
  todoList.innerHTML = "";
  todos.forEach(function (todo) { 
  const li = document.createElement("li")
  
  li.className = `flex gap-2 border border-slate-300 p-4 rounded-xl `
  li.dataset.id = todo.id
  li.innerHTML =`<input type="checkbox" 
                  data-action="toggle" 
                  data-id="${todo.id}"
                   ${todo.isCompleted ? "checked" : ""}>
                        <p class="flex-1 ${todo.isCompleted ? "line-through" : ""}">${todo.text}</p>
                       
 
                        <div class="flex gap-1.5">
                            <button id="Editbtn" data-action="edit" data-id="${todo.id}">Edit</button>
                            <button id="deletebtn" data-action="delete" data-id="${todo.id}">Delete</button>
                        </div>
                        ` 

  todoList.append(li)  //here we want exact/valid code
    // addTodo(todo)
  })
 taskCount.textContent = `Tasks (${todos.length})`
 completeCount.textContent = `COMPLETED : ${todos.filter((todo) => todo.isCompleted).length}`

}
renderTodo() //jb first file  execute hogi tb existing todos render ho jayenge


// function addTodo(todo) {
  
// }





//event delegation
todoList.addEventListener('click', (e) => {
  e.stopPropagation()
  // console.log(e.target);  //e.target ->jis element per click krte ho
  // console.log(e.currentTarget); //e.currentarget->jis element per event listener attachted h

  const li = e.target.closest('li');
  const id = li?.dataset?.id
  // console.log(e.target);
  let action = e.target.dataset.action
  console.log(action);
  if (action === "delete") {
//      todos = todos.filter((todo) => {
//     if (todo.id !== Number(id)) {
//       return todo
//     }
//   })
// renderTodo()
deleteTodo(id)
  }

  if(action === "edit"){
    StartEdit(id)
    // let currentTodo = todos.find((todo) =>{
    //   if(todo.id === Number(id)){
    //     return todo
    //   }
    // })
    // todoInput.value = currentTodo.text
    // fromBtn.textContent = "Update" 
  }
  if (action === "toggle") {
    todos = todos.map((todo) => {
      if (todo.id === Number(id)) {
        return {
          ...todo,
          isCompleted: !todo.isCompleted
        }
      }
      return todo;
    })
   renderTodo()
  }


  // todos = todos.filter((todo) =>{
  //   if(todo.id !== Number(id)){
  //     return todo;
  //   }
  // })

  // renderTodo()





  // let li = renderTodo.target.closest('li')
  // let btn =e.target.closest('button')
  //  let action = btn?.dataset.action;
  //   let id = li?.dataset?.id
  
//  let checkBox = e.target.closest('input[type = "checkbox"]') //css selector to select only checkbox input element

//   if (action === "edit") {
//     //edit wala part
//     console.log("editing.....");
//   }

  // if (action === "delete") {
  //   deleteTodo(e, id)
  // }
//   if (action === "toggle") {
//     todos = todos.map((todo) => {
//       if (todo.id === Number(id)) {
//         return {
//           ...todo,
//           isCompleted: !todo.isCompleted
//         }
//       }
//       return todo;
//     })
//    renderTodo()
//   }
})



function deleteTodo(id) {  //optimagtion
  todos = todos.filter((todo) => {
    if (todo.id !== Number(id)) {
      return todo
    }
  })
renderTodo()
}


function StartEdit(id) { 
    editTodoid = id;  //id store kara diya
    let currentTodo = todos.find((todo) =>{
      if(todo.id === Number(id)){
        return todo
      }
    })
    todoInput.value = currentTodo.text

    fromBtn.textContent = "Update"

  const oldBtn = document.querySelector(".cancel-edit-btn");
  if (oldBtn){
    oldBtn.remove()
  }
   const btn = document.createElement("btn")
   btn.innerHTML = `<button>cancel edting</button>`
   btn.className = "cancel-edit-btn"
   todofrom.append(btn)
   const buttonGroup = document.createElement("div");
   buttonGroup.className = "form-action"
   buttonGroup.className = "flex flex-col gap-2";
   fromBtn.parentNode.insertBefore(buttonGroup ,fromBtn)
   buttonGroup.appendChild(fromBtn)
   buttonGroup.appendChild(btn)


}
