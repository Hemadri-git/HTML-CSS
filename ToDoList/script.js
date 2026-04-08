// function addTask() {
//   const input = document.getElementById("taskInput");
//   const taskText = input.value.trim();

//   if (taskText === "") {
//     alert("Please enter a task");
//     return;
//   }

//   const li = document.createElement("li");

//   // Task text
//   const span = document.createElement("span");
//   span.textContent = taskText;

//   // Toggle complete
//   span.onclick = function () {
//     span.classList.toggle("completed");
//   };

//   // Delete button
//   const deleteBtn = document.createElement("button");
//   deleteBtn.textContent = "X";
//   deleteBtn.className = "delete-btn";

//   deleteBtn.onclick = function () {
//     li.remove();
//   };

//   li.appendChild(span);
//   li.appendChild(deleteBtn);

//   document.getElementById("taskList").appendChild(li);

//   input.value = "";
// 


let a = 445;
let b = 23330;

function add(x, y) {
  return x + y;
}   

console.log(add(a, b)); // Output: 30