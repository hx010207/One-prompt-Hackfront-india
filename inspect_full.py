import json
import math

DATASET_PATH = r'C:\Users\workh\OneDrive\Desktop\Downloads\quest01_dataset.json'

with open(DATASET_PATH, 'r', encoding='utf-8') as f:
    raw = json.load(f)

devs = raw['developers']

lines = []
lines.append("=== ALL DEVELOPERS COMPREHENSIVE DUMP ===")

for d in devs:
    gh = d['github']
    wue = d['wue_platform']
    
    top_repos = gh.get('top_repos', [])
    num_repos = len(top_repos)
    has_tests = sum(1 for r in top_repos if r.get('has_tests'))
    has_ci = sum(1 for r in top_repos if r.get('has_ci'))
    has_readme = sum(1 for r in top_repos if r.get('has_readme'))
    
    test_pct = (has_tests / num_repos * 100) if num_repos > 0 else 0
    ci_pct = (has_ci / num_repos * 100) if num_repos > 0 else 0
    readme_pct = (has_readme / num_repos * 100) if num_repos > 0 else 0
    prod_readiness = (test_pct * 0.4 + ci_pct * 0.4 + readme_pct * 0.2)
    
    heatmap = gh.get('commit_heatmap_monthly', [])
    mean_h = sum(heatmap) / len(heatmap) if heatmap else 0
    std_h = math.sqrt(sum((x - mean_h)**2 for x in heatmap) / len(heatmap)) if heatmap else 0
    cv_h = (std_h / mean_h) if mean_h > 0 else 0
    
    commits_per_year = gh['total_commits_lifetime'] / d['account_age_years']
    repos_per_year = gh['repos_owned'] / d['account_age_years']
    
    lines.append(f"[{d['id']}] {d['display_name']} ({d['username']}) - Age: {d['account_age_years']}y | Location: {d['location']}")
    lines.append(f"  Languages ({len(gh['languages'])}): {gh['languages']}")
    lines.append(f"  Frameworks ({len(gh['frameworks_detected'])}): {gh['frameworks_detected']}")
    lines.append(f"  Top Repos ({num_repos}): Tests={has_tests}/{num_repos}, CI={has_ci}/{num_repos}, Readme={has_readme}/{num_repos} => Prod Readiness: {prod_readiness:.1f}%")
    lines.append(f"  Heatmap monthly: {heatmap}")
    lines.append(f"  Heatmap Mean: {mean_h:.1f}, Std: {std_h:.1f}, Coeff of Var: {cv_h:.2f}")
    lines.append(f"  PRs: opened={gh['prs_opened']}, merged={gh['prs_merged']}, unmerged={gh['prs_closed_unmerged']}, reviewed={gh['prs_reviewed_for_others']}, avg_loc={gh['avg_pr_size_loc']}, avg_merge_h={gh['avg_time_to_merge_hours']}")
    lines.append(f"  Issues: opened={gh['issues_opened']}, closed={gh['issues_closed']}, avg_resp_h={gh['avg_issue_response_time_hours']}")
    lines.append(f"  Growth/Velocity trend: {gh['commit_velocity_trend_pct']}% | Commits/Yr: {commits_per_year:.1f} | Repos/Yr: {repos_per_year:.1f}")
    lines.append(f"  WUE: Total={wue['total_hackathons']}, Won={wue['hackathons_won']}, Podiums={wue['podium_finishes']}, WinRate={wue['win_rate_pct']}%, SubmissionSpeed={wue['submission_speed']}, SubRate={wue['prototype_submission_rate_pct']}%, AvgJudge={wue['avg_judge_score']}, Captains={wue['team_captain_count']}")
    lines.append(f"  WUE Roles: {wue['roles_played']} | Tags: {wue['judge_feedback_tags']} | Themes: {wue['themes_participated']}")
    lines.append("-" * 80)

with open('dev_dump.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))

print("Dumped to dev_dump.txt")
