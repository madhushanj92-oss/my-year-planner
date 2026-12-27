(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],t=e.map(e=>e.slice(0,3)),n=2026,r=11,i=JSON.parse(localStorage.getItem(`year-planner-goals`)||`null`)||[{text:`Plan 2027 goals`,done:!0},{text:`Finish website refresh`,done:!1},{text:`Book a weekend away`,done:!1}],a=document.querySelector(`#app`),o=e=>new Date(n,e+1,0).getDate(),s=e=>new Date(n,e,1).getDay();function c(){a.innerHTML=`
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark"><span>Y</span></div><span>Yearly</span></div>
      <nav>
        <button class="nav-item active"><span class="nav-icon">▦</span> Year overview</button>
        <button class="nav-item"><span class="nav-icon">◎</span> Goals</button>
        <button class="nav-item"><span class="nav-icon">≡</span> Notes</button>
      </nav>
      <div class="sidebar-footer">
        <button class="year-chip"><span>▣</span> ${n} <span class="chevron">⌄</span></button>
        <div class="profile"><div class="avatar">AM</div><div><strong>Alex Morgan</strong><small>Personal</small></div><button class="more">•••</button></div>
      </div>
    </aside>
    <main>
      <header>
        <div><p class="eyebrow">MY YEAR</p><h1>${n} at a glance</h1></div>
        <div class="header-actions">
          <button class="icon-button" aria-label="Search">⌕</button>
          <button class="icon-button" id="themeButton" aria-label="Toggle theme">◐</button>
          <button class="primary-button" id="addButton"><span>＋</span> Add goal</button>
        </div>
      </header>
      <section class="summary-grid">
        <article class="summary-card"><div class="summary-heading"><span class="summary-icon lavender">◎</span><span>Progress</span></div><div class="progress-row"><strong>68%</strong><span>of annual goals</span></div><div class="progress-track"><span style="width:68%"></span></div></article>
        <article class="summary-card"><div class="summary-heading"><span class="summary-icon peach">✓</span><span>Tasks</span></div><div class="metric-row"><strong>24</strong><span class="delta">↗ 12%</span></div><small>completed this month</small></article>
        <article class="summary-card"><div class="summary-heading"><span class="summary-icon mint">◇</span><span>Focus</span></div><div class="progress-row"><strong>12h</strong><span>this week</span></div><div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
      </section>
      <section class="content-grid">
        <article class="panel calendar-panel">
          <div class="panel-header"><h2>${e[r]} ${n}</h2><div class="month-controls"><button id="prevMonth">‹</button><button id="todayButton">Today</button><button id="nextMonth">›</button></div></div>
          <div class="calendar"><div class="weekday">Sun</div><div class="weekday">Mon</div><div class="weekday">Tue</div><div class="weekday">Wed</div><div class="weekday">Thu</div><div class="weekday">Fri</div><div class="weekday">Sat</div>${function(){let t=``;for(let e=0;e<s(r);e++)t+=`<span class="day blank"></span>`;for(let n=1;n<=o(r);n++)t+=`<button class="day ${r===11&&n===27?`today`:``}" aria-label="${e[r]} ${n}">${n}</button>`;return t}()}</div>
          <div class="month-tabs">${t.map((e,t)=>`<button class="${t===r?`active`:``}" data-month="${t}">${e}</button>`).join(``)}</div>
        </article>
        <aside class="right-column">
          <article class="panel goals-panel">
            <div class="panel-header"><h2>Upcoming goals</h2><button class="text-button">View all</button></div>
            <div class="goal-list">${i.map((e,t)=>`<label class="goal-item"><input type="checkbox" data-goal="${t}" ${e.done?`checked`:``}><span class="custom-check"></span><span class="${e.done?`done`:``}">${e.text}</span><button class="goal-more">•••</button></label>`).join(``)}</div>
          </article>
          <article class="panel focus-panel"><div class="panel-header"><h2>Monthly focus</h2><span class="month-badge">${t[r]}</span></div><p>Make space for what matters. Protect two hours this week for deep work.</p><button class="focus-link">Edit focus <span>→</span></button></article>
        </aside>
      </section>
    </main>
  `,document.querySelectorAll(`[data-month]`).forEach(e=>e.onclick=()=>{r=Number(e.dataset.month),c()}),document.querySelector(`#prevMonth`).onclick=()=>{r=(r+11)%12,c()},document.querySelector(`#nextMonth`).onclick=()=>{r=(r+1)%12,c()},document.querySelector(`#todayButton`).onclick=()=>{r=11,c()},document.querySelector(`#themeButton`).onclick=()=>document.body.classList.toggle(`dark`),document.querySelector(`#addButton`).onclick=()=>{let e=prompt(`Add a goal`);e?.trim()&&(i.push({text:e.trim(),done:!1}),localStorage.setItem(`year-planner-goals`,JSON.stringify(i)),c())},document.querySelectorAll(`[data-goal]`).forEach(e=>e.onchange=()=>{i[Number(e.dataset.goal)].done=e.checked,localStorage.setItem(`year-planner-goals`,JSON.stringify(i)),c()}),document.querySelectorAll(`.nav-item`).forEach(e=>e.onclick=()=>{document.querySelectorAll(`.nav-item`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`)})}c();