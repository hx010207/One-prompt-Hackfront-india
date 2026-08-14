import json

DATASET_PATH = r'C:\Users\workh\OneDrive\Desktop\Downloads\quest01_dataset.json'

with open(DATASET_PATH, 'r', encoding='utf-8') as f:
    raw = json.load(f)

devs = raw['developers']

print("=== DEVS WITH AI FRAMEWORKS ===")
for d in devs:
    gh = d['github']
    wue = d['wue_platform']
    fwks = gh.get('frameworks_detected', [])
    ai_fwks = [f for f in fwks if f in ['PyTorch', 'Transformers', 'LangChain', 'Ray', 'Weights and Biases', 'OpenAI SDK']]
    if ai_fwks:
        print(f"[{d['id']}] {d['display_name']} ({d['username']}) - AI Fwks: {ai_fwks} | Python: {gh['languages'].get('Python', 0)}% | WUE Tags: {wue['judge_feedback_tags']}")

print("\n=== DEVS WITH BACKEND FOCUS (Go / Rust / Python API / Docker / gRPC) ===")
for d in devs:
    gh = d['github']
    fwks = gh.get('frameworks_detected', [])
    langs = gh.get('languages', {})
    if 'Go' in langs or 'Rust' in langs or 'FastAPI' in fwks or 'gin' in fwks or 'gRPC' in fwks:
        print(f"[{d['id']}] {d['display_name']} - Langs: {langs} | Fwks: {fwks} | PR Rev: {gh['prs_reviewed_for_others']} | Tests: {sum(1 for r in gh['top_repos'] if r.get('has_tests'))}/3")

print("\n=== HACKATHON SUPERSTARS ===")
for d in devs:
    wue = d['wue_platform']
    if wue['podium_finishes'] > 0 or wue['hackathons_won'] > 0:
        print(f"[{d['id']}] {d['display_name']} - Hackathons: {wue['total_hackathons']} | Won: {wue['hackathons_won']} | Podiums: {wue['podium_finishes']} | WinRate: {wue['win_rate_pct']}% | Judge: {wue['avg_judge_score']} | Captain: {wue['team_captain_count']} | Roles: {wue['roles_played']}")

