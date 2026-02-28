function enterSite(){
document.getElementById("intro").style.display="none";
confetti({particleCount:250,spread:120,origin:{y:0.6},colors:['#e75480','#ffc0cb','#fff0f5']});
}

// Countdown
var countDownDate = new Date("May 16, 2026 20:00:00").getTime();
setInterval(function(){
var now = new Date().getTime();
var distance = countDownDate - now;
document.getElementById("days").innerHTML = Math.floor(distance/(1000*60*60*24));
document.getElementById("hours").innerHTML = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
document.getElementById("minutes").innerHTML = Math.floor((distance%(1000*60*60))/(1000*60));
document.getElementById("seconds").innerHTML = Math.floor((distance%(1000*60))/1000);
},1000);

// Zlatne čestice
var canvas = document.getElementById("particles");
var ctx = canvas.getContext("2d");
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
var particles = [];
for(let i=0;i<120;i++){
particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+1,d:Math.random()*0.6+0.2});
}
function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach(p=>{
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fillStyle="#e75480";
ctx.fill();
p.y+=p.d;
if(p.y>canvas.height)p.y=0;
});
requestAnimationFrame(draw);
}
draw();

// RSVP forma -> Google Sheet + konfeti
document.getElementById("rsvpForm").addEventListener("submit", function(e){
e.preventDefault();
const name = this.querySelector("input").value;
const attendance = this.querySelector("select").value;

fetch("https://script.google.com/macros/s/AKfycbwILD_4mgInhK6Lws_zyNn2gAmcHauJQEfL5X-QEqeBkoUzFupuGgGWZWp-AAZpJEM7LQ/exec",{ // Zameni sa URL iz Google Apps Script
method:"POST",
body: JSON.stringify({name:name, attendance:attendance})
}).then(res => res.json())
.then(data => {
document.getElementById("rsvpForm").style.display="none";
document.getElementById("confirmation").style.display="block";
confetti({particleCount:400,spread:160,origin:{y:0.5},colors:['#e75480','#ffc0cb','#fff0f5']});
}).catch(err => alert("Došlo je do greške, pokušaj kasnije."));
});