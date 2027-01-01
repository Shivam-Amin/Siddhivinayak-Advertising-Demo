const services=[['01','Premium Hoardings','Big-format placements on high-visibility roads.','Billboards'],['02','Digital LED Billboards','Dynamic creative on prominent digital screens.','Digital'],['03','Bus Branding','Take campaign visibility across the city.','Transit'],['04','Gantry Advertising','Large overhead formats built for busy corridors.','Billboards'],['05','Bus Stop Shelters','Street-level presence where people pause.','Transit'],['06','Pole Kiosks','Compact placements across key neighbourhoods.','Street'],['07','Cantilever Branding','High-impact extensions along urban routes.','Billboards'],['08','Mall & Multiplex','Reach shoppers and entertainment audiences.','Indoor'],['09','Train Branding','Bring your message to rail journeys.','Transit'],['10','Railway Platform Boards','Reach commuters at high-footfall stations.','Transit'],['11','Promotion Vans','Mobile activations that bring brands closer.','Mobile'],['12','Tricycle Branding','Local, flexible visibility for neighbourhood campaigns.','Mobile']];
const campaigns=[['City lights, bigger stories','Billboards','Real Estate','https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=85'],['On the move, all day','Transit','Retail','https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85'],['A brighter kind of launch','Digital','Automobile','https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85'],['Made for the main road','Billboards','Education','https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85'],['Meet them on their route','Transit','FMCG','https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85'],['A little more city presence','Street','Jewellery','https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85']];
const photo=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy">`;
function shell(content,current){return `<header class="wrap topbar"><a class="brand" href="index.html"><span class="brand-mark">S</span><span>SIDDHIVINAYAK<small>Advertising</small></span></a><button class="menu" aria-label="Toggle navigation">☰</button><nav class="nav"><a class="${current==='home'?'active':''}" href="index.html">Home</a><a class="${current==='services'?'active':''}" href="services.html">Services</a><a class="${current==='clients'?'active':''}" href="clients.html">Clients</a><a class="${current==='work'?'active':''}" href="work.html">Our Work</a><a class="${current==='contact'?'active':''}" href="contact.html">Contact</a></nav></header>${content}<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-mark">S</span><span>SIDDHIVINAYAK<small>Advertising</small></span></a><p>Helping brands show up in the places people move through every day.</p></div><div><h4>Explore</h4><p><a href="services.html">Services</a><br><a href="clients.html">Clients</a><br><a href="work.html">Our work</a></p></div><div><h4>Contact</h4><a class="text-link" href="contact.html">Contact the team ↗</a></div></div><div class="copyright">© 2026 Siddhivinayak Advertising</div></div></footer>`}
function serviceCards(limit){return (limit?services.slice(0,limit):services).map(s=>`<a class="service-card" href="services.html" data-cat="${s[3]}"><span class="num">${s[0]} / ${s[3]}</span><div><h3>${s[1]}</h3><p>${s[2]}</p></div><span class="arrow">↗</span></a>`).join('')}
function featuredServiceCards(){return services.slice(0,3).map(s=>`<a class="service-card" href="services.html" data-cat="${s[3]}"><span class="num">${s[0]} / ${s[3]}</span><div><h3>${s[1]}</h3><p>${s[2]}</p></div><span class="arrow">↗</span></a>`).join('')}
function workCards(){return campaigns.map(c=>`<article class="work-card" data-type="${c[1]}" data-industry="${c[2]}">${photo(c[3],c[0]+' sample campaign visual')}<div><small>${c[1]} · ${c[2]}</small><h3>${c[0]}</h3><p>Illustrative portfolio entry · replace with approved project details</p></div></article>`).join('')}
function home() {
  return `<main>
    <section class="hero simple-hero">
      <div class="wrap">
        <div class="simple-hero-content">
            <div class="eyebrow">Out of home, into people's minds</div>
            <h1>Your brand.<br>Out there.<br><em>Everywhere.</em></h1>
            <p class="lead">We help brands get seen across the streets, routes and places people move through every day.</p>
            <a class="button" href="contact.html">Plan a campaign</a>
        </div>
        <div class="stats">
          <div class="stat"><b><span class="stat-number">10+</span> years</b><span>Industry experience</span></div>
          <div class="stat"><b><span class="stat-number">100+</span> sites</b><span>Premium locations</span></div>
          <div class="stat"><b><span class="stat-number">360°</span> OOH</b><span>Campaign solutions</span></div>
        </div>
      </div>
    </section>
    <section class="section home-about-section">
      <div class="wrap split home-about">
        <div>
          <div class="eyebrow">A little about us</div>
          <h2>Local understanding.<br>Big visibility.</h2>
          <p class="lead">Siddhivinayak Advertising brings outdoor media knowledge, thoughtful planning and hands-on campaign coordination together to help brands show up in the right places.</p>
        </div>
        ${photo('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1000&q=85', 'City streets and buildings')}
      </div>
    </section>
  </main>`;
}

