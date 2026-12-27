import './style.css';

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const shortMonths = months.map(month => month.slice(0, 3));
const year = 2026;
let selectedMonth = 11;
let goals = JSON.parse(localStorage.getItem('year-planner-goals') || 'null') || [
  { text: 'Plan 2027 goals', done: true },
  { text: 'Finish website refresh', done: false },
  { text: 'Book a weekend away', done: false },
];

const app = document.querySelector('#app');
const daysInMonth = month => new Date(year, month + 1, 0).getDate();
const startDay = month => new Date(year, month, 1).getDay();

function renderCalendar() {
  let html = '';
  for (let i = 0; i < startDay(selectedMonth); i++) html += '<span class="day blank"></span>';
  for (let day = 1; day <= daysInMonth(selectedMonth); day++) {
    html += `<button class="day ${selectedMonth === 11 && day === 27 ? 'today' : ''}" aria-label="${months[selectedMonth]} ${day}">${day}</button>`;
  }
  return html;
}

function render() {
  app.innerHTML = `
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark"><span>Y</span></div><span>Yearly</span></div>
      <nav>
        <button class="nav-item active"><span class="nav-icon">▦</span> Year overview</button>
        <button class="nav-item"><span class="nav-icon">◎</span> Goals</button>
        <button class="nav-item"><span class="nav-icon">≡</span> Notes</button>
      </nav>
      <div class="sidebar-footer">
        <button class="year-chip"><span>▣</span> ${year} <span class="chevron">⌄</span></button>
        <div class="profile"><div class="avatar">AM</div><div><strong>Alex Morgan</strong><small>Personal</small></div><button class="more">•••</button></div>
      </div>
    </aside>
    <main>
      <header>
        <div><p class="eyebrow">MY YEAR</p><h1>${year} at a glance</h1></div>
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
          <div class="panel-header"><h2>${months[selectedMonth]} ${year}</h2><div class="month-controls"><button id="prevMonth">‹</button><button id="todayButton">Today</button><button id="nextMonth">›</button></div></div>
          <div class="calendar"><div class="weekday">Sun</div><div class="weekday">Mon</div><div class="weekday">Tue</div><div class="weekday">Wed</div><div class="weekday">Thu</div><div class="weekday">Fri</div><div class="weekday">Sat</div>${renderCalendar()}</div>
          <div class="month-tabs">${shortMonths.map((month, i) => `<button class="${i === selectedMonth ? 'active' : ''}" data-month="${i}">${month}</button>`).join('')}</div>
        </article>
        <aside class="right-column">
          <article class="panel goals-panel">
            <div class="panel-header"><h2>Upcoming goals</h2><button class="text-button">View all</button></div>
            <div class="goal-list">${goals.map((goal, i) => `<label class="goal-item"><input type="checkbox" data-goal="${i}" ${goal.done ? 'checked' : ''}><span class="custom-check"></span><span class="${goal.done ? 'done' : ''}">${goal.text}</span><button class="goal-more">•••</button></label>`).join('')}</div>
          </article>
          <article class="panel focus-panel"><div class="panel-header"><h2>Monthly focus</h2><span class="month-badge">${shortMonths[selectedMonth]}</span></div><p>Make space for what matters. Protect two hours this week for deep work.</p><button class="focus-link">Edit focus <span>→</span></button></article>
        </aside>
      </section>
    </main>
  `;
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll('[data-month]').forEach(button => button.onclick = () => { selectedMonth = Number(button.dataset.month); render(); });
  document.querySelector('#prevMonth').onclick = () => { selectedMonth = (selectedMonth + 11) % 12; render(); };
  document.querySelector('#nextMonth').onclick = () => { selectedMonth = (selectedMonth + 1) % 12; render(); };
  document.querySelector('#todayButton').onclick = () => { selectedMonth = 11; render(); };
  document.querySelector('#themeButton').onclick = () => document.body.classList.toggle('dark');
  document.querySelector('#addButton').onclick = () => {
    const text = prompt('Add a goal');
    if (text?.trim()) { goals.push({ text: text.trim(), done: false }); localStorage.setItem('year-planner-goals', JSON.stringify(goals)); render(); }
  };
  document.querySelectorAll('[data-goal]').forEach(input => input.onchange = () => {
    goals[Number(input.dataset.goal)].done = input.checked;
    localStorage.setItem('year-planner-goals', JSON.stringify(goals)); render();
  });
  document.querySelectorAll('.nav-item').forEach(button => button.onclick = () => {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
  });
}

render();
