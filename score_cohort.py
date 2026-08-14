import json
import math

DATASET_PATH = r'C:\Users\workh\OneDrive\Desktop\Downloads\quest01_dataset.json'

with open(DATASET_PATH, 'r', encoding='utf-8') as f:
    raw = json.load(f)

devs = raw['developers']

# Helper percentile calculation for relative ranking
def get_percentile_ranks(values):
    # returns dict mapping val to percentile 0-100
    sorted_vals = sorted(values)
    n = len(sorted_vals)
    ranks = {}
    for i, v in enumerate(sorted_vals):
        if v not in ranks:
            ranks[v] = (i / (n - 1)) * 100 if n > 1 else 100
    return ranks

# Extract PR reviews given across cohort
pr_reviews_list = [d['github']['prs_reviewed_for_others'] for d in devs]
pr_review_percentiles = {}
sorted_pr_rev = sorted(enumerate(pr_reviews_list), key=lambda x: x[1])
for rank, (idx, val) in enumerate(sorted_pr_rev):
    pr_review_percentiles[devs[idx]['id']] = (rank / (len(devs) - 1)) * 100

results = []

for d in devs:
    dev_id = d['id']
    name = d['display_name']
    username = d['username']
    age = d['account_age_years']
    gh = d['github']
    wue = d['wue_platform']
    
    # -------------------------------------------------------------
    # 1. TECHNICAL DEPTH
    # -------------------------------------------------------------
    top_repos = gh.get('top_repos', [])
    n_top = len(top_repos)
    has_tests = sum(1 for r in top_repos if r.get('has_tests'))
    has_ci = sum(1 for r in top_repos if r.get('has_ci'))
    has_readme = sum(1 for r in top_repos if r.get('has_readme'))
    
    prod_readiness_pct = ((has_tests/n_top)*40 + (has_ci/n_top)*40 + (has_readme/n_top)*20) if n_top > 0 else 0
    
    n_langs = len(gh.get('languages', {}))
    n_fwks = len(gh.get('frameworks_detected', []))
    
    # Breadth score: 4 langs = 100%, 3 = 75%, 2 = 50%, 1 = 25%; 5 fwks = 100%, 4 = 80%, 3 = 60%
    lang_score = min(100, (n_langs / 4.0) * 100)
    fwk_score = min(100, (n_fwks / 5.0) * 100)
    breadth_score = (lang_score * 0.5 + fwk_score * 0.5)
    
    # Technical Depth = 40% Breadth + 60% Production Readiness
    tech_depth = round(breadth_score * 0.40 + prod_readiness_pct * 0.60, 1)
    
    # -------------------------------------------------------------
    # 2. CONSISTENCY
    # -------------------------------------------------------------
    heatmap = gh.get('commit_heatmap_monthly', [])
    mean_h = sum(heatmap) / len(heatmap) if heatmap else 0
    std_h = math.sqrt(sum((x - mean_h)**2 for x in heatmap) / len(heatmap)) if mean_h > 0 else 0
    cv_h = (std_h / mean_h) if mean_h > 0 else 1.0
    
    # Steadiness: CV=0 -> 100, CV=0.6+ -> 20
    steadiness_score = max(0, min(100, 100 - (cv_h * 120)))
    
    # Streak recency & length
    longest_streak = gh.get('longest_streak_days', 0)
    current_streak = gh.get('current_streak_days', 0)
    streak_score = min(100, (longest_streak / 90.0 * 50) + (current_streak / 40.0 * 50))
    
    # PR Cadence & Merge Ratio
    prs_opened = gh.get('prs_opened', 0)
    prs_merged = gh.get('prs_merged', 0)
    merge_ratio = (prs_merged / prs_opened) if prs_opened > 0 else 0
    pr_cadence_score = (merge_ratio * 70) + min(30, (prs_merged / 60.0 * 30))
    
    consistency = round(steadiness_score * 0.35 + streak_score * 0.35 + pr_cadence_score * 0.30, 1)
    
    # -------------------------------------------------------------
    # 3. COLLABORATION
    # -------------------------------------------------------------
    # PR review relative rank (percentile)
    pr_rev_score = pr_review_percentiles[dev_id]
    
    # External repo contributions (0 to 15+)
    ext_repos = gh.get('repos_contributed_to_external', 0)
    ext_score = min(100, (ext_repos / 12.0) * 100)
    
    # Issue engagement & speed
    issues_closed = gh.get('issues_closed', 0)
    resp_time = gh.get('avg_issue_response_time_hours', 24)
    # response time score: <=4h = 100, 12h = 50, 24h+ = 10
    resp_score = max(10, min(100, 110 - (resp_time * 4)))
    issue_vol_score = min(100, (issues_closed / 40.0) * 100)
    issue_score = (resp_score * 0.6 + issue_vol_score * 0.4)
    
    collaboration = round(pr_rev_score * 0.40 + ext_score * 0.30 + issue_score * 0.30, 1)
    
    # -------------------------------------------------------------
    # 4. COMPETITION PERFORMANCE
    # -------------------------------------------------------------
    tot_hack = wue.get('total_hackathons', 0)
    if tot_hack == 0:
        comp_perf = "Insufficient Data"
        comp_perf_num = None
    else:
        wins = wue.get('hackathons_won', 0)
        podiums = wue.get('podium_finishes', 0)
        win_rate = wue.get('win_rate_pct', 0)
        judge_score = wue.get('avg_judge_score', 0) or 0
        sub_speed = wue.get('submission_speed', 'on_time')
        sub_rate = wue.get('prototype_submission_rate_pct', 100)
        
        # Judge score (scaled 0-100: 6.0=0, 8.5=100)
        judge_scaled = max(0, min(100, (judge_score - 6.0) / 2.5 * 100))
        
        # Win & Podium score (Podiums are key!)
        # 1 win = 30 pts, 1 non-win podium = 15 pts
        achieve_pts = (wins * 30) + ((podiums - wins) * 15)
        achieve_score = min(100, achieve_pts)
        
        # Speed & Submission rate
        speed_pts = 100 if sub_speed == 'early' else (80 if sub_speed == 'on_time' else 40)
        sub_quality_score = (speed_pts * 0.5 + sub_rate * 0.5)
        
        # Volume score
        vol_score = min(100, (tot_hack / 6.0) * 100)
        
        comp_perf_num = round(judge_scaled * 0.30 + achieve_score * 0.35 + sub_quality_score * 0.20 + vol_score * 0.15, 1)
        comp_perf = comp_perf_num
        
    # -------------------------------------------------------------
    # 5. GROWTH TRAJECTORY
    # -------------------------------------------------------------
    velocity_trend = gh.get('commit_velocity_trend_pct', 0)
    
    # Contextualize velocity trend by account age:
    # High positive trend on young account = high growth
    # Slight negative on mature account (5+ yrs) = steady state maintenance (not penalized heavily)
    # Steep negative (-70%) on mature account = sharp decline
    if age < 2.5:
        # Young account: reward high positive velocity heavily
        vel_score = max(0, min(100, 50 + (velocity_trend * 0.35)))
    elif age < 4.5:
        # Mid-career account
        vel_score = max(0, min(100, 50 + (velocity_trend * 0.5)))
    else:
        # Mature account (4.5+ yrs): small drop is normal, steep drop penalized
        vel_score = max(0, min(100, 60 + (velocity_trend * 0.5)))
        
    # Annualized production velocity (commits/yr, repos/yr)
    commits_per_yr = gh['total_commits_lifetime'] / age
    repos_per_yr = gh['repos_owned'] / age
    annual_vel_score = min(100, (commits_per_yr / 800.0 * 60) + (repos_per_yr / 5.0 * 40))
    
    # Learning agility / adoption breadth proxy (State proxy assumption)
    agility_score = breadth_score
    
    growth_trajectory = round(vel_score * 0.35 + agility_score * 0.35 + annual_vel_score * 0.30, 1)
    
    results.append({
        'id': dev_id,
        'name': name,
        'username': username,
        'age': age,
        'tech_depth': tech_depth,
        'consistency': consistency,
        'collaboration': collaboration,
        'comp_perf': comp_perf,
        'comp_perf_num': comp_perf_num,
        'growth_trajectory': growth_trajectory
    })

print("=== SCORED DEVELOPERS ===")
print(f"{'ID':<8} | {'Name':<22} | {'TechDepth':<10} | {'Consist':<8} | {'Collab':<8} | {'CompPerf':<10} | {'Growth':<8}")
print("-" * 85)
for r in results:
    comp_str = str(r['comp_perf']) if r['comp_perf'] is not None else "Insuf. Data"
    print(f"{r['id']:<8} | {r['name']:<22} | {r['tech_depth']:<10} | {r['consistency']:<8} | {r['collaboration']:<8} | {comp_str:<10} | {r['growth_trajectory']:<8}")

