/* GameZone site-wide enhancements: accessible navigation, theme, local demo profiles and filters. */
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-current-year]'); if (year) year.textContent = new Date().getFullYear();
  const header = document.querySelector('.site-header');
  if (header) {
    const themeBtn = document.createElement('button'); themeBtn.type='button'; themeBtn.className='theme-toggle'; themeBtn.setAttribute('aria-label','Toggle light and dark theme'); themeBtn.textContent='☼ Theme'; header.append(themeBtn);
    const savedTheme = localStorage.getItem('gamezone-theme'); if(savedTheme==='light') document.body.classList.add('light-theme');
    themeBtn.addEventListener('click',()=>{document.body.classList.toggle('light-theme');localStorage.setItem('gamezone-theme',document.body.classList.contains('light-theme')?'light':'dark');});
    const current = location.pathname.split('/').pop() || 'index.html';
    header.querySelectorAll('.nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
  }
  const topBtn=document.createElement('button');topBtn.className='back-to-top';topBtn.type='button';topBtn.textContent='↑';topBtn.setAttribute('aria-label','Back to top');document.body.append(topBtn);
  const updateTop=()=>topBtn.classList.toggle('visible',window.scrollY>450);window.addEventListener('scroll',updateTop,{passive:true});updateTop();topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  // Search/filter the game library.
  const gameSearch=document.getElementById('game-search'), gameFilter=document.getElementById('game-filter');
  if(gameSearch&&gameFilter){const cards=[...document.querySelectorAll('[data-game-card]')],status=document.getElementById('game-search-status');const filter=()=>{let shown=0;cards.forEach(card=>{const matchText=(card.dataset.title+' '+card.innerText).toLowerCase().includes(gameSearch.value.toLowerCase());const matchCat=gameFilter.value==='all'||card.dataset.category===gameFilter.value;card.hidden=!(matchText&&matchCat);if(!card.hidden)shown++;});status.textContent=`Showing ${shown} of ${cards.length} games.`;};gameSearch.addEventListener('input',filter);gameFilter.addEventListener('change',filter);}
  // News article search.
  const newsSearch=document.getElementById('news-search');if(newsSearch){const list=document.getElementById('news-list'),items=[...list.querySelectorAll('article')],status=document.getElementById('news-search-status');newsSearch.addEventListener('input',()=>{let count=0;items.forEach(item=>{item.hidden=!item.innerText.toLowerCase().includes(newsSearch.value.toLowerCase());if(!item.hidden)count++;});status.textContent=`Showing ${count} of ${items.length} stories.`;});}
  // Local-only community profile demo. No server or personal data transmission.
  const form=document.getElementById('community-form');if(form){const status=document.getElementById('community-form-status'),saved=document.getElementById('saved-player');const render=()=>{try{const profile=JSON.parse(localStorage.getItem('gamezone-player')||'null');if(profile){saved.hidden=false;saved.textContent=`Saved player: ${profile.name} · Favourite game: ${profile.game}`;}}catch(e){localStorage.removeItem('gamezone-player');}};render();form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const profile={name:form.playerName.value.trim(),game:form.favoriteGame.value};localStorage.setItem('gamezone-player',JSON.stringify(profile));status.textContent='Player profile saved on this device!';render();});}
});
