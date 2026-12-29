document.getElementById('year').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
const nums=document.querySelectorAll('[data-count]');
const ni=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){let el=e.target,n=+el.dataset.count,start=performance.now();function tick(t){let p=Math.min((t-start)/1400,1),v=Math.floor(n*(1-Math.pow(1-p,3)));el.textContent=new Intl.NumberFormat('fa-IR').format(v);if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick);ni.unobserve(el)}}));
nums.forEach(n=>ni.observe(n));
const modal=document.getElementById('modal');
document.querySelectorAll('.cert img').forEach(im=>im.addEventListener('click',()=>{modal.querySelector('img').src=im.src;modal.classList.add('open')}));
modal.addEventListener('click',e=>{if(e.target===modal||e.target.classList.contains('close'))modal.classList.remove('open')});
