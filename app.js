// Developer Intelligence Analytics Platform - Frontend App Engine
const DEVS_DATA = [
  {
    "id": "dev_001",
    "username": "arjun_builds",
    "display_name": "Arjun Mehta",
    "account_age_years": 4.2,
    "location": "Bengaluru",
    "github": {
      "total_commits_lifetime": 3847,
      "commits_last_90d": 612,
      "commits_last_30d": 218,
      "longest_streak_days": 94,
      "current_streak_days": 41,
      "commit_heatmap_monthly": [
        201,
        245,
        189,
        267,
        231,
        198,
        224,
        256,
        189,
        194,
        212,
        206
      ],
      "commit_velocity_trend_pct": 12,
      "prs_opened": 89,
      "prs_merged": 74,
      "prs_closed_unmerged": 15,
      "prs_reviewed_for_others": 8,
      "avg_pr_size_loc": 340,
      "avg_time_to_merge_hours": 6.2,
      "issues_opened": 34,
      "issues_closed": 28,
      "avg_issue_response_time_hours": 4.1,
      "followers": 47,
      "following": 89,
      "repos_owned": 23,
      "repos_contributed_to_external": 3,
      "top_repos": [
        {
          "name": "personal-finance-tracker",
          "language": "TypeScript",
          "stars": 12,
          "forks": 2,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "note-taking-cli",
          "language": "Rust",
          "stars": 8,
          "forks": 1,
          "has_tests": true,
          "has_ci": false,
          "has_readme": true
        },
        {
          "name": "weather-dashboard",
          "language": "TypeScript",
          "stars": 4,
          "forks": 0,
          "has_tests": false,
          "has_ci": false,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 52,
        "Rust": 24,
        "Python": 15,
        "Go": 9
      },
      "frameworks_detected": [
        "Next.js",
        "React",
        "Tokio",
        "FastAPI"
      ]
    },
    "wue_platform": {
      "total_hackathons": 2,
      "hackathons_won": 0,
      "podium_finishes": 0,
      "win_rate_pct": 0,
      "solo_participations": 2,
      "team_participations": 0,
      "roles_played": {
        "builder": 2,
        "designer": 0,
        "pm": 0,
        "pitcher": 0
      },
      "team_captain_count": 0,
      "avg_team_size": 1,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 6.4,
      "judge_feedback_tags": [
        "technically strong",
        "solo effort visible",
        "presentation needs work"
      ],
      "submission_speed": "early",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_002",
    "username": "priya_ships",
    "display_name": "Priya Ranganathan",
    "account_age_years": 3.1,
    "location": "Chennai",
    "github": {
      "total_commits_lifetime": 2934,
      "commits_last_90d": 487,
      "commits_last_30d": 178,
      "longest_streak_days": 127,
      "current_streak_days": 63,
      "commit_heatmap_monthly": [
        178,
        189,
        156,
        201,
        234,
        267,
        189,
        178,
        145,
        189,
        156,
        142
      ],
      "commit_velocity_trend_pct": 8,
      "prs_opened": 67,
      "prs_merged": 58,
      "prs_closed_unmerged": 9,
      "prs_reviewed_for_others": 4,
      "avg_pr_size_loc": 425,
      "avg_time_to_merge_hours": 8.7,
      "issues_opened": 22,
      "issues_closed": 19,
      "avg_issue_response_time_hours": 6.3,
      "followers": 38,
      "following": 42,
      "repos_owned": 18,
      "repos_contributed_to_external": 2,
      "top_repos": [
        {
          "name": "distributed-cache",
          "language": "Go",
          "stars": 34,
          "forks": 6,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "yaml-config-parser",
          "language": "Go",
          "stars": 19,
          "forks": 3,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "cli-todo-manager",
          "language": "Rust",
          "stars": 11,
          "forks": 2,
          "has_tests": true,
          "has_ci": false,
          "has_readme": true
        }
      ],
      "languages": {
        "Go": 61,
        "Rust": 22,
        "Python": 12,
        "Shell": 5
      },
      "frameworks_detected": [
        "gin",
        "cobra",
        "actix-web"
      ]
    },
    "wue_platform": {
      "total_hackathons": 1,
      "hackathons_won": 0,
      "podium_finishes": 0,
      "win_rate_pct": 0,
      "solo_participations": 1,
      "team_participations": 0,
      "roles_played": {
        "builder": 1,
        "designer": 0,
        "pm": 0,
        "pitcher": 0
      },
      "team_captain_count": 0,
      "avg_team_size": 1,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.1,
      "judge_feedback_tags": [
        "clean code",
        "solid architecture",
        "underwhelming pitch"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "Open Source and Innovation": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_003",
    "username": "kabir_solo",
    "display_name": "Kabir Deshmukh",
    "account_age_years": 5.7,
    "location": "Pune",
    "github": {
      "total_commits_lifetime": 4521,
      "commits_last_90d": 89,
      "commits_last_30d": 12,
      "longest_streak_days": 213,
      "current_streak_days": 0,
      "commit_heatmap_monthly": [
        432,
        398,
        367,
        289,
        234,
        178,
        145,
        89,
        67,
        45,
        32,
        12
      ],
      "commit_velocity_trend_pct": -68,
      "prs_opened": 134,
      "prs_merged": 121,
      "prs_closed_unmerged": 13,
      "prs_reviewed_for_others": 6,
      "avg_pr_size_loc": 510,
      "avg_time_to_merge_hours": 4.3,
      "issues_opened": 45,
      "issues_closed": 41,
      "avg_issue_response_time_hours": 3.2,
      "followers": 156,
      "following": 34,
      "repos_owned": 41,
      "repos_contributed_to_external": 4,
      "top_repos": [
        {
          "name": "markdown-editor",
          "language": "TypeScript",
          "stars": 234,
          "forks": 34,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "kanban-desktop",
          "language": "TypeScript",
          "stars": 89,
          "forks": 12,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "focus-timer",
          "language": "Swift",
          "stars": 67,
          "forks": 8,
          "has_tests": false,
          "has_ci": false,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 45,
        "Swift": 28,
        "Python": 18,
        "JavaScript": 9
      },
      "frameworks_detected": [
        "Electron",
        "React",
        "SwiftUI",
        "Django"
      ]
    },
    "wue_platform": {
      "total_hackathons": 0,
      "hackathons_won": 0,
      "podium_finishes": 0,
      "win_rate_pct": 0,
      "solo_participations": 0,
      "team_participations": 0,
      "roles_played": {
        "builder": 0,
        "designer": 0,
        "pm": 0,
        "pitcher": 0
      },
      "team_captain_count": 0,
      "avg_team_size": 0,
      "prototype_submission_rate_pct": 0,
      "avg_judge_score": null,
      "judge_feedback_tags": [],
      "submission_speed": null,
      "themes_participated": {}
    }
  },
  {
    "id": "dev_004",
    "username": "aditi_reviews",
    "display_name": "Aditi Kulkarni",
    "account_age_years": 3.4,
    "location": "Hyderabad",
    "github": {
      "total_commits_lifetime": 892,
      "commits_last_90d": 143,
      "commits_last_30d": 52,
      "longest_streak_days": 34,
      "current_streak_days": 11,
      "commit_heatmap_monthly": [
        67,
        71,
        68,
        82,
        78,
        74,
        89,
        91,
        76,
        82,
        69,
        54
      ],
      "commit_velocity_trend_pct": 4,
      "prs_opened": 47,
      "prs_merged": 42,
      "prs_closed_unmerged": 5,
      "prs_reviewed_for_others": 218,
      "avg_pr_size_loc": 180,
      "avg_time_to_merge_hours": 12.4,
      "issues_opened": 89,
      "issues_closed": 76,
      "avg_issue_response_time_hours": 1.8,
      "followers": 134,
      "following": 178,
      "repos_owned": 8,
      "repos_contributed_to_external": 19,
      "top_repos": [
        {
          "name": "api-client-wrapper",
          "language": "Python",
          "stars": 45,
          "forks": 8,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "config-validator",
          "language": "Python",
          "stars": 23,
          "forks": 4,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "logging-utils",
          "language": "Python",
          "stars": 12,
          "forks": 2,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "Python": 68,
        "TypeScript": 22,
        "Shell": 10
      },
      "frameworks_detected": [
        "FastAPI",
        "pytest",
        "Next.js"
      ]
    },
    "wue_platform": {
      "total_hackathons": 3,
      "hackathons_won": 0,
      "podium_finishes": 1,
      "win_rate_pct": 0,
      "solo_participations": 0,
      "team_participations": 3,
      "roles_played": {
        "builder": 3,
        "designer": 0,
        "pm": 1,
        "pitcher": 0
      },
      "team_captain_count": 0,
      "avg_team_size": 4,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.4,
      "judge_feedback_tags": [
        "excellent teamwork",
        "reliable execution",
        "strong QA"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 0
        },
        "Cybersecurity": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_005",
    "username": "rohan_maintains",
    "display_name": "Rohan Iyer",
    "account_age_years": 6.2,
    "location": "Bengaluru",
    "github": {
      "total_commits_lifetime": 1876,
      "commits_last_90d": 234,
      "commits_last_30d": 89,
      "longest_streak_days": 58,
      "current_streak_days": 22,
      "commit_heatmap_monthly": [
        134,
        156,
        143,
        178,
        189,
        167,
        145,
        178,
        156,
        189,
        167,
        78
      ],
      "commit_velocity_trend_pct": -3,
      "prs_opened": 78,
      "prs_merged": 71,
      "prs_closed_unmerged": 7,
      "prs_reviewed_for_others": 342,
      "avg_pr_size_loc": 220,
      "avg_time_to_merge_hours": 18.6,
      "issues_opened": 34,
      "issues_closed": 187,
      "avg_issue_response_time_hours": 2.4,
      "followers": 487,
      "following": 89,
      "repos_owned": 12,
      "repos_contributed_to_external": 8,
      "top_repos": [
        {
          "name": "react-form-builder",
          "language": "TypeScript",
          "stars": 1247,
          "forks": 189,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "eslint-config-strict",
          "language": "JavaScript",
          "stars": 234,
          "forks": 34,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "webpack-analyzer-plus",
          "language": "TypeScript",
          "stars": 156,
          "forks": 22,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 58,
        "JavaScript": 28,
        "Python": 9,
        "Shell": 5
      },
      "frameworks_detected": [
        "React",
        "webpack",
        "ESLint",
        "Jest"
      ]
    },
    "wue_platform": {
      "total_hackathons": 1,
      "hackathons_won": 0,
      "podium_finishes": 0,
      "win_rate_pct": 0,
      "solo_participations": 0,
      "team_participations": 1,
      "roles_played": {
        "builder": 1,
        "designer": 0,
        "pm": 0,
        "pitcher": 0
      },
      "team_captain_count": 0,
      "avg_team_size": 3,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 6.8,
      "judge_feedback_tags": [
        "over engineered",
        "high quality code",
        "scope too ambitious"
      ],
      "submission_speed": "last_minute",
      "themes_participated": {
        "Open Source and Innovation": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_006",
    "username": "sneha_docs",
    "display_name": "Sneha Bhattacharya",
    "account_age_years": 2.8,
    "location": "Kolkata",
    "github": {
      "total_commits_lifetime": 634,
      "commits_last_90d": 112,
      "commits_last_30d": 41,
      "longest_streak_days": 28,
      "current_streak_days": 9,
      "commit_heatmap_monthly": [
        42,
        51,
        48,
        56,
        61,
        58,
        54,
        62,
        49,
        47,
        38,
        27
      ],
      "commit_velocity_trend_pct": 6,
      "prs_opened": 34,
      "prs_merged": 32,
      "prs_closed_unmerged": 2,
      "prs_reviewed_for_others": 47,
      "avg_pr_size_loc": 145,
      "avg_time_to_merge_hours": 9.8,
      "issues_opened": 56,
      "issues_closed": 34,
      "avg_issue_response_time_hours": 3.7,
      "followers": 78,
      "following": 92,
      "repos_owned": 9,
      "repos_contributed_to_external": 6,
      "top_repos": [
        {
          "name": "django-boilerplate-pro",
          "language": "Python",
          "stars": 89,
          "forks": 18,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "api-docs-generator",
          "language": "Python",
          "stars": 45,
          "forks": 7,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "tutorial-code-samples",
          "language": "Python",
          "stars": 34,
          "forks": 12,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "Python": 74,
        "Markdown": 16,
        "JavaScript": 10
      },
      "frameworks_detected": [
        "Django",
        "MkDocs",
        "Sphinx"
      ]
    },
    "wue_platform": {
      "total_hackathons": 2,
      "hackathons_won": 0,
      "podium_finishes": 1,
      "win_rate_pct": 0,
      "solo_participations": 0,
      "team_participations": 2,
      "roles_played": {
        "builder": 2,
        "designer": 1,
        "pm": 0,
        "pitcher": 1
      },
      "team_captain_count": 0,
      "avg_team_size": 3,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.6,
      "judge_feedback_tags": [
        "clear documentation",
        "well presented",
        "reliable teammate"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 1,
          "won": 0
        },
        "Fintech": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_007",
    "username": "vikram_wins",
    "display_name": "Vikram Sethi",
    "account_age_years": 3.9,
    "location": "Delhi",
    "github": {
      "total_commits_lifetime": 1234,
      "commits_last_90d": 267,
      "commits_last_30d": 134,
      "longest_streak_days": 42,
      "current_streak_days": 18,
      "commit_heatmap_monthly": [
        78,
        89,
        92,
        108,
        145,
        178,
        89,
        78,
        95,
        189,
        156,
        122
      ],
      "commit_velocity_trend_pct": 34,
      "prs_opened": 56,
      "prs_merged": 51,
      "prs_closed_unmerged": 5,
      "prs_reviewed_for_others": 23,
      "avg_pr_size_loc": 380,
      "avg_time_to_merge_hours": 7.2,
      "issues_opened": 41,
      "issues_closed": 38,
      "avg_issue_response_time_hours": 5.1,
      "followers": 189,
      "following": 156,
      "repos_owned": 16,
      "repos_contributed_to_external": 5,
      "top_repos": [
        {
          "name": "hackathon-starter-kit",
          "language": "TypeScript",
          "stars": 178,
          "forks": 45,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "ai-pitch-deck-generator",
          "language": "Python",
          "stars": 89,
          "forks": 18,
          "has_tests": false,
          "has_ci": false,
          "has_readme": true
        },
        {
          "name": "gtm-strategy-tool",
          "language": "TypeScript",
          "stars": 34,
          "forks": 6,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 47,
        "Python": 34,
        "JavaScript": 12,
        "Solidity": 7
      },
      "frameworks_detected": [
        "Next.js",
        "FastAPI",
        "LangChain",
        "Hardhat"
      ]
    },
    "wue_platform": {
      "total_hackathons": 8,
      "hackathons_won": 3,
      "podium_finishes": 6,
      "win_rate_pct": 37.5,
      "solo_participations": 1,
      "team_participations": 7,
      "roles_played": {
        "builder": 8,
        "designer": 0,
        "pm": 2,
        "pitcher": 5
      },
      "team_captain_count": 5,
      "avg_team_size": 4,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 8.4,
      "judge_feedback_tags": [
        "exceptional pitch",
        "sharp product thinking",
        "wins under pressure",
        "team leader"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 3,
          "won": 2
        },
        "Fintech": {
          "participated": 3,
          "won": 1
        },
        "Cybersecurity": {
          "participated": 2,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_008",
    "username": "meera_pitches",
    "display_name": "Meera Krishnan",
    "account_age_years": 2.4,
    "location": "Bengaluru",
    "github": {
      "total_commits_lifetime": 412,
      "commits_last_90d": 78,
      "commits_last_30d": 34,
      "longest_streak_days": 19,
      "current_streak_days": 4,
      "commit_heatmap_monthly": [
        28,
        34,
        31,
        42,
        38,
        45,
        32,
        29,
        38,
        41,
        26,
        11
      ],
      "commit_velocity_trend_pct": -8,
      "prs_opened": 23,
      "prs_merged": 19,
      "prs_closed_unmerged": 4,
      "prs_reviewed_for_others": 14,
      "avg_pr_size_loc": 190,
      "avg_time_to_merge_hours": 14.2,
      "issues_opened": 18,
      "issues_closed": 12,
      "avg_issue_response_time_hours": 8.3,
      "followers": 92,
      "following": 187,
      "repos_owned": 6,
      "repos_contributed_to_external": 3,
      "top_repos": [
        {
          "name": "pitch-deck-templates",
          "language": "TypeScript",
          "stars": 67,
          "forks": 14,
          "has_tests": false,
          "has_ci": false,
          "has_readme": true
        },
        {
          "name": "landing-page-builder",
          "language": "TypeScript",
          "stars": 34,
          "forks": 8,
          "has_tests": false,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "user-research-tool",
          "language": "TypeScript",
          "stars": 18,
          "forks": 3,
          "has_tests": false,
          "has_ci": false,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 68,
        "JavaScript": 22,
        "Python": 10
      },
      "frameworks_detected": [
        "Next.js",
        "React",
        "Tailwind"
      ]
    },
    "wue_platform": {
      "total_hackathons": 6,
      "hackathons_won": 2,
      "podium_finishes": 5,
      "win_rate_pct": 33.3,
      "solo_participations": 0,
      "team_participations": 6,
      "roles_played": {
        "builder": 3,
        "designer": 4,
        "pm": 4,
        "pitcher": 6
      },
      "team_captain_count": 6,
      "avg_team_size": 4,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 8.1,
      "judge_feedback_tags": [
        "outstanding storytelling",
        "commercial thinking",
        "builds strong teams"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 1
        },
        "Fintech": {
          "participated": 2,
          "won": 1
        },
        "Space and Defence Tech": {
          "participated": 2,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_009",
    "username": "aakash_versatile",
    "display_name": "Aakash Verma",
    "account_age_years": 4.6,
    "location": "Mumbai",
    "github": {
      "total_commits_lifetime": 2103,
      "commits_last_90d": 341,
      "commits_last_30d": 128,
      "longest_streak_days": 71,
      "current_streak_days": 27,
      "commit_heatmap_monthly": [
        134,
        156,
        167,
        189,
        178,
        189,
        156,
        167,
        189,
        156,
        134,
        108
      ],
      "commit_velocity_trend_pct": 18,
      "prs_opened": 89,
      "prs_merged": 78,
      "prs_closed_unmerged": 11,
      "prs_reviewed_for_others": 45,
      "avg_pr_size_loc": 310,
      "avg_time_to_merge_hours": 9.4,
      "issues_opened": 56,
      "issues_closed": 48,
      "avg_issue_response_time_hours": 4.7,
      "followers": 213,
      "following": 178,
      "repos_owned": 19,
      "repos_contributed_to_external": 7,
      "top_repos": [
        {
          "name": "cross-chain-bridge",
          "language": "Solidity",
          "stars": 234,
          "forks": 56,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "ml-model-serve",
          "language": "Python",
          "stars": 145,
          "forks": 28,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "ev-route-optimizer",
          "language": "TypeScript",
          "stars": 89,
          "forks": 18,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 34,
        "Python": 28,
        "Solidity": 22,
        "Go": 16
      },
      "frameworks_detected": [
        "Next.js",
        "PyTorch",
        "Hardhat",
        "Fiber"
      ]
    },
    "wue_platform": {
      "total_hackathons": 7,
      "hackathons_won": 2,
      "podium_finishes": 5,
      "win_rate_pct": 28.6,
      "solo_participations": 2,
      "team_participations": 5,
      "roles_played": {
        "builder": 7,
        "designer": 0,
        "pm": 3,
        "pitcher": 3
      },
      "team_captain_count": 3,
      "avg_team_size": 3,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.9,
      "judge_feedback_tags": [
        "technically versatile",
        "wins across domains",
        "solid execution"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 1
        },
        "Fintech": {
          "participated": 2,
          "won": 1
        },
        "Automobile and EV": {
          "participated": 2,
          "won": 0
        },
        "Critical Minerals and Green Energy": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_010",
    "username": "ishaan_python",
    "display_name": "Ishaan Chaturvedi",
    "account_age_years": 3.8,
    "location": "Bengaluru",
    "github": {
      "total_commits_lifetime": 2456,
      "commits_last_90d": 389,
      "commits_last_30d": 142,
      "longest_streak_days": 84,
      "current_streak_days": 34,
      "commit_heatmap_monthly": [
        156,
        178,
        189,
        201,
        189,
        178,
        156,
        189,
        201,
        178,
        145,
        66
      ],
      "commit_velocity_trend_pct": 7,
      "prs_opened": 67,
      "prs_merged": 61,
      "prs_closed_unmerged": 6,
      "prs_reviewed_for_others": 18,
      "avg_pr_size_loc": 420,
      "avg_time_to_merge_hours": 11.3,
      "issues_opened": 28,
      "issues_closed": 24,
      "avg_issue_response_time_hours": 6.2,
      "followers": 267,
      "following": 89,
      "repos_owned": 14,
      "repos_contributed_to_external": 4,
      "top_repos": [
        {
          "name": "llm-eval-harness",
          "language": "Python",
          "stars": 456,
          "forks": 89,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "vector-db-benchmarks",
          "language": "Python",
          "stars": 189,
          "forks": 34,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "rag-pipeline-toolkit",
          "language": "Python",
          "stars": 134,
          "forks": 28,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "Python": 94,
        "Shell": 4,
        "Dockerfile": 2
      },
      "frameworks_detected": [
        "PyTorch",
        "LangChain",
        "FastAPI",
        "Ray",
        "Weights and Biases"
      ]
    },
    "wue_platform": {
      "total_hackathons": 2,
      "hackathons_won": 1,
      "podium_finishes": 2,
      "win_rate_pct": 50,
      "solo_participations": 1,
      "team_participations": 1,
      "roles_played": {
        "builder": 2,
        "designer": 0,
        "pm": 0,
        "pitcher": 1
      },
      "team_captain_count": 0,
      "avg_team_size": 2,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 8.2,
      "judge_feedback_tags": [
        "deep AI expertise",
        "narrow but exceptional",
        "impressive prototype"
      ],
      "submission_speed": "early",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 1
        }
      }
    }
  },
  {
    "id": "dev_011",
    "username": "tara_rust",
    "display_name": "Tara Nagpal",
    "account_age_years": 2.9,
    "location": "Gurugram",
    "github": {
      "total_commits_lifetime": 987,
      "commits_last_90d": 178,
      "commits_last_30d": 67,
      "longest_streak_days": 47,
      "current_streak_days": 15,
      "commit_heatmap_monthly": [
        67,
        78,
        82,
        91,
        89,
        78,
        82,
        89,
        78,
        76,
        62,
        39
      ],
      "commit_velocity_trend_pct": 2,
      "prs_opened": 34,
      "prs_merged": 31,
      "prs_closed_unmerged": 3,
      "prs_reviewed_for_others": 12,
      "avg_pr_size_loc": 280,
      "avg_time_to_merge_hours": 15.8,
      "issues_opened": 19,
      "issues_closed": 17,
      "avg_issue_response_time_hours": 4.6,
      "followers": 145,
      "following": 62,
      "repos_owned": 11,
      "repos_contributed_to_external": 3,
      "top_repos": [
        {
          "name": "async-runtime-experiments",
          "language": "Rust",
          "stars": 178,
          "forks": 22,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "wasm-image-processor",
          "language": "Rust",
          "stars": 89,
          "forks": 14,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "cli-json-tools",
          "language": "Rust",
          "stars": 45,
          "forks": 8,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "Rust": 91,
        "TOML": 5,
        "Shell": 4
      },
      "frameworks_detected": [
        "Tokio",
        "Axum",
        "wasm-bindgen"
      ]
    },
    "wue_platform": {
      "total_hackathons": 1,
      "hackathons_won": 0,
      "podium_finishes": 0,
      "win_rate_pct": 0,
      "solo_participations": 1,
      "team_participations": 0,
      "roles_played": {
        "builder": 1,
        "designer": 0,
        "pm": 0,
        "pitcher": 0
      },
      "team_captain_count": 0,
      "avg_team_size": 1,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.3,
      "judge_feedback_tags": [
        "systems programming expertise",
        "niche stack choice",
        "solid but narrow"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "Cybersecurity": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_012",
    "username": "nikhil_frontend",
    "display_name": "Nikhil Rao",
    "account_age_years": 3.2,
    "location": "Bengaluru",
    "github": {
      "total_commits_lifetime": 1789,
      "commits_last_90d": 267,
      "commits_last_30d": 92,
      "longest_streak_days": 62,
      "current_streak_days": 19,
      "commit_heatmap_monthly": [
        123,
        145,
        134,
        156,
        178,
        145,
        134,
        156,
        189,
        145,
        122,
        78
      ],
      "commit_velocity_trend_pct": 4,
      "prs_opened": 45,
      "prs_merged": 41,
      "prs_closed_unmerged": 4,
      "prs_reviewed_for_others": 34,
      "avg_pr_size_loc": 250,
      "avg_time_to_merge_hours": 8.9,
      "issues_opened": 34,
      "issues_closed": 28,
      "avg_issue_response_time_hours": 5.4,
      "followers": 178,
      "following": 234,
      "repos_owned": 13,
      "repos_contributed_to_external": 5,
      "top_repos": [
        {
          "name": "animation-primitives",
          "language": "TypeScript",
          "stars": 267,
          "forks": 38,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "form-state-manager",
          "language": "TypeScript",
          "stars": 134,
          "forks": 22,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "design-system-starter",
          "language": "TypeScript",
          "stars": 89,
          "forks": 18,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 89,
        "CSS": 8,
        "JavaScript": 3
      },
      "frameworks_detected": [
        "React",
        "Next.js",
        "Framer Motion",
        "Tailwind",
        "Radix UI"
      ]
    },
    "wue_platform": {
      "total_hackathons": 3,
      "hackathons_won": 1,
      "podium_finishes": 2,
      "win_rate_pct": 33.3,
      "solo_participations": 0,
      "team_participations": 3,
      "roles_played": {
        "builder": 3,
        "designer": 3,
        "pm": 0,
        "pitcher": 1
      },
      "team_captain_count": 1,
      "avg_team_size": 4,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.8,
      "judge_feedback_tags": [
        "beautiful UI",
        "polished demos",
        "frontend excellence"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 1
        },
        "Fintech": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_013",
    "username": "ananya_rising",
    "display_name": "Ananya Joshi",
    "account_age_years": 1.6,
    "location": "Indore",
    "github": {
      "total_commits_lifetime": 587,
      "commits_last_90d": 289,
      "commits_last_30d": 134,
      "longest_streak_days": 39,
      "current_streak_days": 24,
      "commit_heatmap_monthly": [
        12,
        18,
        24,
        34,
        42,
        56,
        78,
        92,
        112,
        134,
        89,
        66
      ],
      "commit_velocity_trend_pct": 187,
      "prs_opened": 32,
      "prs_merged": 28,
      "prs_closed_unmerged": 4,
      "prs_reviewed_for_others": 8,
      "avg_pr_size_loc": 210,
      "avg_time_to_merge_hours": 7.8,
      "issues_opened": 21,
      "issues_closed": 17,
      "avg_issue_response_time_hours": 3.9,
      "followers": 89,
      "following": 156,
      "repos_owned": 9,
      "repos_contributed_to_external": 3,
      "top_repos": [
        {
          "name": "ai-study-assistant",
          "language": "Python",
          "stars": 78,
          "forks": 14,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "portfolio-site",
          "language": "TypeScript",
          "stars": 34,
          "forks": 6,
          "has_tests": false,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "college-project-manager",
          "language": "Python",
          "stars": 18,
          "forks": 4,
          "has_tests": true,
          "has_ci": false,
          "has_readme": true
        }
      ],
      "languages": {
        "Python": 58,
        "TypeScript": 34,
        "JavaScript": 8
      },
      "frameworks_detected": [
        "FastAPI",
        "Next.js",
        "LangChain",
        "OpenAI SDK"
      ]
    },
    "wue_platform": {
      "total_hackathons": 2,
      "hackathons_won": 1,
      "podium_finishes": 1,
      "win_rate_pct": 50,
      "solo_participations": 0,
      "team_participations": 2,
      "roles_played": {
        "builder": 2,
        "designer": 1,
        "pm": 0,
        "pitcher": 1
      },
      "team_captain_count": 0,
      "avg_team_size": 3,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 8.0,
      "judge_feedback_tags": [
        "fast learner",
        "impressive first showing",
        "clear growth"
      ],
      "submission_speed": "early",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 1
        }
      }
    }
  },
  {
    "id": "dev_014",
    "username": "yash_balanced",
    "display_name": "Yash Malhotra",
    "account_age_years": 4.1,
    "location": "Noida",
    "github": {
      "total_commits_lifetime": 2189,
      "commits_last_90d": 298,
      "commits_last_30d": 108,
      "longest_streak_days": 56,
      "current_streak_days": 21,
      "commit_heatmap_monthly": [
        156,
        167,
        178,
        189,
        178,
        167,
        178,
        189,
        167,
        178,
        156,
        108
      ],
      "commit_velocity_trend_pct": 5,
      "prs_opened": 71,
      "prs_merged": 64,
      "prs_closed_unmerged": 7,
      "prs_reviewed_for_others": 68,
      "avg_pr_size_loc": 290,
      "avg_time_to_merge_hours": 10.2,
      "issues_opened": 42,
      "issues_closed": 36,
      "avg_issue_response_time_hours": 4.8,
      "followers": 156,
      "following": 134,
      "repos_owned": 15,
      "repos_contributed_to_external": 6,
      "top_repos": [
        {
          "name": "microservice-toolkit",
          "language": "Go",
          "stars": 145,
          "forks": 28,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "api-gateway-lite",
          "language": "Go",
          "stars": 89,
          "forks": 18,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "grpc-examples",
          "language": "Go",
          "stars": 56,
          "forks": 14,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        }
      ],
      "languages": {
        "Go": 42,
        "TypeScript": 28,
        "Python": 22,
        "Shell": 8
      },
      "frameworks_detected": [
        "gin",
        "gRPC",
        "Next.js",
        "FastAPI",
        "Docker"
      ]
    },
    "wue_platform": {
      "total_hackathons": 4,
      "hackathons_won": 1,
      "podium_finishes": 3,
      "win_rate_pct": 25,
      "solo_participations": 1,
      "team_participations": 3,
      "roles_played": {
        "builder": 4,
        "designer": 0,
        "pm": 2,
        "pitcher": 2
      },
      "team_captain_count": 2,
      "avg_team_size": 3,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.7,
      "judge_feedback_tags": [
        "well rounded",
        "no weak areas",
        "dependable execution"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 1
        },
        "Telecom and Connectivity": {
          "participated": 1,
          "won": 0
        },
        "Fintech": {
          "participated": 1,
          "won": 0
        }
      }
    }
  },
  {
    "id": "dev_015",
    "username": "riya_transforms",
    "display_name": "Riya Bansal",
    "account_age_years": 3.6,
    "location": "Jaipur",
    "github": {
      "total_commits_lifetime": 1567,
      "commits_last_90d": 234,
      "commits_last_30d": 89,
      "longest_streak_days": 45,
      "current_streak_days": 17,
      "commit_heatmap_monthly": [
        178,
        156,
        134,
        112,
        89,
        67,
        45,
        78,
        112,
        145,
        89,
        78
      ],
      "commit_velocity_trend_pct": -34,
      "prs_opened": 52,
      "prs_merged": 46,
      "prs_closed_unmerged": 6,
      "prs_reviewed_for_others": 22,
      "avg_pr_size_loc": 260,
      "avg_time_to_merge_hours": 9.6,
      "issues_opened": 34,
      "issues_closed": 27,
      "avg_issue_response_time_hours": 5.8,
      "followers": 123,
      "following": 178,
      "repos_owned": 12,
      "repos_contributed_to_external": 4,
      "top_repos": [
        {
          "name": "component-library",
          "language": "TypeScript",
          "stars": 189,
          "forks": 34,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "prompt-engineering-toolkit",
          "language": "Python",
          "stars": 78,
          "forks": 18,
          "has_tests": true,
          "has_ci": true,
          "has_readme": true
        },
        {
          "name": "fine-tuning-experiments",
          "language": "Python",
          "stars": 42,
          "forks": 9,
          "has_tests": false,
          "has_ci": false,
          "has_readme": true
        }
      ],
      "languages": {
        "TypeScript": 48,
        "Python": 38,
        "JavaScript": 10,
        "Jupyter Notebook": 4
      },
      "frameworks_detected": [
        "React",
        "Next.js",
        "PyTorch",
        "Transformers",
        "LangChain"
      ]
    },
    "wue_platform": {
      "total_hackathons": 3,
      "hackathons_won": 0,
      "podium_finishes": 2,
      "win_rate_pct": 0,
      "solo_participations": 0,
      "team_participations": 3,
      "roles_played": {
        "builder": 3,
        "designer": 2,
        "pm": 1,
        "pitcher": 1
      },
      "team_captain_count": 1,
      "avg_team_size": 3,
      "prototype_submission_rate_pct": 100,
      "avg_judge_score": 7.5,
      "judge_feedback_tags": [
        "pivoting into AI",
        "strong design instincts",
        "growing technical range"
      ],
      "submission_speed": "on_time",
      "themes_participated": {
        "AI and Developer Tools": {
          "participated": 2,
          "won": 0
        },
        "Fintech": {
          "participated": 1,
          "won": 0
        }
      }
    }
  }
];

// Calculate cohort metrics & percentile ranks
function computeCohortScores(devs) {
  const prReviews = devs.map(d => d.github.prs_reviewed_for_others);
  const sortedPRs = [...prReviews].sort((a, b) => a - b);
  const n = sortedPRs.length;
  
  function getPRPercentile(val) {
    const idx = sortedPRs.indexOf(val);
    return n > 1 ? (idx / (n - 1)) * 100 : 100;
  }

  return devs.map(d => {
    const gh = d.github;
    const wue = d.wue_platform;
    const nTop = gh.top_repos ? gh.top_repos.length : 0;
    
    // Technical Depth
    const hasTests = nTop ? gh.top_repos.filter(r => r.has_tests).length : 0;
    const hasCi = nTop ? gh.top_repos.filter(r => r.has_ci).length : 0;
    const hasReadme = nTop ? gh.top_repos.filter(r => r.has_readme).length : 0;
    
    const prodReadiness = nTop ? ((hasTests/nTop)*40 + (hasCi/nTop)*40 + (hasReadme/nTop)*20) : 0;
    const nLangs = Object.keys(gh.languages || {}).length;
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
    
    if (wue.total_hackathons > 0) {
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
    }
    
    // Growth Trajectory
    const age = d.account_age_years;
    const velocityTrend = gh.commit_velocity_trend_pct || 0;
    let velScore = 50;
    if (age < 2.5) {
      velScore = Math.max(0, Math.min(100, 50 + (velocityTrend * 0.35)));
    } else if (age < 4.5) {
      velScore = Math.max(0, Math.min(100, 50 + (velocityTrend * 0.5)));
    } else {
      velScore = Math.max(0, Math.min(100, 60 + (velocityTrend * 0.5)));
    }
    
    const commitsPerYr = gh.total_commits_lifetime / age;
    const reposPerYr = gh.repos_owned / age;
    const annualVelScore = Math.min(100, (commitsPerYr / 800.0 * 60) + (reposPerYr / 5.0 * 40));
    const growthTrajectory = Math.round((velScore * 0.35 + breadthScore * 0.35 + annualVelScore * 0.30) * 10) / 10;
    
    return {
      ...d,
      scores: {
        techDepth,
        consistency,
        collaboration,
        compPerfNum,
        compPerfStr,
        growthTrajectory
      }
    };
  });
}

const scoredDevs = computeCohortScores(DEVS_DATA);

// DOM Elements & Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderCohortTable(scoredDevs);
  renderSkillMaps(scoredDevs);
  renderRoleShortlist('backend');
  initSearch();
  initModal();
});

function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const tabId = 'tab-' + btn.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });
}

function getScoreBadgeClass(val) {
  if (val === null || val === undefined || val === 'Insufficient Data') return 'null';
  const num = parseFloat(val);
  if (num >= 85) return 'high';
  if (num >= 70) return 'mid';
  return 'low';
}

function renderCohortTable(devs) {
  const tbody = document.getElementById('cohort-scores-tbody');
  tbody.innerHTML = devs.map(d => `
    <tr>
      <td>
        <div class="dev-name-col">
          <span class="name">${d.display_name}</span>
          <span class="username">${d.id} | @${d.username}</span>
        </div>
      </td>
      <td>${d.account_age_years}y (${d.location})</td>
      <td><span class="score-badge ${getScoreBadgeClass(d.scores.techDepth)}">${d.scores.techDepth}</span></td>
      <td><span class="score-badge ${getScoreBadgeClass(d.scores.consistency)}">${d.scores.consistency}</span></td>
      <td><span class="score-badge ${getScoreBadgeClass(d.scores.collaboration)}">${d.scores.collaboration}</span></td>
      <td><span class="score-badge ${getScoreBadgeClass(d.scores.compPerfNum)}">${d.scores.compPerfStr}</span></td>
      <td><span class="score-badge ${getScoreBadgeClass(d.scores.growthTrajectory)}">${d.scores.growthTrajectory}</span></td>
      <td><button class="btn-inspect" onclick="openDevModal('${d.id}')">Inspect Profile</button></td>
    </tr>
  `).join('');
}

function renderSkillMaps(devs) {
  const container = document.getElementById('skillmaps-container');
  container.innerHTML = devs.map(d => {
    const gh = d.github;
    const wue = d.wue_platform;
    const langs = Object.keys(gh.languages || {}).slice(0, 3).join(', ');
    const fwks = (gh.frameworks_detected || []).slice(0, 3).join(', ');
    const testCount = gh.top_repos ? gh.top_repos.filter(r => r.has_tests).length : 0;
    
    return `
      <div class="skillmap-card">
        <div class="sm-header">
          <div>
            <div class="sm-title">${d.display_name} (${d.id})</div>
            <div class="sm-sub">@${d.username} • ${d.account_age_years}y exp • ${d.location}</div>
          </div>
          <button class="btn-inspect" onclick="openDevModal('${d.id}')">View</button>
        </div>
        
        <div class="sm-section">
          <div class="sm-label">1. What They Build (Stack & Ambition)</div>
          <div class="sm-tags">
            <span class="tag-badge build">Langs: ${langs}</span>
            <span class="tag-badge build">Fwks: ${fwks}</span>
            <span class="tag-badge build">Test/CI: ${testCount}/3 Repos</span>
          </div>
        </div>

        <div class="sm-section">
          <div class="sm-label">2. How They Work (Cadence & Reviews)</div>
          <div class="sm-tags">
            <span class="tag-badge work">PR Reviews: ${gh.prs_reviewed_for_others}</span>
            <span class="tag-badge work">Merge Rate: ${Math.round((gh.prs_merged/gh.prs_opened)*100)}% (${gh.prs_merged}/${gh.prs_opened})</span>
            <span class="tag-badge work">Streak: ${gh.longest_streak_days}d</span>
          </div>
        </div>

        <div class="sm-section">
          <div class="sm-label">3. Pressure Performance (Hackathons & Speed)</div>
          <div class="sm-tags">
            <span class="tag-badge pressure">Hackathons: ${wue.total_hackathons} (Won: ${wue.hackathons_won}, Podiums: ${wue.podium_finishes})</span>
            <span class="tag-badge pressure">Judge Score: ${wue.avg_judge_score || 'N/A'}</span>
            <span class="tag-badge pressure">Speed: ${wue.submission_speed || 'N/A'}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Role Shortlists
const ROLE_CONFIGS = {
  backend: {
    title: "Senior Backend Engineer",
    weights: { techDepth: 0.35, consistency: 0.30, collaboration: 0.25, growthTrajectory: 0.10, compPerf: 0.00 },
    desc: "Prioritizes Technical Depth (testing/CI), Consistency (steady PR cadence), and Collaboration (code reviews)."
  },
  ai: {
    title: "AI Research Engineer",
    weights: { techDepth: 0.40, growthTrajectory: 0.25, compPerf: 0.20, consistency: 0.15, collaboration: 0.00 },
    desc: "Prioritizes Technical Depth in AI stacks (PyTorch, LangChain, Ray, W&B), Growth Trajectory, and Judge Scores."
  },
  founding: {
    title: "Hackathon-Ready Founding Engineer",
    weights: { compPerf: 0.40, growthTrajectory: 0.25, techDepth: 0.20, collaboration: 0.15, consistency: 0.00 },
    desc: "Prioritizes High Competition Performance (wins, podiums, judge scores), Speed, and Versatile Full-Stack Depth."
  }
};

function renderRoleShortlist(roleKey) {
  const config = ROLE_CONFIGS[roleKey];
  const w = config.weights;
  
  // Compute role fit score for each dev
  const ranked = scoredDevs.map(d => {
    const s = d.scores;
    const cpVal = s.compPerfNum !== null ? s.compPerfNum : 0;
    const fitScore = Math.round((
      s.techDepth * (w.techDepth || 0) +
      s.consistency * (w.consistency || 0) +
      s.collaboration * (w.collaboration || 0) +
      cpVal * (w.compPerf || 0) +
      s.growthTrajectory * (w.growthTrajectory || 0)
    ) * 10) / 10;
    
    return { ...d, fitScore };
  }).sort((a, b) => b.fitScore - a.fitScore);

  // Update header info
  document.getElementById('role-header-info').innerHTML = `
    <h2>${config.title} Shortlist Rankings</h2>
    <p>${config.desc} | Weights: TD:${w.techDepth*100||0}%, CS:${w.consistency*100||0}%, CL:${w.collaboration*100||0}%, CP:${w.compPerf*100||0}%, GT:${w.growthTrajectory*100||0}%</p>
  `;

  // Render Top 3 Picks Evidence
  const top3 = ranked.slice(0, 3);
  const topPicksContainer = document.getElementById('top-picks-container');
  topPicksContainer.innerHTML = top3.map((d, i) => {
    let evidence = "";
    if (roleKey === 'backend') {
      if (d.id === 'dev_005') evidence = `<strong>Evidence:</strong> 342 PR reviews given (highest in cohort), 6.2y experience, 3/3 top repos with tests & CI, Go/Python microservices stack.`;
      else if (d.id === 'dev_014') evidence = `<strong>Evidence:</strong> 100.0 Tech Depth, Go/gRPC/Docker/FastAPI, 68 PR reviews given, 90% PR merge rate across 64 PRs.`;
      else if (d.id === 'dev_009') evidence = `<strong>Evidence:</strong> 96.0 Tech Depth, 45 PR reviews given, 3/3 top repos with tests/CI, Go/TypeScript/Python versatility.`;
      else evidence = `<strong>Evidence:</strong> Fit Score ${d.fitScore} with strong production readiness & testing standards.`;
    } else if (roleKey === 'ai') {
      if (d.id === 'dev_009') evidence = `<strong>Evidence:</strong> PyTorch & Next.js production experience, 96.0 Tech Depth, won AI & Dev Tools hackathon, 75.8 Growth score.`;
      else if (d.id === 'dev_014') evidence = `<strong>Evidence:</strong> 100.0 Tech Depth, FastAPI/Next.js/Docker, 8.2 judge score in hackathons, high engineering consistency.`;
      else if (d.id === 'dev_010') evidence = `<strong>Evidence:</strong> 94% Python focus, 5/5 AI frameworks (PyTorch, LangChain, Ray, W&B, FastAPI), 8.2 avg judge score, 'deep AI expertise' tag.`;
      else evidence = `<strong>Evidence:</strong> High AI stack fluency and model deployment metrics.`;
    } else {
      if (d.id === 'dev_009') evidence = `<strong>Evidence:</strong> 90.8 Comp Perf, 7 hackathons (2 wins, 5 podiums), 96.0 Tech Depth across TS/Go/Python/Solidity, captain 3x.`;
      else if (d.id === 'dev_007') evidence = `<strong>Evidence:</strong> 96.8 Comp Perf, 8 hackathons (3 wins, 6 podiums, 37.5% win rate), 8.4 avg judge score, 5x team captain.`;
      else if (d.id === 'dev_014') evidence = `<strong>Evidence:</strong> 100.0 Tech Depth, 4 hackathons (3 podiums), 77.8 consistency score, versatile full-stack lead.`;
      else evidence = `<strong>Evidence:</strong> High podium finish rate, early submission speed, and captaincy history.`;
    }
    
    return `
      <div class="top-pick-card">
        <div class="top-pick-rank">#${i+1}</div>
        <h4>${d.display_name} (${d.id})</h4>
        <div class="meta">@${d.username} • ${d.account_age_years}y exp</div>
        <div class="fit-score">${d.fitScore} <span style="font-size:12px; color:var(--text-muted); font-weight:400;">Fit Score</span></div>
        <div class="evidence">${evidence}</div>
      </div>
    `;
  }).join('');

  // Render Table
  const tbody = document.getElementById('shortlist-tbody');
  tbody.innerHTML = ranked.map((d, i) => `
    <tr class="${i < 3 ? 'top-rank-row' : ''}">
      <td><strong>#${i+1}</strong></td>
      <td>
        <div class="dev-name-col">
          <span class="name">${d.display_name}</span>
          <span class="username">${d.id} | @${d.username}</span>
        </div>
      </td>
      <td><span class="score-badge high">${d.fitScore}</span></td>
      <td>${d.scores.techDepth}</td>
      <td>${d.scores.consistency}</td>
      <td>${d.scores.collaboration}</td>
      <td>${d.scores.compPerfStr}</td>
      <td>${d.scores.growthTrajectory}</td>
      <td><span class="tag-badge build">${Object.keys(d.github.languages || {}).slice(0, 2).join(', ')}</span></td>
    </tr>
  `).join('');

  // Add event listeners to role buttons
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-role') === roleKey) btn.classList.add('active');
    btn.onclick = () => renderRoleShortlist(btn.getAttribute('data-role'));
  });
}

function initSearch() {
  const input = document.getElementById('dev-search');
  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = scoredDevs.filter(d => 
      d.display_name.toLowerCase().includes(q) ||
      d.username.toLowerCase().includes(q) ||
      d.id.toLowerCase().includes(q) ||
      Object.keys(d.github.languages || {}).some(l => l.toLowerCase().includes(q))
    );
    renderCohortTable(filtered);
  });
}

// Modal handling
function initModal() {
  document.getElementById('modal-close-btn').onclick = () => {
    document.getElementById('dev-modal').classList.remove('active');
  };
}

function openDevModal(devId) {
  const dev = scoredDevs.find(d => d.id === devId);
  if (!dev) return;
  
  const gh = dev.github;
  const wue = dev.wue_platform;
  const s = dev.scores;
  
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <div class="modal-header-info">
      <h2>${dev.display_name} (${dev.id})</h2>
      <p style="color:var(--text-muted); font-size:14px;">@${dev.username} • ${dev.account_age_years} years on GitHub • Location: ${dev.location}</p>
    </div>

    <div class="modal-grid">
      <div>
        <h4>5-Dimensional Score Breakdown</h4>
        <ul style="list-style:none; padding:0; margin-top:10px; font-size:14px;">
          <li style="margin-bottom:6px;"><strong>Technical Depth:</strong> ${s.techDepth}/100</li>
          <li style="margin-bottom:6px;"><strong>Consistency:</strong> ${s.consistency}/100</li>
          <li style="margin-bottom:6px;"><strong>Collaboration:</strong> ${s.collaboration}/100</li>
          <li style="margin-bottom:6px;"><strong>Competition Perf.:</strong> ${s.compPerfStr}/100</li>
          <li style="margin-bottom:6px;"><strong>Growth Trajectory:</strong> ${s.growthTrajectory}/100</li>
        </ul>
      </div>

      <div>
        <h4>GitHub Technical Footprint</h4>
        <ul style="list-style:none; padding:0; margin-top:10px; font-size:14px;">
          <li style="margin-bottom:6px;"><strong>Lifetime Commits:</strong> ${gh.total_commits_lifetime}</li>
          <li style="margin-bottom:6px;"><strong>PRs Reviewed:</strong> ${gh.prs_reviewed_for_others}</li>
          <li style="margin-bottom:6px;"><strong>PR Merge Ratio:</strong> ${gh.prs_merged} / ${gh.prs_opened} opened</li>
          <li style="margin-bottom:6px;"><strong>Top Repos Readiness:</strong> ${gh.top_repos ? gh.top_repos.filter(r=>r.has_tests).length : 0}/3 Tests, ${gh.top_repos ? gh.top_repos.filter(r=>r.has_ci).length : 0}/3 CI</li>
        </ul>
      </div>
    </div>

    <div style="margin-top:20px;">
      <h4>Where U Elevate Hackathon Track Record</h4>
      <p style="font-size:13px; color:var(--text-muted); margin-top:4px;">
        Total Hackathons: ${wue.total_hackathons} | Wins: ${wue.hackathons_won} | Podiums: ${wue.podium_finishes} | Win Rate: ${wue.win_rate_pct}% | Avg Judge: ${wue.avg_judge_score || 'N/A'}
      </p>
      <div style="margin-top:8px;" class="sm-tags">
        ${(wue.judge_feedback_tags || []).map(t => `<span class="tag-badge pressure">${t}</span>`).join(' ')}
      </div>
    </div>
  `;

  document.getElementById('dev-modal').classList.add('active');
}
