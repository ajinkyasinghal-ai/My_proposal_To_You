function next(id){
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}
function checkWord(){
const a=document.getElementById('ans').value.toLowerCase();
if(a==='beautiful'){next('p3');}
else{document.getElementById('msg').innerText='Try again 😊';}
}
function finale(){next('final');}
function yesClicked(){
document.getElementById('result').innerHTML='<h1>🎉❤️ Yay! This made Ajinkya very happy ❤️🎉</h1>';
for(let i=0;i<60;i++){let h=document.createElement('div');h.innerHTML='❤️';h.style.position='fixed';h.style.left=Math.random()*100+'vw';h.style.top='-20px';h.style.fontSize='30px';document.body.appendChild(h);let y=0;let t=setInterval(()=>{y+=5;h.style.top=y+'px';if(y>window.innerHeight){clearInterval(t);h.remove();}},30);}
}
function maybe(){
alert('Take your time. The answer matters less than your happiness. 😊');
}
