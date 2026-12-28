{
const SKILLS=[
  ['code','Programming languages',['C#','TypeScript','SQL','JavaScript','HTML5','CSS3 / SCSS']],
  ['server','Backend',['ASP.NET Core Web API','Entity Framework Core','.NET','RESTful APIs','SignalR','OAuth 2.0','JWT','ASP.NET MVC']],
  ['db','Databases',['Microsoft SQL Server','PostgreSQL','Query optimisation','MySQL','Vector databases','SQL Server Management Studio (SSMS)','pgAdmin','MySQL Workbench']],
  ['ui','Frontend',['Angular','TypeScript','RxJS (state management)','ngx-formly','Angular Material','Responsive design','Web accessibility','React','Next.js','Razor Pages','Bootstrap','Tailwind CSS']],
  ['shield','Architecture',['RESTful API design','Microservices','Monolithic','MVC','Monorepo']],
  ['spark','AI and LLM',['LLM-based AI agents','Retrieval-augmented generation (RAG)','AI chatbots','Prompt engineering','AI-assisted development','n8n workflow automation']],
  ['rocket','Testing and practices',['Playwright (E2E)','Unit testing (Jest)','Code reviews','Debugging','Technical documentation']],
  ['layers','Cloud and DevOps',['Docker','IIS','Octopus Deploy','GitHub Actions','CI/CD','Windows and Linux servers','AWS','Azure']],
  ['tool','Tools and ways of working',['Agile / Scrum','Kanban','Git (GitHub, Bitbucket)','Jira','Confluence','Figma']]
];
const TICK=['Angular','TypeScript','C#','ASP.NET Core','SQL Server','PostgreSQL','RxJS','ngx-formly','SignalR','Entity Framework Core','Playwright','Docker','React','Next.js'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.getElementById('skillList').innerHTML=SKILLS.map(([ic,t,items])=>
  `<div class="row"><h3><svg class="skill-ic" aria-hidden="true"><use href="#i-${ic}"/></svg>${esc(t)}</h3><p class="items">${items.map(i=>`<span>${esc(i)}</span>`).join(' ')}</p></div>`).join('');
const once=TICK.map(t=>`<span>${esc(t)}</span>`).join('');
document.getElementById('track').innerHTML=once+once;
document.getElementById('yr').textContent=new Date().getFullYear();
const links=[...document.querySelectorAll('.nav a')];
const secIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));
}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>secIO.observe(s));

// mobile menu
const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
const setMenu=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');btn.querySelector('use').setAttribute('href',o?'#i-x':'#i-menu')};
btn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
// shorten long job lists on phones
document.querySelectorAll('.job').forEach(j=>{
  const n=j.querySelectorAll('li').length;if(n<=3)return;
  j.classList.add('clamp');
  const b=document.createElement('button');b.type='button';b.className='more';
  const label=()=>b.textContent=j.classList.contains('clamp')?`Show all ${n} points`:'Show less';
  label();b.addEventListener('click',()=>{j.classList.toggle('clamp');label()});
  j.querySelector('ul').after(b);
});

// reveal each section as one group
const rv=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const revIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  rv.forEach(el=>revIO.observe(el));
}else rv.forEach(el=>el.classList.add('in'));
}
