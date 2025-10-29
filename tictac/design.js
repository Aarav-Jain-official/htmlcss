let button=document.querySelectorAll(".a")
let t=true
let m=document.querySelector(".msg")
let reset=document.querySelector("#r")
let p=document.querySelector("#p")
const wp=[[1,2,3],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[3,5,7]]
button.forEach((b)=>{
    b.addEventListener("click",()=>{
    if(t==true){
        b.innerText="x"
        t=false;
    }else{
        b.innerText="o"
        t=true;
    }
    b.disabled=true;
checkwin();
})})
const checkwin=()=>{
    for(let p of wp){
    let a1=button[p[0]-1].innerText
    let a2=button[p[1]-1].innerText
    let a3=button[p[2]-1].innerText
   if(a1!="" && a2!="" && a3!=""){ if(a1===a2&&a2===a3){
m.classList.remove("hide")
m.innerText=`${a1.toUpperCase()} wins!`
    }
 }}
}
reset.addEventListener("click",()=>{
    button.forEach((b)=>{
        b.innerText=""
    b.disabled=false;})
})
p.addEventListener("click",()=>{
    button.forEach((b)=>{
        b.innerText=""
    b.disabled=false;
m.innerText=""
m.classList.add("hide")})
})