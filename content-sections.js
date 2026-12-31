document.querySelectorAll('a[href="index.html"],a[href="./index.html"]').forEach(link=>link.setAttribute('href','./'));
const homeMain=document.querySelector('main');
if(homeMain&&(location.pathname.endsWith('/')||location.pathname.endsWith('/index.html'))){
  const portfolio=homeMain.querySelector('.section.dark');
  const industries=document.createElement('section');
  industries.className='section industries-section';
  industries.innerHTML=`<div class="wrap"><div class="section-head"><div><div class="eyebrow">Who we work with</div><h2>Outdoor can meet<br>every kind of ambition.</h2></div><p>Campaigns can be planned for brands across these industries. The list reflects the company brief.</p></div><div class="industry-grid">${['Real Estate','Education','Banking & Finance','Automobile','Jewellery','Retail','Entertainment','Lifestyle & FMCG'].map((x,i)=>`<div class="industry-item"><span>0${i+1}</span><strong>${x}</strong><b>↗</b></div>`).join('')}</div></div>`;
  const choose=document.createElement('section');
  choose.className='section choose-section';
  choose.innerHTML=`<div class="wrap"><div class="section-head"><div><div class="eyebrow">Why choose us</div><h2>Thoughtful planning.<br>Reliable execution.</h2></div><p>A good outdoor campaign takes the right media, considered planning and people who follow through.</p></div><div class="choose-grid">${[['01','Media-owner network','Access to a strong network of outdoor media owners.'],['02','Strategic planning','Site and format recommendations shaped around campaign goals.'],['03','Professional execution','Coordination from print and mounting through campaign rollout.'],['04','Dedicated client support','A responsive point of contact through the campaign journey.']].map(x=>`<article class="choose-card"><span>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div></div>`;
  if(portfolio){portfolio.before(industries,choose)}
}
if(location.pathname.endsWith('about.html')){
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
if(location.pathname.endsWith('contact.html')){
  const hero=document.querySelector('.page-hero');
  if(hero){const title=hero.querySelector('h1');if(title)title.innerHTML='Get in touch.';hero.classList.add('compact-contact-hero')}
}
