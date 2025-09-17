
function toggleTheme(){
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
  let btn=document.querySelector('.theme-toggle');
  if(document.body.classList.contains('dark')){btn.textContent='☀️';}
  else{btn.textContent='🌙';}
}
document.addEventListener("DOMContentLoaded",()=>{
  document.body.classList.add('light');
});
document.querySelectorAll("form").forEach(form=>{
  form.addEventListener("submit",e=>{
    e.preventDefault();
    alert("Message sent successfully!");
  });
});
