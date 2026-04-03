function addNote(){
    let input = document.getElementById("noteInput");
    let text = input.value;

    if(text === "")
        return;

    let noteDiv = document.createElement("div");
    noteDiv.className = "note";

    let p = document.createElement("p");
    p.innerText = text;

    let delBtn = document.createElement("button")
    delBtn.innerText = "Delete";

    document.getElementById("notesContainer").addEventListener("click",function(e){
        if(e.target.tagName === "BUTTON"){
            e.target.parentElement.remove();
            saveData();
        }
    });

    
    
    noteDiv.appendChild(p);
    noteDiv.appendChild(delBtn);

    document.getElementById("notesContainer").appendChild(noteDiv);

    input.value="";

    saveData();
}

function saveData(){
    let container = document.getElementById("notesContainer");
    localStorage.setItem("notes",container.innerHTML);
}

function loadData(){
    let data = localStorage.getItem("notes");

    if(data){
        document.getElementById("notesContainer").innerHTML = data;
    }
}
loadData();