// Minimal JS: mobile nav toggle
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.querySelector('.nav-toggle');
  const nav=document.querySelector('.nav');
  if(btn && nav){
    btn.addEventListener('click',()=>{
      const shown = nav.style.display === 'flex';
      nav.style.display = shown ? 'none' : 'flex';
    });
  }
});
