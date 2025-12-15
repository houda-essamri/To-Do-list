const taskName = document.body.querySelector("#taskName");
const addbutton = document.body.querySelector("#addTask");
const TaskList = [];

addbutton.addEventListener("click",()=>
    {
        if(taskName.value === "")
        {
            alert("Add a task");
            return;
        }
        const List = document.body.querySelector("#List");
        const task = document.createElement("li");
        task.innerText = taskName.value;
        TaskList.push(task);
        List.appendChild(task);
        const doneButton = document.createElement("button");
        doneButton.innerText = "Done";
        doneButton.classList.add("done");
        task.appendChild(doneButton);
        taskName.value = "";
        doneButton.addEventListener("click", () => {
            task.classList.toggle("complitedTask");
            if (task.classList.contains("complitedTask")) {
                doneButton.innerText = "Not yet";
            } else {
                doneButton.innerText = "Done";
            }
        });
        
})


function traitment()
{
   console.log(taskName.value); 
}