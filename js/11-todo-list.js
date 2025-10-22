let todolist=[{
    name:'make dinner',
    duedate:2025-12-13},
    {name:'wash clothes',
    duedate:2025-12-14}];
function todorender(){
let todohtml =' ';
for(let i =0; i<todolist.length; i++){
    const todoobject= todolist[i];
    //const name= todoobject.name;
    const {name} = todoobject;
    const duedate = todoobject.duedate;    //saved the data and then generate the html
    const html = `<p>${name} ${duedate} <button onlclick ="">Delete</button></p>`;
    //this is to display the elements of the araay in the paragraph
    todohtml =  todohtml +html;
  
    }
    console.log(todohtml);
     document.querySelector(`.js-todo-list`)
    .innerHTML = todohtml;
}


function addtodo(){
    const todo= document.querySelector('.todo-input');
    
    const todotext = todo.value;
    todolist.push(todotext);
    console.log(todolist);
    todo.value ='';
    todorender();
}
