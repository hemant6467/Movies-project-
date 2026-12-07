

const TodoForm = document.body.querySelector(`#todo-form`)

const TodoInput = document.body.querySelector(`#todo-input`)

const FormButton = document.body.querySelector(`from-btn`)

const TodoList = document.body.querySelector(`#todo-list`)

TodoForm.addEventListener(`submit`, function (e) {
    e.preventDefault()
    let todo = TodoInput.value.trim()
if(todo===``) return 
    console.log(todo);
    TodoArry.push(todo)
    TodoInput.value = ``
    xyx()
})

let TodoArry = [`hello`, `kya baat hai`, `tumaara naam`]


function xyx() {

    TodoList.innerHTML = ``
    TodoArry.forEach( (e,index)=> {

        const li = document.createElement(`li`)

        li.className = "flex gap-2 border border-slate-300 p-4 rounded-xl"

        li.innerHTML = `
                    <input type="checkbox" class="TodoCheck">
                    <p class="flex-1">${e}</p>
                    <div class="flex gap-2">
                        <button class="Edit-btn px-3 py-1bg-amber-200 rounded-lg text-sm font-medium transition">Edit</button>
                        <button class="dlete-btn px-3 py-1 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg text-sm  font-medium
                         transition">Delete</button>
                    </div>
                `
        const checkbox = li.querySelector(`.TodoCheck`)
        const p = li.querySelector(`p`)
        checkbox.addEventListener(`change`, function () {
            {
                if (checkbox.checked) {
                    p.classList.add(`line-through`, `decoration-red-500`, `decoration-2`)
                }else{
                    p.classList.remove(`line-through`, `decoration-red-500`, `decoration-2`)
                }
            }
        })

        const dletebutton=li.querySelector(`.dlete-btn`)
        dletebutton.addEventListener(`click`,function (){
         TodoArry.splice(index,1)
         xyx()
        })

        const editbtn=li.querySelector(`.Edit-btn`)
        editbtn.addEventListener(`click`,function(){
            TodoInput.value=e;
            TodoInput.focus();
            TodoArry.splice(index,1);
            xyx()
            // let newtext=prompt(`Edit task`,e);
            // if(newtext !== null&&newtext.trim() !== ""){
            //     TodoArry[index]=newtext.trim();
            //     xyx()
            // }
        })
        TodoList.appendChild(li)
    });
}
xyx()