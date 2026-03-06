const uiData = {
  "CAMP-3001": {
    "opportunity_id": "CAMP-3001",
    "account_summary": {
      "customer_id": "ADV-4001",
      "customer_name": "Ford Motor Co.",
      "region": "US"
    },
    "baseline_economics": {
      "total_revenue": 3635000,
      "total_cost": 2362750,
      "gross_margin_pct": 0.35
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3001",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 3453250,
        "total_cost": 2362750,
        "gross_margin_pct": 0.316,
        "instrument_discount_pct": 0.26,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": true,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 26,
          "Max": 22,
          "Discovery+": 20,
          "HGTV": 18,
          "FoodNetwork": 14
        },
        "impressions_m": 5.4,
        "effective_cpm": 26.9
      },
      {
        "opportunity_id": "CAMP-3001",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 4071200,
        "total_cost": 2362750,
        "gross_margin_pct": 0.42,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 45,
          "Discovery+": 35,
          "HGTV": 20
        },
        "impressions_m": 4.6,
        "effective_cpm": 37.4
      },
      {
        "opportunity_id": "CAMP-3001",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 3562300,
        "total_cost": 2480888,
        "gross_margin_pct": 0.304,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": true,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 40,
          "HGTV": 34,
          "FoodNetwork": 26
        },
        "impressions_m": 4.1,
        "effective_cpm": 31.1
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3001",
      "recommended_scenario": "C",
      "rationale": "Scenario C is selected because unresolved RED governance flags prevent immediate activation of high-yield inventory. Compliance-safe routing preserves launch viability while remediation is completed.",
      "escalation_required": true,
      "expected_margin": 0.304
    },
    "issues_summary": [
      {
        "issue_id": "5bdecbf3-6b06-46c7-8806-4a48d3f6cbe2",
        "severity": "RED",
        "opportunity_id": "CAMP-3001",
        "customer_id": "ADV-4001",
        "source_table": "inventory_capacity",
        "rule_id": "R_SCTE35_NOT_CONFIGURED",
        "field": "scte35_configured",
        "current_value": "False",
        "expected_value": "True",
        "description": "SCTE-35 ad break signals not configured for live sports feed",
        "recommended_action": "Configure SCTE-35 markers before campaign flight start"
      },
      {
        "issue_id": "950a197a-bb19-4dc6-b8cf-295d77a354f7",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3001",
        "customer_id": "ADV-4001",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "0990e8b1-0bd7-4e47-95b0-688b58ef211c",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3001",
        "customer_id": "ADV-4001",
        "source_table": "ad_campaigns",
        "rule_id": "R_LOW_OLLI_MATCH",
        "field": "olli_match_rate",
        "current_value": "37%",
        "expected_value": ">=40%",
        "description": "Olli audience graph match rate is below operational threshold",
        "recommended_action": "Expand segment with Discovery+ behavioral nodes to improve match quality"
      },
      {
        "issue_id": "14964384-0856-4ce3-8f02-a0fb7230e2f8",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3001",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario C for Ford Motor Co. in US. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario C yields 30.4% margin on $3.56M campaign revenue. Includes 1 RED and 2 AMBER governance findings requiring remediation before go-live. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.316,
        "requires_cfo": true,
        "tender_flag": false,
        "lifetime_profit": 3453250
      },
      {
        "scenario": "B",
        "margin": 0.42,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4071200
      },
      {
        "scenario": "C",
        "margin": 0.304,
        "requires_cfo": true,
        "tender_flag": false,
        "lifetime_profit": 3562300
      }
    ],
    "issue_summary_counts": {
      "RED": 1,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Medium",
      "margin_risk": "High",
      "compliance_risk": "High"
    },
    "audit_refs": [
      "27372dd8-91d8-4446-b6f9-f2be6d9b5c52",
      "339d4a20-c8ae-4552-a118-c8eb9152a832",
      "ca7323c3-b6e4-4276-b2ee-a039c9f073ea"
    ],
    "confidence_score": 0.48,
    "dead_air_risk": {
      "affected_platform": "CNN",
      "event": "Live Sports Window 1",
      "estimated_breaks_per_game": 19,
      "avg_revenue_per_break": 167000,
      "games_in_flight": 6,
      "total_exposure": 19038000
    }
  },
  "CAMP-3002": {
    "opportunity_id": "CAMP-3002",
    "account_summary": {
      "customer_id": "ADV-4002",
      "customer_name": "Nike",
      "region": "UK"
    },
    "baseline_economics": {
      "total_revenue": 3570000,
      "total_cost": 2106300,
      "gross_margin_pct": 0.41
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3002",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 3391500,
        "total_cost": 2106300,
        "gross_margin_pct": 0.379,
        "instrument_discount_pct": 0.28,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 26,
          "Discovery+": 22,
          "HGTV": 20,
          "FoodNetwork": 18,
          "TLC": 14
        },
        "impressions_m": 5.8,
        "effective_cpm": 27.8
      },
      {
        "opportunity_id": "CAMP-3002",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 3998400,
        "total_cost": 2106300,
        "gross_margin_pct": 0.473,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 45,
          "HGTV": 35,
          "FoodNetwork": 20
        },
        "impressions_m": 4.9,
        "effective_cpm": 38.8
      },
      {
        "opportunity_id": "CAMP-3002",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 3498600,
        "total_cost": 2211615,
        "gross_margin_pct": 0.368,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 40,
          "FoodNetwork": 34,
          "TLC": 26
        },
        "impressions_m": 4.4,
        "effective_cpm": 32.2
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3002",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.473
    },
    "issues_summary": [
      {
        "issue_id": "15094b23-5716-44d0-bba5-62fd79d06d53",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3002",
        "customer_id": "ADV-4002",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "4302a5a7-9c08-408f-a97e-5a09236f9789",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3002",
        "customer_id": "ADV-4002",
        "source_table": "ad_campaigns",
        "rule_id": "R_LOW_OLLI_MATCH",
        "field": "olli_match_rate",
        "current_value": "37%",
        "expected_value": ">=40%",
        "description": "Olli audience graph match rate is below operational threshold",
        "recommended_action": "Expand segment with Discovery+ behavioral nodes to improve match quality"
      },
      {
        "issue_id": "08277d65-8144-4289-8c0b-cab65a0dfdd3",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3002",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Nike in UK. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 47.3% margin on $4.0M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.379,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3391500
      },
      {
        "scenario": "B",
        "margin": 0.473,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3998400
      },
      {
        "scenario": "C",
        "margin": 0.368,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3498600
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "460ca4f6-25a9-45f2-8d7f-b44f99800f2f",
      "68bad141-f514-4c90-8f89-f1f7a0a66189"
    ],
    "confidence_score": 0.72
  },
  "CAMP-3003": {
    "opportunity_id": "CAMP-3003",
    "account_summary": {
      "customer_id": "ADV-4003",
      "customer_name": "Coca-Cola",
      "region": "Germany"
    },
    "baseline_economics": {
      "total_revenue": 3755000,
      "total_cost": 2177900,
      "gross_margin_pct": 0.42
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3003",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 3567250,
        "total_cost": 2177900,
        "gross_margin_pct": 0.389,
        "instrument_discount_pct": 0.3,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 26,
          "HGTV": 22,
          "FoodNetwork": 20,
          "TLC": 18,
          "BleacherReport": 14
        },
        "impressions_m": 6.2,
        "effective_cpm": 28.7
      },
      {
        "opportunity_id": "CAMP-3003",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 4205600,
        "total_cost": 2177900,
        "gross_margin_pct": 0.482,
        "instrument_discount_pct": 0.13,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 45,
          "FoodNetwork": 35,
          "TLC": 20
        },
        "impressions_m": 5.2,
        "effective_cpm": 40.2
      },
      {
        "opportunity_id": "CAMP-3003",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 3679900,
        "total_cost": 2286795,
        "gross_margin_pct": 0.379,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "FoodNetwork": 40,
          "TLC": 34,
          "BleacherReport": 26
        },
        "impressions_m": 4.7,
        "effective_cpm": 33.3
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3003",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.482
    },
    "issues_summary": [
      {
        "issue_id": "20d844b5-4cfa-4b50-9815-e8920375b60c",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3003",
        "customer_id": "ADV-4003",
        "source_table": "delivery_incidents",
        "rule_id": "R_FREQUENCY_CAP_RISK",
        "field": "frequency_cap",
        "current_value": "7/day",
        "expected_value": "<=5/day",
        "description": "Historical frequency cap breaches detected for this advertiser",
        "recommended_action": "Lower cap and enforce pacing controls in StreamX before launch"
      },
      {
        "issue_id": "e6b51670-575b-425f-8f92-a3707bd842c1",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3003",
        "customer_id": "ADV-4003",
        "source_table": "rate_cards",
        "rule_id": "R_CURRENCY_MISMATCH",
        "field": "currency",
        "current_value": "EUR",
        "expected_value": "USD",
        "description": "Campaign currency does not match selected rate card currency",
        "recommended_action": "Normalize booking currency with NEO rate card before approval"
      },
      {
        "issue_id": "93e1ceaa-46f6-40ab-ac51-dc98adbb9e46",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3003",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Coca-Cola in Germany. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 48.2% margin on $4.21M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.389,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3567250
      },
      {
        "scenario": "B",
        "margin": 0.482,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4205600
      },
      {
        "scenario": "C",
        "margin": 0.379,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3679900
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "b413570d-7623-41d0-bd37-1e3df3f6635d",
      "8973ef66-9024-4874-8024-305e6a038ea3"
    ],
    "confidence_score": 0.74
  },
  "CAMP-3004": {
    "opportunity_id": "CAMP-3004",
    "account_summary": {
      "customer_id": "ADV-4004",
      "customer_name": "Procter & Gamble",
      "region": "France"
    },
    "baseline_economics": {
      "total_revenue": 3940000,
      "total_cost": 2403400,
      "gross_margin_pct": 0.39
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3004",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 3743000,
        "total_cost": 2403400,
        "gross_margin_pct": 0.358,
        "instrument_discount_pct": 0.24,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 26,
          "FoodNetwork": 22,
          "TLC": 20,
          "BleacherReport": 18,
          "TNT": 14
        },
        "impressions_m": 6.6,
        "effective_cpm": 29.6
      },
      {
        "opportunity_id": "CAMP-3004",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 4412800,
        "total_cost": 2403400,
        "gross_margin_pct": 0.455,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 45,
          "TLC": 35,
          "BleacherReport": 20
        },
        "impressions_m": 5.5,
        "effective_cpm": 41.6
      },
      {
        "opportunity_id": "CAMP-3004",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 3861200,
        "total_cost": 2523570,
        "gross_margin_pct": 0.346,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TLC": 40,
          "BleacherReport": 34,
          "TNT": 26
        },
        "impressions_m": 5,
        "effective_cpm": 34.4
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3004",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.455
    },
    "issues_summary": [
      {
        "issue_id": "ee12fd11-cff8-4534-a9b9-acd447192d7e",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3004",
        "customer_id": "ADV-4004",
        "source_table": "rate_cards",
        "rule_id": "R_DEPRECATED_INVENTORY",
        "field": "status",
        "current_value": "Deprecated",
        "expected_value": "Active",
        "description": "Campaign references deprecated inventory segment",
        "recommended_action": "Map to currently sellable premium inventory package"
      },
      {
        "issue_id": "9daa84b6-60ca-46de-9ab8-7ec41ee7a529",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3004",
        "customer_id": "ADV-4004",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "1dca0ef0-9b3b-4949-a73d-28e4f9f095d9",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3004",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Procter & Gamble in France. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 45.5% margin on $4.41M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.358,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3743000
      },
      {
        "scenario": "B",
        "margin": 0.455,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4412800
      },
      {
        "scenario": "C",
        "margin": 0.346,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 3861200
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "b93ee4e3-815a-4851-9a2a-b381f444a5e7",
      "35f16ec9-861d-44b4-9680-ea19b40d5f80"
    ],
    "confidence_score": 0.77
  },
  "CAMP-3005": {
    "opportunity_id": "CAMP-3005",
    "account_summary": {
      "customer_id": "ADV-4005",
      "customer_name": "Geico",
      "region": "MENA"
    },
    "baseline_economics": {
      "total_revenue": 4125000,
      "total_cost": 2475000,
      "gross_margin_pct": 0.4
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3005",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 3918750,
        "total_cost": 2475000,
        "gross_margin_pct": 0.368,
        "instrument_discount_pct": 0.26,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": true,
        "platform_mix": {
          "FoodNetwork": 26,
          "TLC": 22,
          "BleacherReport": 20,
          "TNT": 18,
          "CNN": 14
        },
        "impressions_m": 7,
        "effective_cpm": 30.5
      },
      {
        "opportunity_id": "CAMP-3005",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 4620000,
        "total_cost": 2475000,
        "gross_margin_pct": 0.464,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "FoodNetwork": 45,
          "BleacherReport": 35,
          "TNT": 20
        },
        "impressions_m": 5.8,
        "effective_cpm": 43
      },
      {
        "opportunity_id": "CAMP-3005",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 4042500,
        "total_cost": 2598750,
        "gross_margin_pct": 0.357,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "BleacherReport": 40,
          "TNT": 34,
          "CNN": 26
        },
        "impressions_m": 3.8,
        "effective_cpm": 35.5
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3005",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.464
    },
    "issues_summary": [
      {
        "issue_id": "6d568258-bdcf-4d07-8aa2-ec320f1cf933",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3005",
        "customer_id": "ADV-4005",
        "source_table": "ad_campaigns",
        "rule_id": "R_LOW_OLLI_MATCH",
        "field": "olli_match_rate",
        "current_value": "37%",
        "expected_value": ">=40%",
        "description": "Olli audience graph match rate is below operational threshold",
        "recommended_action": "Expand segment with Discovery+ behavioral nodes to improve match quality"
      },
      {
        "issue_id": "f5119153-9350-46cf-b9f5-fd9b5bbb5995",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3005",
        "customer_id": "ADV-4005",
        "source_table": "delivery_incidents",
        "rule_id": "R_FREQUENCY_CAP_RISK",
        "field": "frequency_cap",
        "current_value": "7/day",
        "expected_value": "<=5/day",
        "description": "Historical frequency cap breaches detected for this advertiser",
        "recommended_action": "Lower cap and enforce pacing controls in StreamX before launch"
      },
      {
        "issue_id": "d9f9fe6a-6e92-41e1-b219-00c626c77643",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3005",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Geico in MENA. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 46.4% margin on $4.62M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.368,
        "requires_cfo": false,
        "tender_flag": true,
        "lifetime_profit": 3918750
      },
      {
        "scenario": "B",
        "margin": 0.464,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4620000
      },
      {
        "scenario": "C",
        "margin": 0.357,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4042500
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "07b0e6bd-3fa3-4c86-a6ce-466854aee1cf",
      "62cb21bb-7925-412e-b5da-60ec2036ed11"
    ],
    "confidence_score": 0.79,
    "frequency_violation": {
      "advertiser": "Geico",
      "viewer_id": "OLLI-HH-8829471",
      "ad_creative": "Geico Gecko 30s Q2",
      "exposures": [
        {
          "time": "8:02 PM",
          "platform": "TNT",
          "type": "Linear 30s"
        },
        {
          "time": "8:14 PM",
          "platform": "Max",
          "type": "Streaming Mid-Roll"
        },
        {
          "time": "8:31 PM",
          "platform": "TNT",
          "type": "Linear 30s"
        },
        {
          "time": "8:47 PM",
          "platform": "Discovery+",
          "type": "Pre-Roll"
        }
      ],
      "frequency_cap": "2x/hour",
      "breach_count": 2
    }
  },
  "CAMP-3006": {
    "opportunity_id": "CAMP-3006",
    "account_summary": {
      "customer_id": "ADV-4006",
      "customer_name": "Samsung",
      "region": "Canada"
    },
    "baseline_economics": {
      "total_revenue": 4430000,
      "total_cost": 2436500,
      "gross_margin_pct": 0.45
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3006",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 4208500,
        "total_cost": 2436500,
        "gross_margin_pct": 0.421,
        "instrument_discount_pct": 0.28,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TLC": 26,
          "BleacherReport": 22,
          "TNT": 20,
          "CNN": 18,
          "Max": 14
        },
        "impressions_m": 7.4,
        "effective_cpm": 26
      },
      {
        "opportunity_id": "CAMP-3006",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 4961600,
        "total_cost": 2436500,
        "gross_margin_pct": 0.509,
        "instrument_discount_pct": 0.13,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TLC": 45,
          "TNT": 35,
          "CNN": 20
        },
        "impressions_m": 4.3,
        "effective_cpm": 44.4
      },
      {
        "opportunity_id": "CAMP-3006",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 4341400,
        "total_cost": 2558325,
        "gross_margin_pct": 0.411,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": true,
        "platform_mix": {
          "TNT": 40,
          "CNN": 34,
          "Max": 26
        },
        "impressions_m": 4.1,
        "effective_cpm": 30
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3006",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.509
    },
    "issues_summary": [
      {
        "issue_id": "f69b2909-b5dd-4227-bd81-fcb1f61ae5fe",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3006",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [],
    "executive_narrative": "Recommending Scenario B for Samsung in Canada. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 50.9% margin on $4.96M campaign revenue. No material governance blockers detected. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.421,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4208500
      },
      {
        "scenario": "B",
        "margin": 0.509,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4961600
      },
      {
        "scenario": "C",
        "margin": 0.411,
        "requires_cfo": false,
        "tender_flag": true,
        "lifetime_profit": 4341400
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 0,
      "GREEN": 1
    },
    "approval_routing_summary": "Standard Approvals",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Low"
    },
    "audit_refs": [
      "629b0dfd-3a06-4c7b-ab4c-cd007c7a1111"
    ],
    "confidence_score": 0.9
  },
  "CAMP-3007": {
    "opportunity_id": "CAMP-3007",
    "account_summary": {
      "customer_id": "ADV-4007",
      "customer_name": "Pfizer",
      "region": "Poland"
    },
    "baseline_economics": {
      "total_revenue": 4745000,
      "total_cost": 3084250,
      "gross_margin_pct": 0.35
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3007",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 4507750,
        "total_cost": 3084250,
        "gross_margin_pct": 0.316,
        "instrument_discount_pct": 0.3,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": true,
        "tender_flag": false,
        "platform_mix": {
          "BleacherReport": 26,
          "TNT": 22,
          "CNN": 20,
          "Max": 18,
          "Discovery+": 14
        },
        "impressions_m": 5,
        "effective_cpm": 26.9
      },
      {
        "opportunity_id": "CAMP-3007",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 5314400,
        "total_cost": 3084250,
        "gross_margin_pct": 0.42,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "BleacherReport": 45,
          "CNN": 35,
          "Max": 20
        },
        "impressions_m": 4.6,
        "effective_cpm": 45.8
      },
      {
        "opportunity_id": "CAMP-3007",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 4650100,
        "total_cost": 3238462,
        "gross_margin_pct": 0.304,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": true,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 40,
          "Max": 34,
          "Discovery+": 26
        },
        "impressions_m": 4.4,
        "effective_cpm": 31.1
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3007",
      "recommended_scenario": "C",
      "rationale": "Scenario C is selected because unresolved RED governance flags prevent immediate activation of high-yield inventory. Compliance-safe routing preserves launch viability while remediation is completed.",
      "escalation_required": true,
      "expected_margin": 0.304
    },
    "issues_summary": [
      {
        "issue_id": "ddb5d266-6c12-4f3e-a26a-5004cd2e2f3e",
        "severity": "RED",
        "opportunity_id": "CAMP-3007",
        "customer_id": "ADV-4007",
        "source_table": "ad_campaigns",
        "rule_id": "R_COMPLIANCE_VIOLATION",
        "field": "content_compliance",
        "current_value": "Restricted product mapped to family-safe programming",
        "expected_value": "Route to approved compliant inventory",
        "description": "Regional broadcast compliance violation for restricted product placement",
        "recommended_action": "Remove non-compliant inventory and route to approved regional slate"
      },
      {
        "issue_id": "c1847feb-5744-4504-8405-a38b36c02e61",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3007",
        "customer_id": "ADV-4007",
        "source_table": "rate_cards",
        "rule_id": "R_CURRENCY_MISMATCH",
        "field": "currency",
        "current_value": "EUR",
        "expected_value": "USD",
        "description": "Campaign currency does not match selected rate card currency",
        "recommended_action": "Normalize booking currency with NEO rate card before approval"
      },
      {
        "issue_id": "2879802f-c061-4d9b-a83c-9fc0065cf875",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3007",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales",
      "Regional Compliance Office"
    ],
    "executive_narrative": "Recommending Scenario C for Pfizer in Poland. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario C yields 30.4% margin on $4.65M campaign revenue. Includes 1 RED and 1 AMBER governance findings requiring remediation before go-live. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.316,
        "requires_cfo": true,
        "tender_flag": false,
        "lifetime_profit": 4507750
      },
      {
        "scenario": "B",
        "margin": 0.42,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5314400
      },
      {
        "scenario": "C",
        "margin": 0.304,
        "requires_cfo": true,
        "tender_flag": false,
        "lifetime_profit": 4650100
      }
    ],
    "issue_summary_counts": {
      "RED": 1,
      "AMBER": 1,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Medium",
      "margin_risk": "High",
      "compliance_risk": "High"
    },
    "audit_refs": [
      "933537a6-f98b-4670-8b4d-7aa0df5a8e5c",
      "5077d3c9-1ffb-4f5f-9f9e-b4faef719d43",
      "7318b8b7-9cad-4f4b-b5ac-a10569e5231a"
    ],
    "confidence_score": 0.52
  },
  "CAMP-3008": {
    "opportunity_id": "CAMP-3008",
    "account_summary": {
      "customer_id": "ADV-4008",
      "customer_name": "McDonald's",
      "region": "Australia"
    },
    "baseline_economics": {
      "total_revenue": 4680000,
      "total_cost": 2854800,
      "gross_margin_pct": 0.39
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3008",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 4446000,
        "total_cost": 2854800,
        "gross_margin_pct": 0.358,
        "instrument_discount_pct": 0.24,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TNT": 26,
          "CNN": 22,
          "Max": 20,
          "Discovery+": 18,
          "HGTV": 14
        },
        "impressions_m": 5.4,
        "effective_cpm": 27.8
      },
      {
        "opportunity_id": "CAMP-3008",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 5241600,
        "total_cost": 2854800,
        "gross_margin_pct": 0.455,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TNT": 45,
          "Max": 35,
          "Discovery+": 20
        },
        "impressions_m": 4.9,
        "effective_cpm": 36
      },
      {
        "opportunity_id": "CAMP-3008",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 4586400,
        "total_cost": 2997540,
        "gross_margin_pct": 0.346,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 40,
          "Discovery+": 34,
          "HGTV": 26
        },
        "impressions_m": 4.7,
        "effective_cpm": 32.2
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3008",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.455
    },
    "issues_summary": [
      {
        "issue_id": "75932a67-dcfd-4dc2-a87a-330bf5cba363",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3008",
        "customer_id": "ADV-4008",
        "source_table": "rate_cards",
        "rule_id": "R_CURRENCY_MISMATCH",
        "field": "currency",
        "current_value": "EUR",
        "expected_value": "USD",
        "description": "Campaign currency does not match selected rate card currency",
        "recommended_action": "Normalize booking currency with NEO rate card before approval"
      },
      {
        "issue_id": "cb3cdb3d-07ba-47c6-aa2b-5970ee5367a6",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3008",
        "customer_id": "ADV-4008",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "b744e00f-0a4e-4049-b595-74381de334a0",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3008",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for McDonald's in Australia. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 45.5% margin on $5.24M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.358,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4446000
      },
      {
        "scenario": "B",
        "margin": 0.455,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5241600
      },
      {
        "scenario": "C",
        "margin": 0.346,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4586400
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "0a348ad9-d1f9-4ffa-ac9e-a61e1d197585",
      "fb1ab7f0-ba7e-4210-a155-0a49ec9202ff"
    ],
    "confidence_score": 0.81
  },
  "CAMP-3009": {
    "opportunity_id": "CAMP-3009",
    "account_summary": {
      "customer_id": "ADV-4009",
      "customer_name": "Amazon",
      "region": "US"
    },
    "baseline_economics": {
      "total_revenue": 4865000,
      "total_cost": 2919000,
      "gross_margin_pct": 0.4
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3009",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 4621750,
        "total_cost": 2919000,
        "gross_margin_pct": 0.368,
        "instrument_discount_pct": 0.26,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 26,
          "Max": 22,
          "Discovery+": 20,
          "HGTV": 18,
          "FoodNetwork": 14
        },
        "impressions_m": 5.8,
        "effective_cpm": 28.7
      },
      {
        "opportunity_id": "CAMP-3009",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 5448800,
        "total_cost": 2919000,
        "gross_margin_pct": 0.464,
        "instrument_discount_pct": 0.13,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 45,
          "Discovery+": 35,
          "HGTV": 20
        },
        "impressions_m": 5.2,
        "effective_cpm": 37.4
      },
      {
        "opportunity_id": "CAMP-3009",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 4767700,
        "total_cost": 3064950,
        "gross_margin_pct": 0.357,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 40,
          "HGTV": 34,
          "FoodNetwork": 26
        },
        "impressions_m": 5,
        "effective_cpm": 33.3
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3009",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.464
    },
    "issues_summary": [
      {
        "issue_id": "93238896-9574-4346-a3fc-18300e483845",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3009",
        "customer_id": "ADV-4009",
        "source_table": "rate_cards",
        "rule_id": "R_DEPRECATED_INVENTORY",
        "field": "status",
        "current_value": "Deprecated",
        "expected_value": "Active",
        "description": "Campaign references deprecated inventory segment",
        "recommended_action": "Map to currently sellable premium inventory package"
      },
      {
        "issue_id": "4ecaba2f-5697-44de-ad37-229c176ad7d1",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3009",
        "customer_id": "ADV-4009",
        "source_table": "ad_campaigns",
        "rule_id": "R_LOW_OLLI_MATCH",
        "field": "olli_match_rate",
        "current_value": "37%",
        "expected_value": ">=40%",
        "description": "Olli audience graph match rate is below operational threshold",
        "recommended_action": "Expand segment with Discovery+ behavioral nodes to improve match quality"
      },
      {
        "issue_id": "cf317794-412b-42e3-baa4-4586aa5d089c",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3009",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Amazon in US. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 46.4% margin on $5.45M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.368,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4621750
      },
      {
        "scenario": "B",
        "margin": 0.464,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5448800
      },
      {
        "scenario": "C",
        "margin": 0.357,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4767700
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "44b5e50f-ba30-419c-94d1-e4559a2c97b9",
      "b67e76e1-9d7e-4d3b-8194-7427bbbd3e40"
    ],
    "confidence_score": 0.83
  },
  "CAMP-3010": {
    "opportunity_id": "CAMP-3010",
    "account_summary": {
      "customer_id": "ADV-4010",
      "customer_name": "Apple",
      "region": "UK"
    },
    "baseline_economics": {
      "total_revenue": 5050000,
      "total_cost": 2979500,
      "gross_margin_pct": 0.41
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3010",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 4797500,
        "total_cost": 2979500,
        "gross_margin_pct": 0.379,
        "instrument_discount_pct": 0.28,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": true,
        "platform_mix": {
          "Max": 26,
          "Discovery+": 22,
          "HGTV": 20,
          "FoodNetwork": 18,
          "TLC": 14
        },
        "impressions_m": 6.2,
        "effective_cpm": 29.6
      },
      {
        "opportunity_id": "CAMP-3010",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 5656000,
        "total_cost": 2979500,
        "gross_margin_pct": 0.473,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 45,
          "HGTV": 35,
          "FoodNetwork": 20
        },
        "impressions_m": 5.5,
        "effective_cpm": 38.8
      },
      {
        "opportunity_id": "CAMP-3010",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 4949000,
        "total_cost": 3128475,
        "gross_margin_pct": 0.368,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 40,
          "FoodNetwork": 34,
          "TLC": 26
        },
        "impressions_m": 3.8,
        "effective_cpm": 34.4
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3010",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.473
    },
    "issues_summary": [
      {
        "issue_id": "b4502611-c1e7-4624-b203-c9f8c042c4ca",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3010",
        "customer_id": "ADV-4010",
        "source_table": "delivery_incidents",
        "rule_id": "R_FREQUENCY_CAP_RISK",
        "field": "frequency_cap",
        "current_value": "7/day",
        "expected_value": "<=5/day",
        "description": "Historical frequency cap breaches detected for this advertiser",
        "recommended_action": "Lower cap and enforce pacing controls in StreamX before launch"
      },
      {
        "issue_id": "8ed006e8-b0b8-4a75-ab65-2897c9937045",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3010",
        "customer_id": "ADV-4010",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "fad65f58-de40-4e57-a955-487b47e3b630",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3010",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Apple in UK. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 47.3% margin on $5.66M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.379,
        "requires_cfo": false,
        "tender_flag": true,
        "lifetime_profit": 4797500
      },
      {
        "scenario": "B",
        "margin": 0.473,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5656000
      },
      {
        "scenario": "C",
        "margin": 0.368,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 4949000
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "576027d7-0684-44e1-8564-c69cb4dec9c7",
      "71d934e9-6093-4d99-be0a-87cfb2be1c38"
    ],
    "confidence_score": 0.85
  },
  "CAMP-3011": {
    "opportunity_id": "CAMP-3011",
    "account_summary": {
      "customer_id": "ADV-4011",
      "customer_name": "Unilever",
      "region": "Germany"
    },
    "baseline_economics": {
      "total_revenue": 5355000,
      "total_cost": 2838150,
      "gross_margin_pct": 0.47
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3011",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 5087250,
        "total_cost": 2838150,
        "gross_margin_pct": 0.442,
        "instrument_discount_pct": 0.3,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 26,
          "HGTV": 22,
          "FoodNetwork": 20,
          "TLC": 18,
          "BleacherReport": 14
        },
        "impressions_m": 6.6,
        "effective_cpm": 30.5
      },
      {
        "opportunity_id": "CAMP-3011",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 5997600,
        "total_cost": 2838150,
        "gross_margin_pct": 0.527,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 45,
          "FoodNetwork": 35,
          "TLC": 20
        },
        "impressions_m": 5.8,
        "effective_cpm": 40.2
      },
      {
        "opportunity_id": "CAMP-3011",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 5247900,
        "total_cost": 2980058,
        "gross_margin_pct": 0.432,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "FoodNetwork": 40,
          "TLC": 34,
          "BleacherReport": 26
        },
        "impressions_m": 4.1,
        "effective_cpm": 35.5
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3011",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.527
    },
    "issues_summary": [
      {
        "issue_id": "c5ae70ac-9063-4d18-b9aa-b8843811b9dc",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3011",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [],
    "executive_narrative": "Recommending Scenario B for Unilever in Germany. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 52.7% margin on $6.0M campaign revenue. No material governance blockers detected. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.442,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5087250
      },
      {
        "scenario": "B",
        "margin": 0.527,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5997600
      },
      {
        "scenario": "C",
        "margin": 0.432,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5247900
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 0,
      "GREEN": 1
    },
    "approval_routing_summary": "Standard Approvals",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Low"
    },
    "audit_refs": [
      "c6fd24c6-6954-4235-ae0f-8be239dd59b0"
    ],
    "confidence_score": 0.92
  },
  "CAMP-3012": {
    "opportunity_id": "CAMP-3012",
    "account_summary": {
      "customer_id": "ADV-4012",
      "customer_name": "Toyota",
      "region": "France"
    },
    "baseline_economics": {
      "total_revenue": 5670000,
      "total_cost": 3742200,
      "gross_margin_pct": 0.34
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3012",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 5386500,
        "total_cost": 3742200,
        "gross_margin_pct": 0.305,
        "instrument_discount_pct": 0.24,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 26,
          "FoodNetwork": 22,
          "TLC": 20,
          "BleacherReport": 18,
          "TNT": 14
        },
        "impressions_m": 7,
        "effective_cpm": 26
      },
      {
        "opportunity_id": "CAMP-3012",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 6350400,
        "total_cost": 3742200,
        "gross_margin_pct": 0.411,
        "instrument_discount_pct": 0.13,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 45,
          "TLC": 35,
          "BleacherReport": 20
        },
        "impressions_m": 4.3,
        "effective_cpm": 41.6
      },
      {
        "opportunity_id": "CAMP-3012",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 5556600,
        "total_cost": 3929310,
        "gross_margin_pct": 0.293,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": true,
        "tender_flag": true,
        "platform_mix": {
          "TLC": 40,
          "BleacherReport": 34,
          "TNT": 26
        },
        "impressions_m": 4.4,
        "effective_cpm": 30
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3012",
      "recommended_scenario": "C",
      "rationale": "Scenario C is selected because unresolved RED governance flags prevent immediate activation of high-yield inventory. Compliance-safe routing preserves launch viability while remediation is completed.",
      "escalation_required": true,
      "expected_margin": 0.293
    },
    "issues_summary": [
      {
        "issue_id": "bb14973b-cb54-4397-8222-5cdd870bfcc5",
        "severity": "RED",
        "opportunity_id": "CAMP-3012",
        "customer_id": "ADV-4012",
        "source_table": "inventory_capacity",
        "rule_id": "R_INVENTORY_OVERSELL",
        "field": "requested_impressions",
        "current_value": "128M",
        "expected_value": "<=114M",
        "description": "Requested impressions exceed available StreamX inventory capacity",
        "recommended_action": "Shift to alternate dayparts/platforms or reduce guaranteed impressions"
      },
      {
        "issue_id": "f828b2fe-252a-4603-a49c-6da962753d79",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3012",
        "customer_id": "ADV-4012",
        "source_table": "delivery_incidents",
        "rule_id": "R_FREQUENCY_CAP_RISK",
        "field": "frequency_cap",
        "current_value": "7/day",
        "expected_value": "<=5/day",
        "description": "Historical frequency cap breaches detected for this advertiser",
        "recommended_action": "Lower cap and enforce pacing controls in StreamX before launch"
      },
      {
        "issue_id": "aea77b2a-726a-41b6-a10e-ced64f365015",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3012",
        "customer_id": "ADV-4012",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "d1d10b16-3c8a-436b-a111-d9edef542313",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3012",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario C for Toyota in France. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario C yields 29.3% margin on $5.56M campaign revenue. Includes 1 RED and 2 AMBER governance findings requiring remediation before go-live. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.305,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5386500
      },
      {
        "scenario": "B",
        "margin": 0.411,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6350400
      },
      {
        "scenario": "C",
        "margin": 0.293,
        "requires_cfo": true,
        "tender_flag": true,
        "lifetime_profit": 5556600
      }
    ],
    "issue_summary_counts": {
      "RED": 1,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Medium",
      "margin_risk": "High",
      "compliance_risk": "High"
    },
    "audit_refs": [
      "05051cfe-db94-4789-870b-b5bf05530e85",
      "71321a70-e35a-460d-9a19-de6e47d85cf3",
      "9b3874c6-0a76-45d9-b05e-03cf57b78792"
    ],
    "confidence_score": 0.44
  },
  "CAMP-3013": {
    "opportunity_id": "CAMP-3013",
    "account_summary": {
      "customer_id": "ADV-4013",
      "customer_name": "L'Oreal",
      "region": "MENA"
    },
    "baseline_economics": {
      "total_revenue": 5605000,
      "total_cost": 3363000,
      "gross_margin_pct": 0.4
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3013",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 5324750,
        "total_cost": 3363000,
        "gross_margin_pct": 0.368,
        "instrument_discount_pct": 0.26,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "FoodNetwork": 26,
          "TLC": 22,
          "BleacherReport": 20,
          "TNT": 18,
          "CNN": 14
        },
        "impressions_m": 7.4,
        "effective_cpm": 26.9
      },
      {
        "opportunity_id": "CAMP-3013",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 6277600,
        "total_cost": 3363000,
        "gross_margin_pct": 0.464,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "FoodNetwork": 45,
          "BleacherReport": 35,
          "TNT": 20
        },
        "impressions_m": 4.6,
        "effective_cpm": 43
      },
      {
        "opportunity_id": "CAMP-3013",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 5492900,
        "total_cost": 3531150,
        "gross_margin_pct": 0.357,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "BleacherReport": 40,
          "TNT": 34,
          "CNN": 26
        },
        "impressions_m": 4.7,
        "effective_cpm": 31.1
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3013",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.464
    },
    "issues_summary": [
      {
        "issue_id": "e97bb6b8-55ac-4498-aa59-c53bf9af4d39",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3013",
        "customer_id": "ADV-4013",
        "source_table": "rate_cards",
        "rule_id": "R_CURRENCY_MISMATCH",
        "field": "currency",
        "current_value": "EUR",
        "expected_value": "USD",
        "description": "Campaign currency does not match selected rate card currency",
        "recommended_action": "Normalize booking currency with NEO rate card before approval"
      },
      {
        "issue_id": "9b081d16-df85-4e6c-9f4e-3c97904f762e",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3013",
        "customer_id": "ADV-4013",
        "source_table": "rate_cards",
        "rule_id": "R_DEPRECATED_INVENTORY",
        "field": "status",
        "current_value": "Deprecated",
        "expected_value": "Active",
        "description": "Campaign references deprecated inventory segment",
        "recommended_action": "Map to currently sellable premium inventory package"
      },
      {
        "issue_id": "61eb7625-ab88-4784-9001-b8f762f3a083",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3013",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for L'Oreal in MENA. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 46.4% margin on $6.28M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.368,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5324750
      },
      {
        "scenario": "B",
        "margin": 0.464,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6277600
      },
      {
        "scenario": "C",
        "margin": 0.357,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5492900
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "0a9e9bf6-ebba-4468-a533-27139fada21a",
      "9f29ec14-0516-427e-96e6-6761beda820b"
    ],
    "confidence_score": 0.7
  },
  "CAMP-3014": {
    "opportunity_id": "CAMP-3014",
    "account_summary": {
      "customer_id": "ADV-4014",
      "customer_name": "Verizon",
      "region": "Canada"
    },
    "baseline_economics": {
      "total_revenue": 5790000,
      "total_cost": 3416100,
      "gross_margin_pct": 0.41
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3014",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 5500500,
        "total_cost": 3416100,
        "gross_margin_pct": 0.379,
        "instrument_discount_pct": 0.28,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TLC": 26,
          "BleacherReport": 22,
          "TNT": 20,
          "CNN": 18,
          "Max": 14
        },
        "impressions_m": 5,
        "effective_cpm": 27.8
      },
      {
        "opportunity_id": "CAMP-3014",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 6484800,
        "total_cost": 3416100,
        "gross_margin_pct": 0.473,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TLC": 45,
          "TNT": 35,
          "CNN": 20
        },
        "impressions_m": 4.9,
        "effective_cpm": 44.4
      },
      {
        "opportunity_id": "CAMP-3014",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 5674200,
        "total_cost": 3586905,
        "gross_margin_pct": 0.368,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TNT": 40,
          "CNN": 34,
          "Max": 26
        },
        "impressions_m": 5,
        "effective_cpm": 32.2
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3014",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.473
    },
    "issues_summary": [
      {
        "issue_id": "e04c3969-dbec-4483-990b-5c9a63200731",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3014",
        "customer_id": "ADV-4014",
        "source_table": "ad_campaigns",
        "rule_id": "R_LOW_OLLI_MATCH",
        "field": "olli_match_rate",
        "current_value": "37%",
        "expected_value": ">=40%",
        "description": "Olli audience graph match rate is below operational threshold",
        "recommended_action": "Expand segment with Discovery+ behavioral nodes to improve match quality"
      },
      {
        "issue_id": "efaa0ec1-b155-40fc-b628-aa66160c0959",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3014",
        "customer_id": "ADV-4014",
        "source_table": "rate_cards",
        "rule_id": "R_BELOW_FLOOR_CPM",
        "field": "quoted_cpm",
        "current_value": "$30.50",
        "expected_value": ">=$39.00",
        "description": "Quoted CPM is below rate card floor for premium inventory",
        "recommended_action": "Raise CPM to floor guidance or rebalance into lower-tier inventory"
      },
      {
        "issue_id": "745fdf38-154c-4230-b703-f7b00da4a9a5",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3014",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for Verizon in Canada. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 47.3% margin on $6.48M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.379,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5500500
      },
      {
        "scenario": "B",
        "margin": 0.473,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6484800
      },
      {
        "scenario": "C",
        "margin": 0.368,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5674200
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "975f4aae-5ebb-4d04-9d39-4f29ccdb9f34",
      "5a681e39-6a54-47d3-b183-72847cec84df"
    ],
    "confidence_score": 0.76
  },
  "CAMP-3015": {
    "opportunity_id": "CAMP-3015",
    "account_summary": {
      "customer_id": "ADV-4015",
      "customer_name": "State Farm",
      "region": "Poland"
    },
    "baseline_economics": {
      "total_revenue": 5975000,
      "total_cost": 3465500,
      "gross_margin_pct": 0.42
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3015",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 5676250,
        "total_cost": 3465500,
        "gross_margin_pct": 0.389,
        "instrument_discount_pct": 0.3,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": true,
        "platform_mix": {
          "BleacherReport": 26,
          "TNT": 22,
          "CNN": 20,
          "Max": 18,
          "Discovery+": 14
        },
        "impressions_m": 5.4,
        "effective_cpm": 28.7
      },
      {
        "opportunity_id": "CAMP-3015",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 6692000,
        "total_cost": 3465500,
        "gross_margin_pct": 0.482,
        "instrument_discount_pct": 0.13,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "BleacherReport": 45,
          "CNN": 35,
          "Max": 20
        },
        "impressions_m": 5.2,
        "effective_cpm": 45.8
      },
      {
        "opportunity_id": "CAMP-3015",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 5855500,
        "total_cost": 3638775,
        "gross_margin_pct": 0.379,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 40,
          "Max": 34,
          "Discovery+": 26
        },
        "impressions_m": 3.8,
        "effective_cpm": 33.3
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3015",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.482
    },
    "issues_summary": [
      {
        "issue_id": "bdadf0f7-9f9e-487e-996b-d875566a46dd",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3015",
        "customer_id": "ADV-4015",
        "source_table": "delivery_incidents",
        "rule_id": "R_FREQUENCY_CAP_RISK",
        "field": "frequency_cap",
        "current_value": "7/day",
        "expected_value": "<=5/day",
        "description": "Historical frequency cap breaches detected for this advertiser",
        "recommended_action": "Lower cap and enforce pacing controls in StreamX before launch"
      },
      {
        "issue_id": "555c3212-8672-492d-89ac-62e882f5aeb8",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3015",
        "customer_id": "ADV-4015",
        "source_table": "rate_cards",
        "rule_id": "R_DEPRECATED_INVENTORY",
        "field": "status",
        "current_value": "Deprecated",
        "expected_value": "Active",
        "description": "Campaign references deprecated inventory segment",
        "recommended_action": "Map to currently sellable premium inventory package"
      },
      {
        "issue_id": "51eee72d-2283-4392-ab0e-79e8577389bd",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3015",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales"
    ],
    "executive_narrative": "Recommending Scenario B for State Farm in Poland. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 48.2% margin on $6.69M campaign revenue. Includes 2 AMBER optimization findings (no RED blockers). Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.389,
        "requires_cfo": false,
        "tender_flag": true,
        "lifetime_profit": 5676250
      },
      {
        "scenario": "B",
        "margin": 0.482,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6692000
      },
      {
        "scenario": "C",
        "margin": 0.379,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5855500
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Medium"
    },
    "audit_refs": [
      "11f949e5-658a-4f69-b7a3-d406740d69c9",
      "616c75c1-2802-468c-a689-6263a413c1a4"
    ],
    "confidence_score": 0.82
  },
  "CAMP-3016": {
    "opportunity_id": "CAMP-3016",
    "account_summary": {
      "customer_id": "ADV-4016",
      "customer_name": "T-Mobile",
      "region": "Australia"
    },
    "baseline_economics": {
      "total_revenue": 6280000,
      "total_cost": 3391200,
      "gross_margin_pct": 0.46
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3016",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 5966000,
        "total_cost": 3391200,
        "gross_margin_pct": 0.432,
        "instrument_discount_pct": 0.24,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TNT": 26,
          "CNN": 22,
          "Max": 20,
          "Discovery+": 18,
          "HGTV": 14
        },
        "impressions_m": 5.8,
        "effective_cpm": 29.6
      },
      {
        "opportunity_id": "CAMP-3016",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 7033600,
        "total_cost": 3391200,
        "gross_margin_pct": 0.518,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TNT": 45,
          "Max": 35,
          "Discovery+": 20
        },
        "impressions_m": 5.5,
        "effective_cpm": 36
      },
      {
        "opportunity_id": "CAMP-3016",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 6154400,
        "total_cost": 3560760,
        "gross_margin_pct": 0.421,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 40,
          "Discovery+": 34,
          "HGTV": 26
        },
        "impressions_m": 4.1,
        "effective_cpm": 34.4
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3016",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.518
    },
    "issues_summary": [
      {
        "issue_id": "4988abfc-8197-4391-a67d-484f3251c861",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3016",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [],
    "executive_narrative": "Recommending Scenario B for T-Mobile in Australia. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 51.8% margin on $7.03M campaign revenue. No material governance blockers detected. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.432,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 5966000
      },
      {
        "scenario": "B",
        "margin": 0.518,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 7033600
      },
      {
        "scenario": "C",
        "margin": 0.421,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6154400
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 0,
      "GREEN": 1
    },
    "approval_routing_summary": "Standard Approvals",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Low"
    },
    "audit_refs": [
      "430c6dfb-7ba6-4e04-9784-1bb60aa97af5"
    ],
    "confidence_score": 0.88
  },
  "CAMP-3017": {
    "opportunity_id": "CAMP-3017",
    "account_summary": {
      "customer_id": "ADV-4017",
      "customer_name": "Budweiser",
      "region": "US"
    },
    "baseline_economics": {
      "total_revenue": 6465000,
      "total_cost": 3426450,
      "gross_margin_pct": 0.47
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3017",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 6141750,
        "total_cost": 3426450,
        "gross_margin_pct": 0.442,
        "instrument_discount_pct": 0.26,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 26,
          "Max": 22,
          "Discovery+": 20,
          "HGTV": 18,
          "FoodNetwork": 14
        },
        "impressions_m": 6.2,
        "effective_cpm": 30.5
      },
      {
        "opportunity_id": "CAMP-3017",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 7240800,
        "total_cost": 3426450,
        "gross_margin_pct": 0.527,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "CNN": 45,
          "Discovery+": 35,
          "HGTV": 20
        },
        "impressions_m": 5.8,
        "effective_cpm": 37.4
      },
      {
        "opportunity_id": "CAMP-3017",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 6335700,
        "total_cost": 3597772,
        "gross_margin_pct": 0.432,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 40,
          "HGTV": 34,
          "FoodNetwork": 26
        },
        "impressions_m": 4.4,
        "effective_cpm": 35.5
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3017",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.527
    },
    "issues_summary": [
      {
        "issue_id": "b170002a-5779-4be0-a93e-a2476af18849",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3017",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [],
    "executive_narrative": "Recommending Scenario B for Budweiser in US. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 52.7% margin on $7.24M campaign revenue. No material governance blockers detected. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.442,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6141750
      },
      {
        "scenario": "B",
        "margin": 0.527,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 7240800
      },
      {
        "scenario": "C",
        "margin": 0.432,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6335700
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 0,
      "GREEN": 1
    },
    "approval_routing_summary": "Standard Approvals",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Low"
    },
    "audit_refs": [
      "cefd6725-6b56-4d1a-97a9-72bdc1aae915"
    ],
    "confidence_score": 0.94,
    "compliance_detail": {
      "advertiser": "Budweiser",
      "product_category": "Alcohol",
      "flagged_feeds": [
        {
          "region": "MENA",
          "platform": "Discovery Channel",
          "regulation": "Saudi Broadcasting Authority - Article 12: Prohibition of alcohol advertising",
          "action": "BLOCK"
        },
        {
          "region": "UK",
          "platform": "Discovery Channel",
          "regulation": "Ofcom BCAP Code - Rule 19.5: Alcohol ads permitted after 9PM watershed",
          "action": "RESTRICT to post-9PM"
        }
      ],
      "clean_feeds": [
        "US",
        "Canada",
        "Australia",
        "France",
        "Germany",
        "Poland"
      ]
    }
  },
  "CAMP-3018": {
    "opportunity_id": "CAMP-3018",
    "account_summary": {
      "customer_id": "ADV-4018",
      "customer_name": "DraftKings",
      "region": "UK"
    },
    "baseline_economics": {
      "total_revenue": 6780000,
      "total_cost": 4474800,
      "gross_margin_pct": 0.34
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3018",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 6441000,
        "total_cost": 4474800,
        "gross_margin_pct": 0.305,
        "instrument_discount_pct": 0.28,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 26,
          "Discovery+": 22,
          "HGTV": 20,
          "FoodNetwork": 18,
          "TLC": 14
        },
        "impressions_m": 6.6,
        "effective_cpm": 26
      },
      {
        "opportunity_id": "CAMP-3018",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 7593600,
        "total_cost": 4474800,
        "gross_margin_pct": 0.411,
        "instrument_discount_pct": 0.13,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Max": 45,
          "HGTV": 35,
          "FoodNetwork": 20
        },
        "impressions_m": 4.3,
        "effective_cpm": 38.8
      },
      {
        "opportunity_id": "CAMP-3018",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 6644400,
        "total_cost": 4698540,
        "gross_margin_pct": 0.293,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": true,
        "tender_flag": true,
        "platform_mix": {
          "HGTV": 40,
          "FoodNetwork": 34,
          "TLC": 26
        },
        "impressions_m": 4.7,
        "effective_cpm": 30
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3018",
      "recommended_scenario": "C",
      "rationale": "Scenario C is selected because unresolved RED governance flags prevent immediate activation of high-yield inventory. Compliance-safe routing preserves launch viability while remediation is completed.",
      "escalation_required": true,
      "expected_margin": 0.293
    },
    "issues_summary": [
      {
        "issue_id": "611a6ea7-6a66-4340-8753-e6d88bd07396",
        "severity": "RED",
        "opportunity_id": "CAMP-3018",
        "customer_id": "ADV-4018",
        "source_table": "advertiser_ios",
        "rule_id": "R_EXPIRED_IO_ACTIVE",
        "field": "io_end",
        "current_value": "2025-12-31",
        "expected_value": ">2026-03-01",
        "description": "Insertion order is past flight end date but still marked Active",
        "recommended_action": "Close or renew IO before activating additional inventory"
      },
      {
        "issue_id": "c29aac36-0ff1-4351-8870-bb182a75e912",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3018",
        "customer_id": "ADV-4018",
        "source_table": "rate_cards",
        "rule_id": "R_DEPRECATED_INVENTORY",
        "field": "status",
        "current_value": "Deprecated",
        "expected_value": "Active",
        "description": "Campaign references deprecated inventory segment",
        "recommended_action": "Map to currently sellable premium inventory package"
      },
      {
        "issue_id": "38addf57-6102-40af-9e1f-6415ce72ceea",
        "severity": "AMBER",
        "opportunity_id": "CAMP-3018",
        "customer_id": "ADV-4018",
        "source_table": "ad_campaigns",
        "rule_id": "R_LOW_OLLI_MATCH",
        "field": "olli_match_rate",
        "current_value": "37%",
        "expected_value": ">=40%",
        "description": "Olli audience graph match rate is below operational threshold",
        "recommended_action": "Expand segment with Discovery+ behavioral nodes to improve match quality"
      },
      {
        "issue_id": "eebf92be-974b-4d52-a66b-a075ae4df8de",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3018",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [
      "VP Ad Sales",
      "Revenue Operations"
    ],
    "executive_narrative": "Recommending Scenario C for DraftKings in UK. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario C yields 29.3% margin on $6.64M campaign revenue. Includes 1 RED and 2 AMBER governance findings requiring remediation before go-live. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.305,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6441000
      },
      {
        "scenario": "B",
        "margin": 0.411,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 7593600
      },
      {
        "scenario": "C",
        "margin": 0.293,
        "requires_cfo": true,
        "tender_flag": true,
        "lifetime_profit": 6644400
      }
    ],
    "issue_summary_counts": {
      "RED": 1,
      "AMBER": 2,
      "GREEN": 1
    },
    "approval_routing_summary": "Requires Routing",
    "risk_summary": {
      "win_risk": "Medium",
      "margin_risk": "High",
      "compliance_risk": "High"
    },
    "audit_refs": [
      "0f0ba6b0-4dfc-445c-802a-745f3566e269",
      "add13567-732c-4587-a035-8898c72a85d4",
      "1c421bcf-b6a8-4aae-ae4c-e14a98a73f07"
    ],
    "confidence_score": 0.5,
    "compliance_detail": {
      "advertiser": "DraftKings",
      "product_category": "Gambling",
      "flagged_feeds": [
        {
          "region": "MENA",
          "platform": "TNT Sports",
          "regulation": "Saudi Broadcasting Authority - Article 17: Prohibition of gambling advertising",
          "action": "BLOCK"
        },
        {
          "region": "UK",
          "platform": "Bleacher Report",
          "regulation": "UK Gambling Commission CAP Code - Rule 16.3: age-gating and safer-gambling disclaimers required",
          "action": "RESTRICT to age-verified inventory"
        }
      ],
      "clean_feeds": [
        "US",
        "Canada",
        "Australia",
        "France",
        "Germany",
        "Poland"
      ]
    }
  },
  "CAMP-3019": {
    "opportunity_id": "CAMP-3019",
    "account_summary": {
      "customer_id": "ADV-4019",
      "customer_name": "Hyundai",
      "region": "Germany"
    },
    "baseline_economics": {
      "total_revenue": 6835000,
      "total_cost": 3690900,
      "gross_margin_pct": 0.46
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3019",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 6493250,
        "total_cost": 3690900,
        "gross_margin_pct": 0.432,
        "instrument_discount_pct": 0.3,
        "term_years": 1,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 26,
          "HGTV": 22,
          "FoodNetwork": 20,
          "TLC": 18,
          "BleacherReport": 14
        },
        "impressions_m": 7,
        "effective_cpm": 26.9
      },
      {
        "opportunity_id": "CAMP-3019",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 7655200,
        "total_cost": 3690900,
        "gross_margin_pct": 0.518,
        "instrument_discount_pct": 0.15,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "Discovery+": 45,
          "FoodNetwork": 35,
          "TLC": 20
        },
        "impressions_m": 4.6,
        "effective_cpm": 40.2
      },
      {
        "opportunity_id": "CAMP-3019",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 6698300,
        "total_cost": 3875445,
        "gross_margin_pct": 0.421,
        "instrument_discount_pct": 0.2,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "FoodNetwork": 40,
          "TLC": 34,
          "BleacherReport": 26
        },
        "impressions_m": 5,
        "effective_cpm": 31.1
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3019",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.518
    },
    "issues_summary": [
      {
        "issue_id": "93711f97-c965-4fbc-b1f1-66a442cba668",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3019",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [],
    "executive_narrative": "Recommending Scenario B for Hyundai in Germany. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 51.8% margin on $7.66M campaign revenue. No material governance blockers detected. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.432,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6493250
      },
      {
        "scenario": "B",
        "margin": 0.518,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 7655200
      },
      {
        "scenario": "C",
        "margin": 0.421,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6698300
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 0,
      "GREEN": 1
    },
    "approval_routing_summary": "Standard Approvals",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Low"
    },
    "audit_refs": [
      "770b60b1-20e6-42a4-a39f-6d22cf2361fa"
    ],
    "confidence_score": 0.91
  },
  "CAMP-3020": {
    "opportunity_id": "CAMP-3020",
    "account_summary": {
      "customer_id": "ADV-4020",
      "customer_name": "Progressive",
      "region": "France"
    },
    "baseline_economics": {
      "total_revenue": 7020000,
      "total_cost": 3720600,
      "gross_margin_pct": 0.47
    },
    "scenarios": [
      {
        "opportunity_id": "CAMP-3020",
        "scenario_name": "A",
        "scenario_type": "Maximize Reach (Converged)",
        "total_revenue": 6669000,
        "total_cost": 3720600,
        "gross_margin_pct": 0.442,
        "instrument_discount_pct": 0.24,
        "term_years": 2,
        "requires_vp": true,
        "requires_cfo": false,
        "tender_flag": true,
        "platform_mix": {
          "HGTV": 26,
          "FoodNetwork": 22,
          "TLC": 20,
          "BleacherReport": 18,
          "TNT": 14
        },
        "impressions_m": 7.4,
        "effective_cpm": 27.8
      },
      {
        "opportunity_id": "CAMP-3020",
        "scenario_name": "B",
        "scenario_type": "Maximize Yield (Premium Focus)",
        "total_revenue": 7862400,
        "total_cost": 3720600,
        "gross_margin_pct": 0.527,
        "instrument_discount_pct": 0.17,
        "term_years": 1,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "HGTV": 45,
          "TLC": 35,
          "BleacherReport": 20
        },
        "impressions_m": 4.9,
        "effective_cpm": 41.6
      },
      {
        "opportunity_id": "CAMP-3020",
        "scenario_name": "C",
        "scenario_type": "Compliance-First (Verified Feeds)",
        "total_revenue": 6879600,
        "total_cost": 3906630,
        "gross_margin_pct": 0.432,
        "instrument_discount_pct": 0.18,
        "term_years": 2,
        "requires_vp": false,
        "requires_cfo": false,
        "tender_flag": false,
        "platform_mix": {
          "TLC": 40,
          "BleacherReport": 34,
          "TNT": 26
        },
        "impressions_m": 3.8,
        "effective_cpm": 32.2
      }
    ],
    "recommendation": {
      "opportunity_id": "CAMP-3020",
      "recommended_scenario": "B",
      "rationale": "Scenario A underprices premium inventory. Scenario B increases CPM to rate-card aligned levels with StreamX cross-platform reach and stronger yield integrity.",
      "escalation_required": false,
      "expected_margin": 0.527
    },
    "issues_summary": [
      {
        "issue_id": "c3d0ddd7-8298-4580-b139-20b74edfe6d4",
        "severity": "GREEN",
        "opportunity_id": "CAMP-3020",
        "customer_id": "Multiple",
        "source_table": "scenarios",
        "rule_id": "R_COMPLIANT",
        "field": "overall",
        "current_value": "Compliant",
        "expected_value": "Compliant",
        "description": "Selected scenario passes compliance and operational checks",
        "recommended_action": "Proceed"
      }
    ],
    "required_approvals": [],
    "executive_narrative": "Recommending Scenario B for Progressive in France. Olli audience graph and NEO pricing were reconciled with StreamX converged delivery to optimize CPM and cross-platform reach. Scenario B yields 52.7% margin on $7.86M campaign revenue. No material governance blockers detected. Operational checks include SCTE-35 readiness, frequency capping, and regional compliance controls.",
    "scenario_comparison_table": [
      {
        "scenario": "A",
        "margin": 0.442,
        "requires_cfo": false,
        "tender_flag": true,
        "lifetime_profit": 6669000
      },
      {
        "scenario": "B",
        "margin": 0.527,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 7862400
      },
      {
        "scenario": "C",
        "margin": 0.432,
        "requires_cfo": false,
        "tender_flag": false,
        "lifetime_profit": 6879600
      }
    ],
    "issue_summary_counts": {
      "RED": 0,
      "AMBER": 0,
      "GREEN": 1
    },
    "approval_routing_summary": "Standard Approvals",
    "risk_summary": {
      "win_risk": "Low",
      "margin_risk": "Low",
      "compliance_risk": "Low"
    },
    "audit_refs": [
      "59758eae-7e4c-41b6-98fe-c4b7cd098aa5"
    ],
    "confidence_score": 0.95
  }
};
