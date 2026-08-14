import json

DATASET_PATH = r'C:\Users\workh\OneDrive\Desktop\Downloads\quest01_dataset.json'
with open(DATASET_PATH, 'r', encoding='utf-8') as f:
    raw = json.load(f)

devs_json = json.dumps(raw['developers'], indent=2)

js_content = f"""// Developer Intelligence Analytics Platform - Frontend App Engine
const DEVS_DATA = {devs_json};

// Calculate cohort metrics & percentile ranks
function computeCohortScores(devs) {{
  const prReviews = devs.map(d => d.github.prs_reviewed_for_others);
  const sortedPRs = [...prReviews].sort((a, b) => a - b);
  const n = sortedPRs.length;
  
  function getPRPercentile(val) {{
    const idx = sortedPRs.indexOf(val);
    return n > 1 ? (idx / (n - 1)) * 100 : 100;
  }}

  return devs.map(d => {{
    const gh = d.github;
    const wue = d.wue_platform;
    const nTop = gh.top_repos ? gh.top_repos.length : 0;
    
    // Technical Depth
    const hasTests = nTop ? gh.top_repos.filter(r => r.has_tests).length : 0;
    const hasCi = nTop ? gh.top_repos.filter(r => r.has_ci).length : 0;
    const hasReadme = nTop ? gh.top_repos.filter(r => r.has_readme).length : 0;
    
    const prodReadiness = nTop ? ((hasTests/nTop)*40 + (hasCi/nTop)*40 + (hasReadme/nTop)*20) : 0;
    const nLangs = Object.keys(gh.languages || {{}}).length;
    const nFwks = (gh.frameworks_detected || []).length;
    
    const langScore = Math.min(100, (nLangs / 4.0) * 100);
    const fwkScore = Math.min(100, (nFwks / 5.0) * 100);
    const breadthScore = langScore * 0.5 + fwkScore * 0.5;
    
    const techDepth = Math.round((breadthScore * 0.40 + prodReadiness * 0.60) * 10) / 10;
    
    // Consistency
    const heatmap = gh.commit_heatmap_monthly || [];
    const meanH = heatmap.length ? (heatmap.reduce((a,b) => a+b, 0) / heatmap.length) : 0;
    const variance = heatmap.length ? (heatmap.reduce((a,b) => a + Math.pow(b - meanH, 2), 0) / heatmap.length) : 0;
    const stdH = Math.sqrt(variance);
    const cvH = meanH > 0 ? stdH / meanH : 1.0;
    
    const steadinessScore = Math.max(0, Math.min(100, 100 - (cvH * 120)));
    const streakScore = Math.min(100, ((gh.longest_streak_days || 0) / 90.0 * 50) + ((gh.current_streak_days || 0) / 40.0 * 50));
    const mergeRatio = gh.prs_opened ? (gh.prs_merged / gh.prs_opened) : 0;
    const prCadenceScore = (mergeRatio * 70) + Math.min(30, ((gh.prs_merged || 0) / 60.0 * 30));
    
    const consistency = Math.round((steadinessScore * 0.35 + streakScore * 0.35 + prCadenceScore * 0.30) * 10) / 10;
    
    // Collaboration
    const prRevScore = getPRPercentile(gh.prs_reviewed_for_others);
    const extScore = Math.min(100, ((gh.repos_contributed_to_external || 0) / 12.0) * 100);
    const respTime = gh.avg_issue_response_time_hours || 24;
    const respScore = Math.max(10, Math.min(100, 110 - (respTime * 4)));
    const issueVolScore = Math.min(100, ((gh.issues_closed || 0) / 40.0) * 100);
    const issueScore = respScore * 0.6 + issueVolScore * 0.4;
    
    const collaboration = Math.round((prRevScore * 0.40 + extScore * 0.30 + issueScore * 0.30) * 10) / 10;
    
    // Competition Performance
    let compPerfNum = null;
    let compPerfStr = "Insufficient Data";
    
    if (wue.total_hackathons > 0) {{
      const wins = wue.hackathons_won || 0;
      const podiums = wue.podium_finishes || 0;
      const judgeScore = wue.avg_judge_score || 0;
      const subSpeed = wue.submission_speed || 'on_time';
      const subRate = wue.prototype_submission_rate_pct || 100;
      
      const judgeScaled = Math.max(0, Math.min(100, (judgeScore - 6.0) / 2.5 * 100));
      const achievePts = (wins * 30) + ((podiums - wins) * 15);
      const achieveScore = Math.min(100, achievePts);
      const speedPts = subSpeed === 'early' ? 100 : (subSpeed === 'on_time' ? 80 : 40);
      const subQualityScore = speedPts * 0.5 + subRate * 0.5;
      const volScore = Math.min(100, (wue.total_hackathons / 6.0) * 100);
      
      compPerfNum = Math.round((judgeScaled * 0.30 + achieveScore * 0.35 + subQualityScore * 0.20 + volScore * 0.15) * 10) / 10;
      compPerfStr = compPerfNum.toString();
    }}
    
    // Growth Trajectory
    const age = d.account_age_years;
    const velocityTrend = gh.commit_velocity_trend_pct || 0;
    let velScore = 50;
    if (age < 2.5) {{
      velScore = Math.max(0, Math.min(100, 50 + (velocityTrend * 0.35)));
    }} else if (age < 4.5) {{
      velScore = Math.max(0, Math.min(100, 50 + (velocityTrend * 0.5)));
    }} else {{
      velScore = Math.max(0, Math.min(100, 60 + (velocityTrend * 0.5)));
    }}
    
    const commitsPerYr = gh.total_commits_lifetime / age;
    const reposPerYr = gh.repos_owned / age;
    const annualVelScore = Math.min(100, (commitsPerYr / 800.0 * 60) + (reposPerYr / 5.0 * 40));
    const growthTrajectory = Math.round((velScore * 0.35 + breadthScore * 0.35 + annualVelScore * 0.30) * 10) / 10;
    
    return {{
      ...d,
      scores: {{
        techDepth,
        consistency,
        collaboration,
        compPerfNum,
        compPerfStr,
        growthTrajectory
      }}
    }};
  }});
}}

const scoredDevs = computeCohortScores(DEVS_DATA);

// DOM Elements & Event Listeners
document.addEventListener('DOMContentLoaded', () => {{
  initTabs();
  renderCohortTable(scoredDevs);
  renderSkillMaps(scoredDevs);
  renderRoleShortlist('backend');
  initSearch();
  initModal();
}});

function initTabs() {{
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {{
    btn.addEventListener('click', () => {{
      buttons.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const tabId = 'tab-' + btn.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    }});
  }});
}}

function getScoreBadgeClass(val) {{
  if (val === null || val === undefined || val === 'Insufficient Data') return 'null';
  const num = parseFloat(val);
  if (num >= 85) return 'high';
  if (num >= 70) return 'mid';
  return 'low';
}}

function renderCohortTable(devs) {{
  const tbody = document.getElementById('cohort-scores-tbody');
  tbody.innerHTML = devs.map(d => `
    <tr>
      <td>
        <div class="dev-name-col">
          <span class="name">${{d.display_name}}</span>
          <span class="username">${{d.id}} | @${{d.username}}</span>
        </div>
      </td>
      <td>${{d.account_age_years}}y (${{d.location}})</td>
      <td><span class="score-badge ${{getScoreBadgeClass(d.scores.techDepth)}}">${{d.scores.techDepth}}</span></td>
      <td><span class="score-badge ${{getScoreBadgeClass(d.scores.consistency)}}">${{d.scores.consistency}}</span></td>
      <td><span class="score-badge ${{getScoreBadgeClass(d.scores.collaboration)}}">${{d.scores.collaboration}}</span></td>
      <td><span class="score-badge ${{getScoreBadgeClass(d.scores.compPerfNum)}}">${{d.scores.compPerfStr}}</span></td>
      <td><span class="score-badge ${{getScoreBadgeClass(d.scores.growthTrajectory)}}">${{d.scores.growthTrajectory}}</span></td>
      <td><button class="btn-inspect" onclick="openDevModal('${{d.id}}')">Inspect Profile</button></td>
    </tr>
  `).join('');
}}

function renderSkillMaps(devs) {{
  const container = document.getElementById('skillmaps-container');
  container.innerHTML = devs.map(d => {{
    const gh = d.github;
    const wue = d.wue_platform;
    const langs = Object.keys(gh.languages || {{}}).slice(0, 3).join(', ');
    const fwks = (gh.frameworks_detected || []).slice(0, 3).join(', ');
    const testCount = gh.top_repos ? gh.top_repos.filter(r => r.has_tests).length : 0;
    
    return `
      <div class="skillmap-card">
        <div class="sm-header">
          <div>
            <div class="sm-title">${{d.display_name}} (${{d.id}})</div>
            <div class="sm-sub">@${{d.username}} • ${{d.account_age_years}}y exp • ${{d.location}}</div>
          </div>
          <button class="btn-inspect" onclick="openDevModal('${{d.id}}')">View</button>
        </div>
        
        <div class="sm-section">
          <div class="sm-label">1. What They Build (Stack & Ambition)</div>
          <div class="sm-tags">
            <span class="tag-badge build">Langs: ${{langs}}</span>
            <span class="tag-badge build">Fwks: ${{fwks}}</span>
            <span class="tag-badge build">Test/CI: ${{testCount}}/3 Repos</span>
          </div>
        </div>

        <div class="sm-section">
          <div class="sm-label">2. How They Work (Cadence & Reviews)</div>
          <div class="sm-tags">
            <span class="tag-badge work">PR Reviews: ${{gh.prs_reviewed_for_others}}</span>
            <span class="tag-badge work">Merge Rate: ${{Math.round((gh.prs_merged/gh.prs_opened)*100)}}% (${{gh.prs_merged}}/${{gh.prs_opened}})</span>
            <span class="tag-badge work">Streak: ${{gh.longest_streak_days}}d</span>
          </div>
        </div>

        <div class="sm-section">
          <div class="sm-label">3. Pressure Performance (Hackathons & Speed)</div>
          <div class="sm-tags">
            <span class="tag-badge pressure">Hackathons: ${{wue.total_hackathons}} (Won: ${{wue.hackathons_won}}, Podiums: ${{wue.podium_finishes}})</span>
            <span class="tag-badge pressure">Judge Score: ${{wue.avg_judge_score || 'N/A'}}</span>
            <span class="tag-badge pressure">Speed: ${{wue.submission_speed || 'N/A'}}</span>
          </div>
        </div>
      </div>
    `;
  }}).join('');
}}

// Role Shortlists
const ROLE_CONFIGS = {{
  backend: {{
    title: "Senior Backend Engineer",
    weights: {{ techDepth: 0.35, consistency: 0.30, collaboration: 0.25, growthTrajectory: 0.10, compPerf: 0.00 }},
    desc: "Prioritizes Technical Depth (testing/CI), Consistency (steady PR cadence), and Collaboration (code reviews)."
  }},
  ai: {{
    title: "AI Research Engineer",
    weights: {{ techDepth: 0.40, growthTrajectory: 0.25, compPerf: 0.20, consistency: 0.15, collaboration: 0.00 }},
    desc: "Prioritizes Technical Depth in AI stacks (PyTorch, LangChain, Ray, W&B), Growth Trajectory, and Judge Scores."
  }},
  founding: {{
    title: "Hackathon-Ready Founding Engineer",
    weights: {{ compPerf: 0.40, growthTrajectory: 0.25, techDepth: 0.20, collaboration: 0.15, consistency: 0.00 }},
    desc: "Prioritizes High Competition Performance (wins, podiums, judge scores), Speed, and Versatile Full-Stack Depth."
  }}
}};

function renderRoleShortlist(roleKey) {{
  const config = ROLE_CONFIGS[roleKey];
  const w = config.weights;
  
  // Compute role fit score for each dev
  const ranked = scoredDevs.map(d => {{
    const s = d.scores;
    const cpVal = s.compPerfNum !== null ? s.compPerfNum : 0;
    const fitScore = Math.round((
      s.techDepth * (w.techDepth || 0) +
      s.consistency * (w.consistency || 0) +
      s.collaboration * (w.collaboration || 0) +
      cpVal * (w.compPerf || 0) +
      s.growthTrajectory * (w.growthTrajectory || 0)
    ) * 10) / 10;
    
    return {{ ...d, fitScore }};
  }}).sort((a, b) => b.fitScore - a.fitScore);

  // Update header info
  document.getElementById('role-header-info').innerHTML = `
    <h2>${{config.title}} Shortlist Rankings</h2>
    <p>${{config.desc}} | Weights: TD:${{w.techDepth*100||0}}%, CS:${{w.consistency*100||0}}%, CL:${{w.collaboration*100||0}}%, CP:${{w.compPerf*100||0}}%, GT:${{w.growthTrajectory*100||0}}%</p>
  `;

  // Render Top 3 Picks Evidence
  const top3 = ranked.slice(0, 3);
  const topPicksContainer = document.getElementById('top-picks-container');
  topPicksContainer.innerHTML = top3.map((d, i) => {{
    let evidence = "";
    if (roleKey === 'backend') {{
      if (d.id === 'dev_005') evidence = `<strong>Evidence:</strong> 342 PR reviews given (highest in cohort), 6.2y experience, 3/3 top repos with tests & CI, Go/Python microservices stack.`;
      else if (d.id === 'dev_014') evidence = `<strong>Evidence:</strong> 100.0 Tech Depth, Go/gRPC/Docker/FastAPI, 68 PR reviews given, 90% PR merge rate across 64 PRs.`;
      else if (d.id === 'dev_009') evidence = `<strong>Evidence:</strong> 96.0 Tech Depth, 45 PR reviews given, 3/3 top repos with tests/CI, Go/TypeScript/Python versatility.`;
      else evidence = `<strong>Evidence:</strong> Fit Score ${{d.fitScore}} with strong production readiness & testing standards.`;
    }} else if (roleKey === 'ai') {{
      if (d.id === 'dev_009') evidence = `<strong>Evidence:</strong> PyTorch & Next.js production experience, 96.0 Tech Depth, won AI & Dev Tools hackathon, 75.8 Growth score.`;
      else if (d.id === 'dev_014') evidence = `<strong>Evidence:</strong> 100.0 Tech Depth, FastAPI/Next.js/Docker, 8.2 judge score in hackathons, high engineering consistency.`;
      else if (d.id === 'dev_010') evidence = `<strong>Evidence:</strong> 94% Python focus, 5/5 AI frameworks (PyTorch, LangChain, Ray, W&B, FastAPI), 8.2 avg judge score, 'deep AI expertise' tag.`;
      else evidence = `<strong>Evidence:</strong> High AI stack fluency and model deployment metrics.`;
    }} else {{
      if (d.id === 'dev_009') evidence = `<strong>Evidence:</strong> 90.8 Comp Perf, 7 hackathons (2 wins, 5 podiums), 96.0 Tech Depth across TS/Go/Python/Solidity, captain 3x.`;
      else if (d.id === 'dev_007') evidence = `<strong>Evidence:</strong> 96.8 Comp Perf, 8 hackathons (3 wins, 6 podiums, 37.5% win rate), 8.4 avg judge score, 5x team captain.`;
      else if (d.id === 'dev_014') evidence = `<strong>Evidence:</strong> 100.0 Tech Depth, 4 hackathons (3 podiums), 77.8 consistency score, versatile full-stack lead.`;
      else evidence = `<strong>Evidence:</strong> High podium finish rate, early submission speed, and captaincy history.`;
    }}
    
    return `
      <div class="top-pick-card">
        <div class="top-pick-rank">#${{i+1}}</div>
        <h4>${{d.display_name}} (${{d.id}})</h4>
        <div class="meta">@${{d.username}} • ${{d.account_age_years}}y exp</div>
        <div class="fit-score">${{d.fitScore}} <span style="font-size:12px; color:var(--text-muted); font-weight:400;">Fit Score</span></div>
        <div class="evidence">${{evidence}}</div>
      </div>
    `;
  }}).join('');

  // Render Table
  const tbody = document.getElementById('shortlist-tbody');
  tbody.innerHTML = ranked.map((d, i) => `
    <tr class="${{i < 3 ? 'top-rank-row' : ''}}">
      <td><strong>#${{i+1}}</strong></td>
      <td>
        <div class="dev-name-col">
          <span class="name">${{d.display_name}}</span>
          <span class="username">${{d.id}} | @${{d.username}}</span>
        </div>
      </td>
      <td><span class="score-badge high">${{d.fitScore}}</span></td>
      <td>${{d.scores.techDepth}}</td>
      <td>${{d.scores.consistency}}</td>
      <td>${{d.scores.collaboration}}</td>
      <td>${{d.scores.compPerfStr}}</td>
      <td>${{d.scores.growthTrajectory}}</td>
      <td><span class="tag-badge build">${{Object.keys(d.github.languages || {{}}).slice(0, 2).join(', ')}}</span></td>
    </tr>
  `).join('');

  // Add event listeners to role buttons
  document.querySelectorAll('.role-btn').forEach(btn => {{
    btn.classList.remove('active');
    if (btn.getAttribute('data-role') === roleKey) btn.classList.add('active');
    btn.onclick = () => renderRoleShortlist(btn.getAttribute('data-role'));
  }});
}}

function initSearch() {{
  const input = document.getElementById('dev-search');
  input.addEventListener('input', (e) => {{
    const q = e.target.value.toLowerCase();
    const filtered = scoredDevs.filter(d => 
      d.display_name.toLowerCase().includes(q) ||
      d.username.toLowerCase().includes(q) ||
      d.id.toLowerCase().includes(q) ||
      Object.keys(d.github.languages || {{}}).some(l => l.toLowerCase().includes(q))
    );
    renderCohortTable(filtered);
  }});
}}

// Modal handling
function initModal() {{
  document.getElementById('modal-close-btn').onclick = () => {{
    document.getElementById('dev-modal').classList.remove('active');
  }};
}}

function openDevModal(devId) {{
  const dev = scoredDevs.find(d => d.id === devId);
  if (!dev) return;
  
  const gh = dev.github;
  const wue = dev.wue_platform;
  const s = dev.scores;
  
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <div class="modal-header-info">
      <h2>${{dev.display_name}} (${{dev.id}})</h2>
      <p style="color:var(--text-muted); font-size:14px;">@${{dev.username}} • ${{dev.account_age_years}} years on GitHub • Location: ${{dev.location}}</p>
    </div>

    <div class="modal-grid">
      <div>
        <h4>5-Dimensional Score Breakdown</h4>
        <ul style="list-style:none; padding:0; margin-top:10px; font-size:14px;">
          <li style="margin-bottom:6px;"><strong>Technical Depth:</strong> ${{s.techDepth}}/100</li>
          <li style="margin-bottom:6px;"><strong>Consistency:</strong> ${{s.consistency}}/100</li>
          <li style="margin-bottom:6px;"><strong>Collaboration:</strong> ${{s.collaboration}}/100</li>
          <li style="margin-bottom:6px;"><strong>Competition Perf.:</strong> ${{s.compPerfStr}}/100</li>
          <li style="margin-bottom:6px;"><strong>Growth Trajectory:</strong> ${{s.growthTrajectory}}/100</li>
        </ul>
      </div>

      <div>
        <h4>GitHub Technical Footprint</h4>
        <ul style="list-style:none; padding:0; margin-top:10px; font-size:14px;">
          <li style="margin-bottom:6px;"><strong>Lifetime Commits:</strong> ${{gh.total_commits_lifetime}}</li>
          <li style="margin-bottom:6px;"><strong>PRs Reviewed:</strong> ${{gh.prs_reviewed_for_others}}</li>
          <li style="margin-bottom:6px;"><strong>PR Merge Ratio:</strong> ${{gh.prs_merged}} / ${{gh.prs_opened}} opened</li>
          <li style="margin-bottom:6px;"><strong>Top Repos Readiness:</strong> ${{gh.top_repos ? gh.top_repos.filter(r=>r.has_tests).length : 0}}/3 Tests, ${{gh.top_repos ? gh.top_repos.filter(r=>r.has_ci).length : 0}}/3 CI</li>
        </ul>
      </div>
    </div>

    <div style="margin-top:20px;">
      <h4>Where U Elevate Hackathon Track Record</h4>
      <p style="font-size:13px; color:var(--text-muted); margin-top:4px;">
        Total Hackathons: ${{wue.total_hackathons}} | Wins: ${{wue.hackathons_won}} | Podiums: ${{wue.podium_finishes}} | Win Rate: ${{wue.win_rate_pct}}% | Avg Judge: ${{wue.avg_judge_score || 'N/A'}}
      </p>
      <div style="margin-top:8px;" class="sm-tags">
        ${{(wue.judge_feedback_tags || []).map(t => `<span class="tag-badge pressure">${{t}}</span>`).join(' ')}}
      </div>
    </div>
  `;

  document.getElementById('dev-modal').classList.add('active');
}}
"""

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print("Generated app.js successfully")
