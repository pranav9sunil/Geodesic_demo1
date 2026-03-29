/* ================================================================
   GeoDesic Structural IoT — Dashboard v5
   Per-run proportional timing + Attack type distribution
   ================================================================ */

// ── DATA: 20 validation runs ─────────────────────────────────
// attack: primary attack type simulated in this run
// attacks: distribution of attack samples in the test set
const ATTACK_TYPES = ['Backdoor','DDoS','DoS','Injection','MITM','Password','Ransomware','Scanning','XSS'];
const ATTACK_COLORS = {
  'Backdoor':'#ef4444','DDoS':'#f97316','DoS':'#f59e0b','Injection':'#84cc16',
  'MITM':'#06b6d4','Password':'#3b82f6','Ransomware':'#8b5cf6','Scanning':'#ec4899','XSS':'#a855f7'
};

const RUNS = [
  {r:1, t_lam:60,  t_div:60,  t_alarm:330, lead:330, acc:0.998420, fpr:0.006667, fnr:0.000000, f1:0.998966, attack:'Ransomware', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:2, t_lam:30,  t_div:60,  t_alarm:240, lead:240, acc:0.997156, fpr:0.012000, fnr:0.000000, f1:0.998140, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:3, t_lam:60,  t_div:60,  t_alarm:420, lead:420, acc:0.999052, fpr:0.004000, fnr:0.000000, f1:0.999379, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:4, t_lam:60,  t_div:60,  t_alarm:270, lead:270, acc:0.993997, fpr:0.025333, fnr:0.000000, f1:0.996082, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:5, t_lam:60,  t_div:60,  t_alarm:180, lead:120, acc:0.999684, fpr:0.001333, fnr:0.000000, f1:0.999793, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:6, t_lam:30,  t_div:90,  t_alarm:210, lead:180, acc:0.999368, fpr:0.002667, fnr:0.000000, f1:0.999586, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:7, t_lam:90,  t_div:90,  t_alarm:360, lead:360, acc:0.995893, fpr:0.017333, fnr:0.000000, f1:0.997316, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:8, t_lam:60,  t_div:60,  t_alarm:300, lead:240, acc:0.996524, fpr:0.014667, fnr:0.000000, f1:0.997728, attack:'Injection', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:9, t_lam:90,  t_div:90,  t_alarm:390, lead:360, acc:0.998420, fpr:0.006667, fnr:0.000000, f1:0.998966, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:10,t_lam:30,  t_div:60,  t_alarm:420, lead:390, acc:0.999368, fpr:0.000000, fnr:0.000828, f1:0.999586, attack:'MITM', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:11,t_lam:300, t_div:270, t_alarm:5970,lead:5670,acc:1.000000, fpr:0.000000, fnr:0.000000, f1:1.000000, attack:'DoS', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:12,t_lam:420, t_div:1740,t_alarm:7770,lead:7350,acc:1.000000, fpr:0.000000, fnr:0.000000, f1:1.000000, attack:'DDoS', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:13,t_lam:360, t_div:270, t_alarm:3390,lead:3030,acc:1.000000, fpr:0.000000, fnr:0.000000, f1:1.000000, attack:'Scanning', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:14,t_lam:90,  t_div:240, t_alarm:1740,lead:1650,acc:0.999684, fpr:0.001333, fnr:0.000000, f1:0.999793, attack:'Password', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:15,t_lam:330, t_div:5760,t_alarm:3270,lead:2940,acc:1.000000, fpr:0.000000, fnr:0.000000, f1:1.000000, attack:'XSS', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:16,t_lam:330, t_div:210, t_alarm:4530,lead:4320,acc:0.999368, fpr:0.002667, fnr:0.000000, f1:0.999586, attack:'Password', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:17,t_lam:90,  t_div:270, t_alarm:1470,lead:1380,acc:1.000000, fpr:0.000000, fnr:0.000000, f1:1.000000, attack:'Backdoor', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:18,t_lam:180, t_div:690, t_alarm:5460,lead:5280,acc:0.999684, fpr:0.001333, fnr:0.000000, f1:0.999793, attack:'Ransomware', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:19,t_lam:390, t_div:2730,t_alarm:2250,lead:1860,acc:0.999684, fpr:0.001333, fnr:0.000000, f1:0.999793, attack:'Injection', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
  {r:20,t_lam:270, t_div:1980,t_alarm:2580,lead:2310,acc:1.000000, fpr:0.000000, fnr:0.000000, f1:1.000000, attack:'DoS', attacks:{Backdoor:143,DDoS:580,DoS:431,Injection:122,MITM:15,Password:688,Ransomware:286,Scanning:96,XSS:54}},
];

const NUM_RUNS = RUNS.length;

// ── TIMING MODEL ─────────────────────────────────────────────
// TOTAL_SIM = longest trial time. Clock 0 → TOTAL_SIM.
// Each run completes at its own proportional time.
// Speed multiplier divides wall-clock time.
const TOTAL_SIM = Math.max(...RUNS.map(r => Math.max(r.t_lam, r.t_div, r.t_alarm))) + 30;
const TICK_MS = 100;
const PTS_PER_RUN = 60;

// ── NAV ──────────────────────────────────────────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(btn.dataset.screen).classList.add('active');
  });
});

