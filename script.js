const addItem= document.getElementById("addItemBtn");
const list = document.getElementById("list");



addItem.addEventListener("click", ()=>{
let newList = document.createElement("li");

newList.textContent="New item created!";

list.appendChild(newList)


})