// Shared by the keyword browser and the standalone video index.
const MemeVideos = (() => {
  const rows = VIDEO_PICKS;
  const byRank = new Map(rows.map(r => [r.rank, r]));
  const encode = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const external = 'target="_blank" rel="noopener noreferrer"';
  const count = n => n.toLocaleString('ko-KR');
  const platform = {YouTube:'유튜브', Instagram:'인스타', TikTok:'틱톡'};
  const arrow = '<span aria-hidden="true" class="mv-arrow">↗</span>';
  function origin(link) {
    const hint = [link.title, link.note].filter(Boolean).join(' · ');
    return `<a class="mv-source" href="${encode(link.url)}" ${external} title="${encode(hint)}"><span>${encode(link.label)}</span><b>${encode(link.title)}</b>${arrow}</a>`;
  }
  function clip(p, i, fmt=count, topic='') {
    const prefix = p.approx ? '약 ' : '';
    const exact = prefix + count(p.views) + '회';
    const hint = [p.title, p.author, p.date, '조회수 '+exact, p.checked && p.checked+' 확인'].filter(Boolean).join(' · ');
    return `<a href="${encode(p.url)}" ${external} class="mv-clip" title="${encode(hint)}">
      <b class="mv-pos">${i+1}<span>위</span></b>
      <span class="mv-body"><b>${encode(p.title)}</b><small>${topic ? '<strong>'+encode(topic)+'</strong> · ' : ''}<span class="mv-${p.platform}">${platform[p.platform]}</span> · ${encode(p.author)}${p.date ? ' · <time>'+encode(p.date)+'</time>' : ''}</small></span>
      <span class="mv-views" aria-label="조회수 ${exact}">${prefix}${fmt(p.views)}회</span>${arrow}</a>`;
  }
  function panel(r, fmt, index=false) {
    const heading = r.links.some(l=>/^원곡|^원본/.test(l.label)) ? '원곡·원본' : '출처·참고 자료';
    const more = index ? '' : `<a class="mv-more" href="videos.html" ${external}>66개 밈 모아보기 ${arrow}</a>`;
    return `<div class="mv-columns">
      <div class="mv-origins"><div class="mv-head"><h3>${heading}</h3>${more}</div>
        <div class="mv-links">${r.links.map(origin).join('')}</div>
        <p>${encode(r.note)}</p></div>
      <div class="mv-pop"><div class="mv-head"><h3>인기 관련 영상 <span>TOP 3</span></h3>
        <small>${r.rank===69?'2026년 패러디':'선별한 영상'} · 조회수순</small></div>
        ${r.top.map((p,i)=>clip(p,i,fmt)).join('')}</div>
      </div>`;
  }
  function show(rank, fmt) {
    const dst=document.getElementById('mv-picks'), r=byRank.get(rank);
    if (!dst || dst.dataset.current===rank+'|'+fmt(100000)) return;
    dst.dataset.current=rank+'|'+fmt(100000);
    dst.hidden=!r;
    dst.innerHTML=r ? panel(r, fmt) : '';
  }
  function index() {
    const view=document.getElementById('mv-index'), q=document.getElementById('mv-search'),
      summary=document.getElementById('mv-count'), tabs=[...document.querySelectorAll('[data-view]')];
    const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
    const searchRows = new Map(rows.map(r=>[r.rank,norm([r.rank,r.name,...r.terms,...r.links.map(l=>l.title),...r.top.map(p=>p.title+' '+p.author)].join(' '))]));
    const root='https://ppadaovo.github.io/meme-research-2026/';
    const mode=()=>document.querySelector('[data-view][aria-pressed="true"]').dataset.view;
    function draw() {
      const words=q.value.trim().split(/\s+/).map(norm).filter(Boolean);
      const shown=rows.filter(r=>words.every(w=>searchRows.get(r.rank).includes(w)));
      const current=mode(), flat=current==='all';
      const cards=shown.sort((a,b)=>current==='number' ? a.rank-b.rank : b.top[0].views-a.top[0].views || a.rank-b.rank);
      const list=flat ? cards.flatMap(r=>r.top.map(p=>({r,p}))).sort((a,b)=>b.p.views-a.p.views || a.r.rank-b.r.rank) : cards;
      summary.textContent=flat?'관련 영상 '+list.length+'개':'키워드 '+list.length+'개';
      view.classList.toggle('mv-flat',flat);
      view.innerHTML=!list.length ? '<p class="mv-nothing">일치하는 키워드가 없습니다. 검색어를 줄여 보세요.</p>' :
        list.map((item,i)=>{
          if(flat) return clip(item.p,i,count,item.r.name);
          return `<article id="m${item.rank}" class="mv-tile">
            <header><h2><span>번호 ${item.rank}</span>${encode(item.name)}</h2>
            <a href="${root}#${item.rank}" ${external}>전체 게시물 ${arrow}</a></header>
            ${panel(item,count,true)}</article>`;
        }).join('');
    }
    const resetPosition=()=>{if(window.scrollY>view.offsetTop)window.scrollTo(0,view.offsetTop-document.querySelector('.mv-toolbar').offsetHeight-12)};
    function fromHash() {
      const initial=tabs.find(t=>'#'+t.dataset.view===location.hash) || tabs[0];
      for (const t of tabs) t.setAttribute('aria-pressed',String(t===initial));
      q.value='';
      draw();
      if (/^#m[0-9]+$/.test(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      else window.scrollTo(0,0);
    }
    for(const btn of tabs) btn.addEventListener('click',()=>{
      for(const t of tabs)t.setAttribute('aria-pressed',String(t===btn));
      history.replaceState(null,'','#'+btn.dataset.view);
      draw();resetPosition();
    });
    q.addEventListener('input',()=>{draw();resetPosition()});
    window.addEventListener('hashchange',fromHash);
    fromHash();
  }
  return {show,index};
})();
