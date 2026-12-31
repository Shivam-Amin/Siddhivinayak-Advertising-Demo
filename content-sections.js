const menuMotionCss=document.createElement('link');menuMotionCss.rel='stylesheet';menuMotionCss.href='menu-motion.css';document.head.append(menuMotionCss);
document.querySelectorAll('a[href="index.html"],a[href="./index.html"]').forEach(link=>link.setAttribute('href','./'));
document.title=document.title.replace('Siddhivinayak Outdoor','Siddhivinayak');document.querySelectorAll('.copyright').forEach(el=>el.textContent='© 2026 Siddhivinayak Advertising');document.querySelectorAll('.page-hero .lead').forEach(el=>el.textContent=el.textContent.replace('Siddhivinayak Outdoor Advertising','Siddhivinayak Advertising'));
const menuButton=document.querySelector('.menu'),siteNav=document.querySelector('.nav');
if(menuButton&&siteNav){menuButton.innerHTML='<span class="menu-line"></span><span class="menu-line"></span><span class="menu-line"></span>';const closeMenu=()=>{siteNav.classList.remove('open');menuButton.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation')};menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');menuButton.addEventListener('click',e=>{e.stopImmediatePropagation();const open=!siteNav.classList.contains('open');siteNav.classList.toggle('open',open);menuButton.classList.toggle('is-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')},true);siteNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('click',e=>{if(siteNav.classList.contains('open')&&!siteNav.contains(e.target)&&!menuButton.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});window.addEventListener('scroll',()=>{if(siteNav.classList.contains('open'))closeMenu()},{passive:true})}
const homeMain=document.querySelector('main');
const currentPage=location.pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/,'')||'home';
if(homeMain&&currentPage==='home'){
  const portfolio=homeMain.querySelector('.section.dark');
  const industries=document.createElement('section');
  industries.className='section industries-section';
  industries.innerHTML=`<div class="wrap"><div class="section-head"><div><div class="eyebrow">Who we work with</div><h2>Outdoor can meet<br>every kind of ambition.</h2></div><p>Campaigns can be planned for brands across these industries. The list reflects the company brief.</p></div><div class="industry-grid">${['Real Estate','Education','Banking & Finance','Automobile','Jewellery','Retail','Entertainment','Lifestyle & FMCG'].map((x,i)=>`<div class="industry-item"><span>0${i+1}</span><strong>${x}</strong><b>↗</b></div>`).join('')}</div></div>`;
  const choose=document.createElement('section');
  choose.className='section choose-section';
  choose.innerHTML=`<div class="wrap"><div class="section-head"><div><div class="eyebrow">Why choose us</div><h2>Thoughtful planning.<br>Reliable execution.</h2></div><p>A good outdoor campaign takes the right media, considered planning and people who follow through.</p></div><div class="choose-grid">${[['01','Media-owner network','Access to a strong network of outdoor media owners.'],['02','Strategic planning','Site and format recommendations shaped around campaign goals.'],['03','Professional execution','Coordination from print and mounting through campaign rollout.'],['04','Dedicated client support','A responsive point of contact through the campaign journey.']].map(x=>`<article class="choose-card"><span>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div></div>`;
  if(portfolio){portfolio.before(industries,choose)}
}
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
  const leadership=document.querySelector('.section.dark .split');
  if(leadership&&leadership.children.length>1)leadership.insertBefore(leadership.lastElementChild,leadership.firstElementChild);
}
if(currentPage==='contact'){
  const hero=document.querySelector('.page-hero');
  if(hero){const title=hero.querySelector('h1');if(title)title.innerHTML='Get in touch.';hero.classList.add('compact-contact-hero')}
}
