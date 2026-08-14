import json

DATASET_PATH = r'C:\Users\workh\OneDrive\Desktop\Downloads\quest01_dataset.json'

with open(DATASET_PATH, 'r', encoding='utf-8') as f:
    raw = json.load(f)

devs = raw['developers']

print("=== DEVELOPER OVERVIEW ===")
for d in devs:
    gh = d['github']
    wue = d['wue_platform']
    print(f"ID: {d['id']} | User: {d['username']} | Name: {d['display_name']} | Age: {d['account_age_years']}y")
    print(f"   GH: commits_lifetime={gh['total_commits_lifetime']}, 90d={gh['commits_last_90d']}, PRs_rev={gh['prs_reviewed_for_others']}, repos={gh['repos_owned']}, langs={len(gh['languages'])}, fwks={len(gh['frameworks_detected'])}")
    print(f"   WUE: total_hack={wue['total_hackathons']}, won={wue['hackathons_won']}, podiums={wue['podium_finishes']}, win_rate={wue['win_rate_pct']}%, avg_judge={wue['avg_judge_score']}")

