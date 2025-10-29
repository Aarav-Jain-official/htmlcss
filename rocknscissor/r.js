let choices=document.querySelectorAll(".a")
let comps=document.querySelector("#compu")
choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        check(choice.getAttribute("id"))}
    )
});
let com=0
const comp=()=>{
const idx= Math.floor(Math.random()*3)
return idx
}
const check=(id)=>{
    let c=comp()
    
    if(id==c){
        console.log("draw")
    }
    else if(id==0&&c==1){
        com++
        comps.innerText=com
    }
    else if(id==1&&c==2){
        com++
        comps.innerText=com
    }
    else if(id==2&&c==0){
        com++
        comps.innerText=com
    }
}
