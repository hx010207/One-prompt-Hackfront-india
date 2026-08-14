import json
from score_cohort import results, devs

# Define role weights
# Role 1: Senior Backend Engineer
# Focus: Production readiness, testing, CI, long-term steady commits, code reviews, collaboration
weights_backend = {
    'tech_depth': 0.35,
    'consistency': 0.30,
    'collaboration': 0.25,
    'growth_trajectory': 0.10,
    'comp_perf': 0.00  # Competition performance less relevant for core backend architecture
}

# Role 2: AI Research Engineer
# Focus: Deep AI stack (PyTorch, LangChain, Transformers, Ray, W&B), Technical depth in AI, Growth trajectory, Judge score on AI hackathons
weights_ai = {
    'tech_depth': 0.40,
    'growth_trajectory': 0.25,
    'comp_perf': 0.20,  # Uses raw comp_perf_num or 0 if None
    'consistency': 0.15,
    'collaboration': 0.00
}

# Role 3: Hackathon-Ready Founding Engineer
# Focus: Competition performance (wins/podiums/speed/captaincy), Growth trajectory (velocity/ambition), Technical depth (stack breadth), Collaboration
weights_founding = {
    'comp_perf': 0.40,
    'growth_trajectory': 0.25,
    'tech_depth': 0.20,
    'collaboration': 0.15,
    'consistency': 0.00
}

def rank_role(role_name, weights):
    ranked = []
    for r in results:
        dev_id = r['id']
        dev_data = next(d for d in devs if d['id'] == dev_id)
        
        # Handle comp_perf for dev_003 (Kabir) if comp_perf has weight
        cp_val = r['comp_perf_num']
        if cp_val is None:
            # Insufficient data: for role ranking, treat comp_perf component as 0 or state disqualification/penalty
            # Prompt rule: "state how that affects their shortlist eligibility for competition-heavy roles"
            cp_val = 0.0
            
        score = (
            r['tech_depth'] * weights.get('tech_depth', 0) +
            r['consistency'] * weights.get('consistency', 0) +
            r['collaboration'] * weights.get('collaboration', 0) +
            cp_val * weights.get('comp_perf', 0) +
            r['growth_trajectory'] * weights.get('growth_trajectory', 0)
        )
        score = round(score, 1)
        ranked.append((score, r, dev_data))
        
    ranked.sort(key=lambda x: x[0], reverse=True)
    print(f"\n==================== {role_name.upper()} RANKINGS ====================")
    print(f"Weights: {weights}")
    print("-" * 65)
    for rank, (score, r, dev_data) in enumerate(ranked, 1):
        cp_disp = f"{r['comp_perf']}" if r['comp_perf'] is not None else "Insuf. Data"
        print(f"Rank {rank:2d} | Score: {score:5.1f} | [{r['id']}] {r['name']:<20} | TD:{r['tech_depth']:4.1f} CS:{r['consistency']:4.1f} CL:{r['collaboration']:4.1f} CP:{cp_disp:<10} GT:{r['growth_trajectory']:4.1f}")
    return ranked

backend_rank = rank_role("Senior Backend Engineer", weights_backend)
ai_rank = rank_role("AI Research Engineer", weights_ai)
founding_rank = rank_role("Hackathon-Ready Founding Engineer", weights_founding)

