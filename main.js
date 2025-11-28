const parallax = document.getElementById("home-img-lg");
const parallax1 = document.getElementById("parallax1");
const parallax2 = document.getElementById("parallax2");

window.addEventListener("scroll", function()
{
    let offset = window.pageYOffset;
    parallax.style.backgroundPositionX = offset*(-0.3)-100 + "px";
})


window.addEventListener("scroll", function()
{
    let offset = window.pageYOffset;
    offset-=3100;
    parallax1.style.backgroundPositionY = offset*(0.1) + "px";
})

window.addEventListener("scroll", function()
{
    let offset = window.pageYOffset;
    offset-=4800;
    parallax2.style.backgroundPositionY = offset*(-0.1) + "px";
})

function myFunction() {
    document.getElementById("check").checked = false;
  }


  
function reveal() {
var reveals = document.querySelectorAll(".reveal");
  
for (var i = 0; i < reveals.length; i++) {
      var windowHeight = window.innerHeight;
      var elementTop = reveals[i].getBoundingClientRect().top;
      var elementVisible = 150;
  
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add("active");
      } else {
        reveals[i].classList.remove("active");
      }
    }
}
  
window.addEventListener("scroll", reveal);

// Enhance Add to Calendar link with a subtle click animation
const addCalBtn = document.querySelector('.add-cal-btn');
if (addCalBtn){
  addCalBtn.addEventListener('click', function(){
    addCalBtn.classList.remove('attn');
    addCalBtn.classList.add('btn-bounce');
    setTimeout(()=>addCalBtn.classList.remove('btn-bounce'), 300);
  });
}

// Blessings: spawn floating hearts on button click
const registrySection = document.getElementById('registry');
if (registrySection){
  const blessBtn = registrySection.querySelector('.huge-btn');
  if (blessBtn){
    blessBtn.addEventListener('click', function(){
      spawnHearts(registrySection, 18);
    });
  }
}

function spawnHearts(container, count){
  const rect = container.getBoundingClientRect();
  for (let i=0; i<count; i++){
    setTimeout(()=>{
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '❤';
      const size = Math.floor(Math.random()*14)+12; // 12-26px
      const left = Math.random() * rect.width;
      const duration = (Math.random()*1.5)+2.2; // 2.2s - 3.7s
      const hue = Math.floor(Math.random()*20)+340; // pink-red range
      heart.style.left = left + 'px';
      heart.style.bottom = '20px';
      heart.style.fontSize = size + 'px';
      heart.style.color = `hsl(${hue} 80% 64%)`;
      heart.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,.3))';
      heart.style.animationDuration = duration + 's';
      container.appendChild(heart);
      setTimeout(()=>{ heart.remove(); }, duration*1000);
    }, i*80);
  }
}