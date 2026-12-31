document.querySelectorAll('.stat b').forEach(el=>{const match=el.textContent.match(/^(\d+(?:°)?\+?)(\s+.*)$/);if(match)el.innerHTML=`<span class="stat-number">${match[1]}</span>${match[2]}`});
