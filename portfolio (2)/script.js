const t=document.getElementById('toggle'),m=document.getElementById('menu');
const set=o=>{m.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
t.onclick=()=>set(!m.classList.contains('open'));
m.onclick=e=>{if(e.target.tagName==='A')set(false)};
const links=[...m.querySelectorAll('a')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));
}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));