function campaignProcess(dark = false) {
  const steps = [
    ['01', 'Audience analysis', 'Understand the target audience, campaign objective and market.'],
    ['02', 'Strategic site selection', 'Shortlist locations that fit the audience, routes and campaign goals.'],
    ['03', 'Media planning', 'Build a recommended mix of formats, locations and timings.'],
    ['04', 'Media buying', 'Coordinate availability, rates and bookings with media owners.'],
    ['05', 'Creative campaign planning', 'Plan creative requirements and adapt concepts for each OOH format.'],
    ['06', 'Printing & mounting', 'Coordinate print production, finishing and installation.'],
    ['07', 'Campaign execution', 'Deliver the rollout across selected sites and formats.'],
    ['08', 'Post-execution monitoring', 'Check live placements and share execution updates or proof photos.'],
  ];

  return `<section class="section${dark ? ' dark' : ''}">
    <div class="wrap">
      <div class="section-head">
        <div>
          <div class="eyebrow">360° OOH campaign solutions</div>
          <h2>From audience insight<br>to campaign proof.</h2>
        </div>
        <p>One coordinated process, from the first brief through live campaign checks.</p>
      </div>
      <div class="process">${steps.map(([number, title, description]) => `
        <div class="step">
          <b>${number}</b>
          <h3>${title}</h3>
          <p>${description}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>`;
}
function about(){return `<main><section class="wrap page-hero"><div class="eyebrow">About us</div><h1>Local understanding.<br><em>Big visibility.</em></h1><p class="lead">Siddhivinayak Advertising helps brands connect with people through outdoor media. We bring local knowledge, thoughtful planning and hands-on campaign coordination to every brief.</p></section><section class="section"><div class="wrap split about-brief"><div><div class="eyebrow">A little about us</div><h2>Built around the places people move through.</h2><p class="lead">From choosing the right formats and locations to coordinating campaign execution, our team helps make outdoor advertising clear and manageable.</p><a class="text-link" href="contact.html">Talk with our team ↗</a></div>${photo('https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1100&q=85','City street with outdoor advertising')}</div></section>${campaignProcess()}</main>`}
function servicesPage(){return `<main><section class="wrap page-hero"><div class="eyebrow">Our services</div><h1>Outdoor formats<br>for <em>every route.</em></h1><p class="lead">Explore the formats we offer. Filter by type to find options that fit your audience, locations and campaign.</p></section><section class="section services-content" style="padding-top:10px"><div class="wrap"><div class="switch-row"><div class="tabs service-tabs"><button class="tab active" data-filter="All">All formats</button>${['Billboards','Transit','Digital','Street','Indoor','Mobile'].map(c=>`<button class="tab" data-filter="${c}">${c}</button>`).join('')}</div></div><div id="service-list" class="service-list">${serviceCards()}</div></div></section></main>`}
function clientsPage(){
  const clients = [
    ['Malabar Jewellery', 'malabar-jewellery-logo.png'], ['TBZ Jewellers', 'TBZ-jewellers-logo.png'],
    ['Kalyan Jewellers', 'kalyan-jewellers-logo.svg'], ['Lagu Bandhu Jewellers', 'lagu-bandhu-jewellers-logo.png'],
    ['Manubhai Jewellers', 'manubhai-jewellers-logo.png'], ['Tanishq Jewellers', 'tanishq-jewellers-logo.png'],
    ['Honda', 'honda-logo.png'], ['Suzuki', 'suzuki-logo.jpg'], ['TVS', 'tvs-logo.svg'],
    ['Royal Enfield', 'royal-enfield-logo.svg'], ['Kia', 'kia-logo.png'], ['Hero', 'hero-logo.svg'],
    ['Skoda', 'skoda-logo.png'], ['D-Mart', 'dmart-logo.png'], ['Sonata', 'sonata-logo.svg'],
    ['Tira', 'tira-logo.png'], ['Myntra', 'myntra-logo.png'], ['Union Bank', 'union-bank-logo.png'],
    ['SBI', 'sbi-logo.png'], ['Kotak', 'kotak-logo.svg'], ['UTI Small Finance', 'uti-small-finance-logo.jpg'],
    ['Dosti', 'dosti-logo.png'], ['Ashar', 'ashar-logo.png'], ['Rustomjee', 'rustomjee-logo.svg'],
    ['Jaydeep', 'jaydeep-logo.png'], ['Tharwani', 'tharwani-logo.png'], ['Mayfair', 'mayfair-logo.png'],
    ['PW Academy', 'PW-academy-logo.png'], ['Euro School', 'euro-school-logo.png'], ['Aakash Institute', 'aakash-inst-logo.png'],
    ['ALDO', 'aldo-logo.png'], ['JOCKEY', 'jockey-logo.png']
  ];
  return `<main><section class="wrap page-hero"><div class="eyebrow">Our clients</div><h1>Good work starts<br>with <em>good company.</em></h1><p class="lead">A selection of brands we’ve had the opportunity to work with.</p></section><section class="section clients-content"><div class="wrap"><div class="client-logo-grid">${clients.map(([name,file])=>`<div class="client-logo"><img src="client-logos/${file}" alt="${name} logo" loading="lazy"></div>`).join('')}</div></div></section></main>`;
}
function workPage(){return `<main><section class="wrap page-hero work-page-hero"><div class="eyebrow">Our work</div><h1>Good campaigns<br>belong <em>out in the world.</em></h1><p class="lead">A visual-first showcase of campaign formats, locations and industries. All images and project labels below are illustrative placeholders.</p></section><section class="section work-page-content"><div class="wrap"><div class="switch-row"><div class="tabs work-tabs"><button class="tab active" data-filter="All">All work</button>${['Billboards','Transit','Digital','Street'].map(c=>`<button class="tab" data-filter="${c}">${c}</button>`).join('')}</div><div class="layout-switch">View <button data-layout="grid">Gallery</button><button data-layout="list">Details</button></div></div><p class="gallery-hint">Select a campaign to view its details.</p><div id="work-grid" class="work-grid">${workCards()}</div></div></section></main>`}
function contact(){return `<main><section class="wrap page-hero"><div class="eyebrow">Contact</div><h1>Let’s plan your<br><em>next campaign.</em></h1><p class="lead">Tell us what you’re planning. We’ll help you explore formats, locations and next steps.</p></section><section class="section contact-content" style="padding-top:10px"><div class="wrap contact-grid"><div><div class="eyebrow">Reach the team</div><h2>We’re ready<br>when you are.</h2>${[['Phone','[Company phone to be added]'],['WhatsApp','[WhatsApp number to be added]'],['Email','[Official email to be added]'],['Office','[Full address and city to be added]']].map(x=>`<div class="contact-item"><small>${x[0]}</small><strong>${x[1]}</strong></div>`).join('')}</div><form class="form" id="enquiry"><div class="eyebrow">Campaign enquiry</div><h2 style="font-size:28px">What are you looking to do?</h2><label>Your name</label><input required placeholder="Name"><label>Work email or phone</label><input required placeholder="How can we reach you?"><label>Interested in</label><select><option>Choose a format</option>${services.map(s=>`<option>${s[1]}</option>`).join('')}<option>Not sure yet</option></select><label>Tell us a little about the campaign</label><textarea placeholder="Locations, timing, audience or anything else..."></textarea><button class="button" type="submit" style="margin-top:18px">Send enquiry ↗</button><p class="notice">Demo form only. Connect to the company’s email or CRM before launch.</p></form></div></section></main>`}
const path=location.pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/,'')||'home';const key=['about','services','clients','work','contact'].includes(path)?path:'home';document.title=`${key==='home'?'Make your brand impossible to miss':key[0].toUpperCase()+key.slice(1)} | Siddhivinayak Advertising`;document.querySelector('#app').innerHTML=shell(key==='about'?about():key==='services'?servicesPage():key==='clients'?clientsPage():key==='work'?workPage():key==='contact'?contact():home(),key);
document.querySelector('.menu').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));
document.querySelectorAll('.service-tabs .tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.service-tabs .tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('#service-list .service-card').forEach(c=>c.classList.toggle('hidden',b.dataset.filter!=='All'&&c.dataset.cat!==b.dataset.filter))}));
document.querySelectorAll('.work-tabs .tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.work-tabs .tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('#work-grid .work-card').forEach(c=>c.classList.toggle('hidden',b.dataset.filter!=='All'&&c.dataset.type!==b.dataset.filter))}));
document.querySelectorAll('[data-layout]').forEach(b=>b.addEventListener('click',()=>{const target=document.querySelector('#service-list')||document.querySelector('#work-grid');target.classList.toggle('list-view',b.dataset.layout==='list')}));
document.querySelector('#enquiry')?.addEventListener('submit',e=>{e.preventDefault();alert('Demo only: connect this form to the company inbox before launch.')});
