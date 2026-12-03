
const box = document.getElementById("no");

const container = document.getElementById("main");


function hideNo(event) {

    const x = Math.random() * window.innerWidth- box.offsetWidth;
    const y = Math.random() * window.innerHeight- box.offsetHeight;

 

    box.style.position = "fixed";
    box.style.bottom = `${y}px`;
    box.style.left = `${x}px`;
   
};
 box.addEventListener("mouseover", hideNo);


 function love(){
var x = document.getElementById("love");

 
    x.style.display = "block";
  
    container.style.display = "none";
document.body.style.backgroundImage = "url('rose.gif')"; 

  document.body.style.backgroundAttachment="fixed";
  
 }