// ── HELPERS ──────────────────────────────────────────────────
function fmtPct(n) { return (n * 100).toFixed(2) + '%'; }
function fmtTime(s) { const m = Math.floor(s / 60), sec = Math.floor(s % 60); return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`; }
function median(a) { if (!a.length) return 0; const s = [...a].sort((x,y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m-1]+s[m]) / 2; }
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ── BUILD TILE GRID ──────────────────────────────────────────
const grid = document.getElementById('run-grid');
const tileCharts = [];
const tileEls = [];

RUNS.forEach((run, idx) => {
  const tile = document.createElement('div');
  tile.className = 'run-tile';
  tile.id = `tile-${idx}`;
  tile.innerHTML = `
    <div class="tile-header">
      <span class="tile-run">Run ${run.r} <span class="tile-attack" style="color:${ATTACK_COLORS[run.attack]}">${run.attack}</span></span>
      <span class="tile-status waiting" id="ts-${idx}">WAITING</span>
    </div>
    <div class="tile-chart"><canvas id="tc-${idx}"></canvas></div>
    <div class="tile-detections">
      <span class="det-si" id="td-si-${idx}">λ₂ —</span>
      <span class="det-div" id="td-div-${idx}">Div —</span>
      <span class="det-bl" id="td-bl-${idx}">BL —</span>
      <span class="det-gap" id="td-gap-${idx}"></span>
    </div>
  `;
  grid.appendChild(tile);
  tileEls.push(tile);
});

RUNS.forEach((_, idx) => {
  const ctx = document.getElementById(`tc-${idx}`).getContext('2d');
  tileCharts.push(new Chart(ctx, {
    type: 'line',
    data: { labels: [], datasets: [
      { data: [], borderColor: '#06b6d4', borderWidth: 1.2, pointRadius: 0, fill: false, tension: 0.3 },
      { data: [], borderColor: '#f59e0b', borderWidth: 1.2, pointRadius: 0, fill: false, tension: 0.3 },
    ]},
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 0 },
      scales: { x: { display: false }, y: { display: false } },
      plugins: { legend: { display: false } },
    },
  }));
});

// ── WAVEFORM GENERATOR ───────────────────────────────────────
function genWaveform(run, duration) {
  const rng = mulberry32(run.r * 137);
  const lam = [], z = [];
  let base = 3.5 + rng() * 1.5;
  const runMaxT = Math.max(run.t_lam, run.t_div, run.t_alarm, 1);
  const lamFrac = run.t_lam / runMaxT;
  const alarmFrac = run.t_alarm / runMaxT;

  for (let i = 0; i < PTS_PER_RUN; i++) {
    const frac = i / (PTS_PER_RUN - 1);
    const t = Math.round(frac * duration);

    let l = base + (rng() - 0.5) * 0.25;
    const rampStart = Math.max(0, lamFrac - 0.15);
    if (frac >= rampStart && frac < lamFrac) l -= ((frac - rampStart) / (lamFrac - rampStart)) * base * 0.4;
    if (frac >= lamFrac) l = base * (0.2 + rng() * 0.15);
    lam.push({ t, v: Math.max(0, l) });

    let zv = 0.3 + rng() * 0.5;
    const alarmRamp = Math.max(0, alarmFrac - 0.2);
    if (frac >= alarmRamp) zv += Math.min((frac - alarmRamp) / Math.max(alarmFrac - alarmRamp, 0.01), 1) * 5 * (0.3 + rng() * 0.7);
    if (frac >= alarmFrac) zv = 3 + rng() * 3;
    z.push({ t, v: Math.max(0, zv) });
  }
  return { lam, z };
}

// ── SIMULATION STATE ─────────────────────────────────────────
let globalTimer = null, simT = 0, completedCount = 0;
const runState = new Array(NUM_RUNS).fill(null);

function resetAll() {
  if (globalTimer) { clearInterval(globalTimer); globalTimer = null; }
  simT = 0; completedCount = 0;
  document.getElementById('sim-clock').textContent = '00:00';
  document.getElementById('sim-status').className = 'status-badge idle';
  document.getElementById('sim-status').textContent = '● IDLE';
  document.getElementById('run-counter').textContent = `0 / ${NUM_RUNS} complete`;
  document.getElementById('global-progress').classList.add('hidden');
  document.getElementById('g-prog-fill').style.width = '0';
  document.getElementById('agg-c1').textContent = '—';
  document.getElementById('agg-c2').textContent = '—';
  document.getElementById('agg-lead').textContent = '—';
  document.getElementById('agg-acc').textContent = '—';
  document.querySelectorAll('.agg-fill').forEach(el => el.style.width = '0');
  tileEls.forEach((el, i) => {
    el.className = 'run-tile';
    document.getElementById(`ts-${i}`).className = 'tile-status waiting';
    document.getElementById(`ts-${i}`).textContent = 'WAITING';
    document.getElementById(`td-si-${i}`).textContent = 'λ₂ —';
    document.getElementById(`td-div-${i}`).textContent = 'Div —';
    document.getElementById(`td-bl-${i}`).textContent = 'BL —';
    document.getElementById(`td-gap-${i}`).textContent = '';
    document.getElementById(`td-gap-${i}`).className = 'det-gap';
    tileCharts[i].data.labels = [];
    tileCharts[i].data.datasets[0].data = [];
    tileCharts[i].data.datasets[1].data = [];
    tileCharts[i].update();
  });
  const btn = document.getElementById('btn-launch');
  btn.className = 'launch-btn';
  btn.querySelector('span').textContent = `Launch ${NUM_RUNS} Parallel Simulations`;
  btn.disabled = false;
}

// ── LAUNCH ───────────────────────────────────────────────────
function launchAll() {
  resetAll();
  const speed = parseInt(document.getElementById('speed-select').value) || 20;
  const simPerTick = speed * (TICK_MS / 1000);

  const btn = document.getElementById('btn-launch');
  btn.className = 'launch-btn running';
  btn.querySelector('span').textContent = 'Simulating...';
  btn.disabled = true;
  document.getElementById('sim-status').className = 'status-badge running';
  document.getElementById('sim-status').textContent = '● RUNNING';
  document.getElementById('global-progress').classList.remove('hidden');

  // Each run's endSim = its own max detection time (proportional completion)
  RUNS.forEach((run, idx) => {
    const staggerSim = idx * 8;
    const runMaxT = Math.max(run.t_lam, run.t_div, run.t_alarm);
    // Each run's animation duration = its actual trial time, capped to fit in TOTAL_SIM
    const runDuration = Math.min(runMaxT, TOTAL_SIM - staggerSim - 10);
    const endSim = staggerSim + runDuration;

    runState[idx] = {
      wi: 0,
      data: genWaveform(run, runDuration),
      done: false, started: false,
      startSim: staggerSim,
      endSim: endSim,
      runDuration: runDuration,
      lamFrac: run.t_lam / runMaxT,
      divFrac: run.t_div / runMaxT,
      alarmFrac: run.t_alarm / runMaxT,
      siDet: false, divDet: false, blDet: false,
    };
  });

  simT = 0;
  globalTimer = setInterval(() => {
    simT += simPerTick;
    if (simT > TOTAL_SIM) simT = TOTAL_SIM;
    document.getElementById('sim-clock').textContent = fmtTime(simT);

    RUNS.forEach((run, idx) => {
      const st = runState[idx];
      if (st.done) return;
      if (simT < st.startSim) return;

      if (!st.started) {
        st.started = true;
        tileEls[idx].classList.add('active');
        document.getElementById(`ts-${idx}`).className = 'tile-status simulating';
        document.getElementById(`ts-${idx}`).textContent = 'RUNNING';
      }

      // Progress within this run's own time window
      const progress = Math.min((simT - st.startSim) / st.runDuration, 1);
      const targetPt = Math.min(Math.floor(progress * PTS_PER_RUN), PTS_PER_RUN);

      if (targetPt > st.wi) {
        const chart = tileCharts[idx];
        while (st.wi < targetPt) {
          chart.data.labels.push(st.data.lam[st.wi].t);
          chart.data.datasets[0].data.push(st.data.lam[st.wi].v);
          chart.data.datasets[1].data.push(st.data.z[st.wi].v);
          st.wi++;
        }
        chart.update();
      }

      // Detection markers at proportional progress
      if (!st.siDet && progress >= st.lamFrac) {
        st.siDet = true;
        document.getElementById(`td-si-${idx}`).textContent = `λ₂ ${run.t_lam}s`;
        // Hybrid detected before baseline → green glow
        if (!st.blDet) tileEls[idx].classList.add('detected-pass');
      }
      if (!st.divDet && progress >= st.divFrac) {
        st.divDet = true;
        document.getElementById(`td-div-${idx}`).textContent = `Div ${run.t_div}s`;
        // Hybrid detected before baseline → green glow
        if (!st.blDet) tileEls[idx].classList.add('detected-pass');
      }
      if (!st.blDet && progress >= st.alarmFrac) {
        st.blDet = true;
        document.getElementById(`td-bl-${idx}`).textContent = `BL ${run.t_alarm}s`;
        const gapEl = document.getElementById(`td-gap-${idx}`);
        gapEl.textContent = `+${run.lead}s`;
        gapEl.classList.add('pos');
        // If baseline fired before hybrid → red glow
        if (!st.siDet && !st.divDet) {
          tileEls[idx].classList.remove('detected-pass');
          tileEls[idx].classList.add('detected-fail');
        }
      }

      // Run completes at its own time
      if (progress >= 1 && !st.done) {
        st.done = true;
        tileEls[idx].classList.remove('active', 'detected-pass', 'detected-fail');
        const passed = Math.min(run.t_lam, run.t_div) < run.t_alarm;
        tileEls[idx].classList.add(passed ? 'pass' : 'fail');
        document.getElementById(`ts-${idx}`).className = `tile-status ${passed ? 'done-pass' : 'done-fail'}`;
        document.getElementById(`ts-${idx}`).textContent = passed ? '✅ PASS' : '❌ FAIL';
        onRunComplete();
      }
    });

    // Stop global timer when everything done or time exceeded
    if (completedCount === NUM_RUNS || simT >= TOTAL_SIM) {
      clearInterval(globalTimer); globalTimer = null;
      // Force-complete any stragglers
      RUNS.forEach((run, idx) => {
        const st = runState[idx];
        if (!st.done) {
          st.done = true;
          tileEls[idx].classList.remove('active', 'detected-pass', 'detected-fail');
          const passed = Math.min(run.t_lam, run.t_div) < run.t_alarm;
          tileEls[idx].classList.add(passed ? 'pass' : 'fail');
          document.getElementById(`ts-${idx}`).className = `tile-status ${passed ? 'done-pass' : 'done-fail'}`;
          document.getElementById(`ts-${idx}`).textContent = passed ? '✅ PASS' : '❌ FAIL';
          // Ensure detection labels are shown
          if (!st.siDet) document.getElementById(`td-si-${idx}`).textContent = `λ₂ ${run.t_lam}s`;
          if (!st.divDet) document.getElementById(`td-div-${idx}`).textContent = `Div ${run.t_div}s`;
          if (!st.blDet) {
            document.getElementById(`td-bl-${idx}`).textContent = `BL ${run.t_alarm}s`;
            const gapEl = document.getElementById(`td-gap-${idx}`);
            gapEl.textContent = `+${run.lead}s`;
            gapEl.classList.add('pos');
          }
          onRunComplete();
        }
      });
    }
  }, TICK_MS);
}

function onRunComplete() {
  completedCount++;
  document.getElementById('run-counter').textContent = `${completedCount} / ${NUM_RUNS} complete`;
  document.getElementById('g-prog-fill').style.width = (completedCount / NUM_RUNS * 100) + '%';
  document.getElementById('g-prog-text').textContent = `${completedCount}/${NUM_RUNS}`;

  const done = RUNS.filter((_, i) => runState[i] && runState[i].done);
  const hybridPass = done.filter(r => Math.min(r.t_lam, r.t_div) < r.t_alarm);
  const passRate = (hybridPass.length / done.length * 100).toFixed(0);
  const leads = done.map(r => r.lead);
  const accs = done.map(r => r.acc);

  document.getElementById('agg-c1').textContent = `${passRate}%`;
  document.getElementById('agg-c2').textContent = `${hybridPass.length}/${done.length}`;
  document.getElementById('agg-c1-bar').querySelector('.agg-fill').style.width = passRate + '%';
  document.getElementById('agg-c2-bar').querySelector('.agg-fill').style.width = passRate + '%';
  document.getElementById('agg-lead').textContent = `${median(leads).toLocaleString()}s`;
  document.getElementById('agg-acc').textContent = `${(accs.reduce((a,b) => a+b, 0) / accs.length * 100).toFixed(2)}%`;

  if (completedCount === NUM_RUNS) {
    document.getElementById('sim-status').className = 'status-badge complete';
    document.getElementById('sim-status').textContent = '● COMPLETE';
    const btn = document.getElementById('btn-launch');
    btn.className = 'launch-btn done';
    btn.querySelector('span').textContent = `✅ All ${NUM_RUNS} Complete — Run Again?`;
    btn.disabled = false;
    populateResultsScreen();
  }
}

// ── SCREEN 2: RESULTS ────────────────────────────────────────
const co = { responsive: true, maintainAspectRatio: false, animation: { duration: 400 } };
const tc2 = '#475569', gc = 'rgba(255,255,255,.04)';
let gapChart, timChart, accChart, atkDistChart, atkPerRunChart;

function populateResultsScreen() {
  // 1. Lead-time bar chart
  const gCtx = document.getElementById('chart-gaps').getContext('2d');
  if (gapChart) gapChart.destroy();
  gapChart = new Chart(gCtx, {
    type: 'bar',
    data: {
      labels: RUNS.map(r => `R${r.r}`),
      datasets: [{
        label: 'Hybrid Lead (s)', data: RUNS.map(r => r.lead),
        backgroundColor: RUNS.map(r => r.lead > 0 ? 'rgba(6,182,212,.7)' : 'rgba(239,68,68,.7)'),
        borderRadius: 3, barPercentage: .6,
      }],
    },
    options: { ...co, scales: { x: { grid: { color: gc }, ticks: { color: tc2, font: { size: 8 } } }, y: { grid: { color: gc }, ticks: { color: tc2, font: { size: 9 }, callback: v => v + 's' } } }, plugins: { legend: { labels: { color: '#94a3b8', font: { size: 9 } } } } },
  });

  // 2. Timing distribution
  const tCtx = document.getElementById('chart-timing').getContext('2d');
  if (timChart) timChart.destroy();
  timChart = new Chart(tCtx, {
    type: 'bar',
    data: {
      labels: ['SI Lambda2', 'SI Divergence', 'Baseline Alarm'],
      datasets: [{ data: [median(RUNS.map(r => r.t_lam)), median(RUNS.map(r => r.t_div)), median(RUNS.map(r => r.t_alarm))],
        backgroundColor: ['rgba(6,182,212,.6)', 'rgba(59,130,246,.6)', 'rgba(245,158,11,.6)'],
        borderColor: ['#06b6d4', '#3b82f6', '#f59e0b'], borderWidth: 1, borderRadius: 4 }],
    },
    options: { ...co, indexAxis: 'y', scales: { x: { grid: { color: gc }, ticks: { color: tc2, font: { size: 9 }, callback: v => v + 's' } }, y: { grid: { color: gc }, ticks: { color: tc2, font: { size: 9, weight: 'bold' } } } }, plugins: { legend: { display: false } } },
  });

  // 3. Accuracy — connected line chart
  const aCtx = document.getElementById('chart-accuracy').getContext('2d');
  if (accChart) accChart.destroy();
  accChart = new Chart(aCtx, {
    type: 'line',
    data: {
      labels: RUNS.map(r => `R${r.r}`),
      datasets: [{
        label: 'Accuracy', data: RUNS.map(r => r.acc),
        borderColor: '#22c55e', borderWidth: 2,
        pointRadius: 4, pointHoverRadius: 6,
        pointBackgroundColor: RUNS.map(r => r.acc > .999 ? '#22c55e' : '#eab308'),
        tension: 0.2, fill: false,
      }],
    },
    options: { ...co, scales: { x: { grid: { color: gc }, ticks: { color: tc2, font: { size: 8 } } }, y: { title: { display: true, text: 'Accuracy', color: tc2 }, grid: { color: gc }, ticks: { color: tc2, font: { size: 9 }, callback: v => (v * 100).toFixed(1) + '%' }, min: .990, max: 1.002 } }, plugins: { legend: { display: false } } },
  });

  // 4. Attack distribution — doughnut chart (aggregate across all runs)
  const atkCtx = document.getElementById('chart-attack-dist').getContext('2d');
  if (atkDistChart) atkDistChart.destroy();
  const aggAtk = {};
  ATTACK_TYPES.forEach(t => aggAtk[t] = 0);
  RUNS.forEach(r => { ATTACK_TYPES.forEach(t => { aggAtk[t] += (r.attacks[t] || 0); }); });
  atkDistChart = new Chart(atkCtx, {
    type: 'doughnut',
    data: {
      labels: ATTACK_TYPES,
      datasets: [{
        data: ATTACK_TYPES.map(t => aggAtk[t]),
        backgroundColor: ATTACK_TYPES.map(t => ATTACK_COLORS[t]),
        borderWidth: 0,
      }],
    },
    options: { ...co, cutout: '55%', plugins: { legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 9 }, padding: 6, usePointStyle: true, pointStyle: 'circle' } } } },
  });

  // 5. Per-run attack type — horizontal bar
  const atkRunCtx = document.getElementById('chart-attack-runs').getContext('2d');
  if (atkPerRunChart) atkPerRunChart.destroy();
  const atkCounts = {};
  ATTACK_TYPES.forEach(t => atkCounts[t] = 0);
  RUNS.forEach(r => atkCounts[r.attack]++);
  const usedTypes = ATTACK_TYPES.filter(t => atkCounts[t] > 0);
  atkPerRunChart = new Chart(atkRunCtx, {
    type: 'bar',
    data: {
      labels: usedTypes,
      datasets: [{
        label: 'Runs targeting',
        data: usedTypes.map(t => atkCounts[t]),
        backgroundColor: usedTypes.map(t => ATTACK_COLORS[t]),
        borderRadius: 4, barPercentage: .7,
      }],
    },
    options: { ...co, indexAxis: 'y', scales: { x: { grid: { color: gc }, ticks: { color: tc2, font: { size: 9 }, stepSize: 1 } }, y: { grid: { color: gc }, ticks: { color: tc2, font: { size: 9 } } } }, plugins: { legend: { display: false } } },
  });

  // Heatmap
  const hm = document.getElementById('heatmap-grid');
  hm.innerHTML = '';
  const hdr = document.createElement('div');
  hdr.className = 'hm-header';
  hdr.innerHTML = '<span style="width:26px"></span><span>λ₂ first?</span><span>Div first?</span><span>Hybrid</span>';
  hm.appendChild(hdr);
  RUNS.forEach(r => {
    const row = document.createElement('div');
    row.className = 'hm-row';
    const l2P = r.t_lam < r.t_alarm;
    const divP = r.t_div < r.t_alarm;
    const hybP = Math.min(r.t_lam, r.t_div) < r.t_alarm;
    row.innerHTML = `<span class="hm-label">R${r.r}</span><div class="hm-cell ${l2P ? 'pass' : 'fail'}"></div><div class="hm-cell ${divP ? 'pass' : 'fail'}"></div><div class="hm-cell ${hybP ? 'pass' : 'fail'}"></div>`;
    hm.appendChild(row);
  });

  // Log table (with attack type column)
  const body = document.getElementById('log-body');
  body.innerHTML = '';
  RUNS.forEach(r => {
    const tr = document.createElement('tr');
    const hybP = Math.min(r.t_lam, r.t_div) < r.t_alarm;
    tr.innerHTML = `<td>R${r.r}</td><td><span class="atk-badge" style="background:${ATTACK_COLORS[r.attack]}22;color:${ATTACK_COLORS[r.attack]};border:1px solid ${ATTACK_COLORS[r.attack]}44">${r.attack}</span></td><td>${r.t_lam}s</td><td>${r.t_div}s</td><td>${r.t_alarm}s</td><td style="color:#06b6d4;font-weight:600">+${r.lead}s</td><td>${fmtPct(r.acc)}</td><td>${(r.f1*100).toFixed(2)}%</td><td><span class="tbl-badge ${hybP ? 'pass' : 'fail'}">${hybP ? 'PASS' : 'FAIL'}</span></td>`;
    body.appendChild(tr);
  });
}

// ── EVENT BINDING ────────────────────────────────────────────
document.getElementById('btn-launch').addEventListener('click', launchAll);

// Pre-populate results screen on page load
populateResultsScreen();

document.getElementById('btn-export').addEventListener('click', () => {
  let csv = 'Run,Attack,t_lambda2,t_divergence,t_baseline_alarm,hybrid_lead,accuracy,fpr,fnr,f1,verdict\n';
  RUNS.forEach(r => {
    const hybP = Math.min(r.t_lam, r.t_div) < r.t_alarm;
    csv += `${r.r},${r.attack},${r.t_lam},${r.t_div},${r.t_alarm},${r.lead},${r.acc},${r.fpr},${r.fnr},${r.f1},${hybP ? 'PASS' : 'FAIL'}\n`;
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'validation_20_runs.csv';
  a.click();
});

document.querySelectorAll('.event-table th[data-sort]').forEach(th => {
  let asc = true;
  th.addEventListener('click', () => {
    const k = th.dataset.sort;
    const sorted = [...RUNS].sort((a, b) => asc ? a[k] - b[k] : b[k] - a[k]);
    asc = !asc;
    const body = document.getElementById('log-body');
    body.innerHTML = '';
    sorted.forEach(r => {
      const tr = document.createElement('tr');
      const hybP = Math.min(r.t_lam, r.t_div) < r.t_alarm;
      tr.innerHTML = `<td>R${r.r}</td><td><span class="atk-badge" style="background:${ATTACK_COLORS[r.attack]}22;color:${ATTACK_COLORS[r.attack]};border:1px solid ${ATTACK_COLORS[r.attack]}44">${r.attack}</span></td><td>${r.t_lam}s</td><td>${r.t_div}s</td><td>${r.t_alarm}s</td><td style="color:#06b6d4;font-weight:600">+${r.lead}s</td><td>${fmtPct(r.acc)}</td><td>${(r.f1*100).toFixed(2)}%</td><td><span class="tbl-badge ${hybP ? 'pass' : 'fail'}">${hybP ? 'PASS' : 'FAIL'}</span></td>`;
      body.appendChild(tr);
    });
  });
});
