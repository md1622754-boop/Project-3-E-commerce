// Multiple slider support
document.querySelectorAll(".slider-section").forEach(section => {
    let slider = section.querySelector(".car-slider");
    section.querySelector(".right-btn").onclick = () => {
        slider.scrollBy({ left: 300, behavior: "smooth" });
    };
    section.querySelector(".left-btn").onclick = () => {
        slider.scrollBy({ left: -300, behavior: "smooth" });
    };
});  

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

// =========================
// MULTIPLE VIEW DETAILS
// =========================
function showDetails(detailsId){

    // main section hide
    document.getElementById("carSection").style.display="none";

    // সব details hide
    document.querySelectorAll(".details-section").forEach(section=>{
        section.style.display="none";
    });

    // target details show
    document.getElementById(detailsId).style.display="block";

    // top এ নিয়ে যাবে
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function backPage(){

    // সব details hide
    document.querySelectorAll(".details-section").forEach(section=>{
        section.style.display="none";
    });

    // main section show
    document.getElementById("carSection").style.display="block";

    // top এ নিয়ে যাবে
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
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
