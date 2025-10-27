
const inputBox=document.querySelector("#input");
const listBox=document.querySelector(".list-container");
function addTask(){
    if(inputBox.value.trim()===""){
        alert("You must write something!");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputBox.value;
        listBox.appendChild(li);
        let span=document.createElement("span");//for creating inline we use span tag
        span.innerHTML= "\u00d7";//it is a unicode of multiply
        li.appendChild(span);
    }
    inputBox.value="";
    saveData();
}
listBox.addEventListener("click", function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }

},false);
//we have to save the list which we create for storing value
function saveData(){
    localStorage.setItem("data", listBox.innerHTML);
}
function displayData(){
    listBox.innerHTML=localStorage.getItem("data");
}
displayData();
