
function show(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}
function checkWord(){
let v=document.getElementById("word").value.toLowerCase();
if(v==="beautiful"){show("page4");}
else{document.getElementById("hint").innerHTML="Almost 😊";}
}
function celebrate(){
let result=document.getElementById("result");
result.innerHTML="<h1>🎉 Mission Complete 🎉</h1><h2>Ajinkya is smiling right now ❤️</h2>";
for(let i=0;i<120;i++){
let h=document.createElement("div");
h.innerHTML=Math.random()>0.5?"❤️":"✨";
h.style.position="fixed";
h.style.left=Math.random()*100+"vw";
h.style.top="-20px";
h.style.fontSize=(20+Math.random()*20)+"px";
document.body.appendChild(h);
let y=0;
let t=setInterval(()=>{
y+=5;
h.style.top=y+"px";
if(y>window.innerHeight){clearInterval(t);h.remove();}
},25);
}
}
