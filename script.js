const bar=document.querySelector('.reading-progress');
const updateProgress=()=>{const h=document.documentElement;bar.style.width=(h.scrollHeight>innerHeight?100*scrollY/(h.scrollHeight-innerHeight):0)+'%'};
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const links=[...document.querySelectorAll('.contents a')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){for(const l of links)l.classList.toggle('active',l.hash==='#'+e.target.id)}},{rootMargin:'-5% 0px -65% 0px',threshold:0});document.querySelectorAll('article>section').forEach(s=>observer.observe(s));}
