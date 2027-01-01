const menuMotionCss=document.createElement('link');menuMotionCss.rel='stylesheet';menuMotionCss.href='menu-motion.css';document.head.append(menuMotionCss);
document.querySelectorAll('a[href="index.html"],a[href="./index.html"]').forEach(link=>link.setAttribute('href','./'));
document.title=document.title.replace('Siddhivinayak Outdoor','Siddhivinayak');document.querySelectorAll('.copyright').forEach(el=>el.textContent='© 2026 Siddhivinayak Advertising');document.querySelectorAll('.page-hero .lead').forEach(el=>el.textContent=el.textContent.replace('Siddhivinayak Outdoor Advertising','Siddhivinayak Advertising'));
const menuButton=document.querySelector('.menu'),siteNav=document.querySelector('.nav');
if(menuButton&&siteNav){menuButton.innerHTML='<span class="menu-line"></span><span class="menu-line"></span><span class="menu-line"></span>';const closeMenu=()=>{siteNav.classList.remove('open');menuButton.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation')};menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');menuButton.addEventListener('click',e=>{e.stopImmediatePropagation();const open=!siteNav.classList.contains('open');siteNav.classList.toggle('open',open);menuButton.classList.toggle('is-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')},true);siteNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('click',e=>{if(siteNav.classList.contains('open')&&!siteNav.contains(e.target)&&!menuButton.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});window.addEventListener('scroll',()=>{if(siteNav.classList.contains('open'))closeMenu()},{passive:true})}
const homeMain=document.querySelector('main');
const currentPage=location.pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/,'')||'home';
if(currentPage==='about'){
  document.querySelectorAll('.copy .pill').forEach(el=>el.remove());
  const copy=document.querySelector('.copy');
  if(copy){
    const note=[...copy.querySelectorAll('p')].find(p=>p.textContent.includes('Draft copy for discussion'));
    if(note)note.remove();
    const details=document.createElement('div');
    details.className='about-principles';
    details.innerHTML='<div><h3>Our vision</h3><p>Help brands build visible, meaningful connections with people in the places they move through.</p></div><div><h3>Our approach</h3><p>Listen to the brief, plan with care, and stay accountable through execution and client servicing.</p></div>';
    copy.append(details);
  }
}
if(currentPage==='contact'){
  const hero=document.querySelector('.page-hero');
  if(hero){const title=hero.querySelector('h1');if(title)title.innerHTML='Get in touch.';hero.classList.add('compact-contact-hero')}
}
