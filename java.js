function showTab(btn,section,box){

let parent = btn.parentElement;

parent.querySelectorAll(".tab-content").forEach(el=>{
el.style.display="none";
});

parent.querySelectorAll(".filter-btn").forEach(el=>{
el.classList.remove("active");
});

document.getElementById(section+"-"+box).style.display="block";

btn.classList.add("active");

}


  function showOutput(id) {
    console.log("Clicked:", id);
  }



function showOutput(id){

document.getElementById("buttonSection").style.display="none";

let outputs=document.querySelectorAll(".output");

outputs.forEach(out=>{
out.style.display="none";
});

document.getElementById(id).style.display="block";

}

function goBack(){

document.getElementById("buttonSection").style.display="block";

let outputs=document.querySelectorAll(".output");

outputs.forEach(out=>{
out.style.display="none";
});

}
