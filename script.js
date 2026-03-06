import { asyncLLM } from "asyncllm";
import { openaiConfig } from "bootstrap-llm-provider";
import { parse } from "partial-json";

const state = {
    data: null,
    selectedId: null
};

const PLATFORM_MIX_COLORS = {
    TNT: '#e11d48',
    CNN: '#dc2626',
    Max: '#2563eb',
    'Discovery+': '#059669',
    HGTV: '#d97706',
    FoodNetwork: '#ea580c',
    TLC: '#7c3aed',
    BleacherReport: '#0891b2'
};

// DOM Elements
const elements = {
    demoCards: document.getElementById('demo-cards'),
    searchInput: document.getElementById('searchInput'),
    emptyState: document.getElementById('emptyState'),
    dealDetails: document.getElementById('dealDetails'),

    // Header
    dealHeadline: document.getElementById('dealHeadline'),
    dealIdBadge: document.getElementById('dealIdBadge'),
    complexityValue: document.getElementById('complexityValue'),
    approvalsValue: document.getElementById('approvalsValue'),
    confidenceValue: document.getElementById('confidenceValue'),
    problemStatementCard: document.getElementById('problemStatementCard'),
    problemStatementText: document.getElementById('problemStatementText'),

    // Main Panel
    recScenario: document.getElementById('recScenario'),
    execNarrative: document.getElementById('execNarrative'),
    scenarioTableBody: document.getElementById('scenarioTableBody'),

    // Side Panel
    countRed: document.getElementById('countRed'),
    countAmber: document.getElementById('countAmber'),
    countGreen: document.getElementById('countGreen'),
    issuesList: document.getElementById('issuesList'),
    auditList: document.getElementById('auditList'),

    // Orchestrator View Elements
    orchestratorView: document.getElementById('orchestratorView'),
    orchLog: document.getElementById('orchLog'),
    orchLoading: document.getElementById('orchLoading'),
    orchLoadingText: document.getElementById('orchLoadingText'),
    mainDashboard: document.getElementById('mainDashboard'),
    orchToggleBtn: document.getElementById('orchToggleBtn'),
    orchToggleIcon: document.getElementById('orchToggleIcon'),

    // Live Output
    liveOutputTarget: document.getElementById('liveOutputTarget'),
    liveOutputContent: document.getElementById('liveOutputContent')
};

function setOrchLoading(show, message) {
    if (elements.orchLoading) elements.orchLoading.style.display = show ? 'flex' : 'none';
    if (elements.orchLoadingText) elements.orchLoadingText.textContent = message || 'Working...';
}

// Application Init
async function init() {
    try {
        if (typeof uiData !== 'undefined') {
            state.data = Object.values(uiData);
            renderDemoCards(state.data);
            setupEventListeners();
            return;
        }

        const response = await fetch('../output/ui_summary.json');
        if (!response.ok) throw new Error('Network response was not ok');
        const jsonData = await response.json();

        state.data = Object.values(jsonData);
        renderDemoCards(state.data);
        setupEventListeners();
    } catch (error) {
        console.error('Failed to load JSON data:', error);
        elements.demoCards.innerHTML = `<div class="alert alert-danger w-100 text-center">Failed to load data. Please ensure you are running a local server.</div>`;
    }
}

// Render the demo cards
function renderDemoCards(deals) {
    elements.demoCards.innerHTML = '';

    // If there are many deals, paginate or slice to prevent huge page
    const displayDeals = deals.slice(0, 12);

    if (displayDeals.length === 0) {
        elements.demoCards.innerHTML = `<div class="col-12 text-center text-muted py-5">No campaigns found matching your criteria.</div>`;
        return;
    }

    displayDeals.forEach(deal => {
        const div = document.createElement('div');
        div.className = "col-md-6 col-lg-3";

        const customer = deal.account_summary.customer_name || 'Customer';
        const region = deal.account_summary.region || 'Region';
        const risk = deal.risk_summary?.margin_risk || 'Low';
        const isHighRisk = risk === 'High';
        const isSelected = state.selectedId === deal.opportunity_id;

        div.innerHTML = `
            <div class="card demo-card h-100 text-center ${isSelected ? 'border-primary border-2 shadow' : 'border-secondary'}">
                <div class="card-body d-flex flex-column">
                    <div class="mb-3">
                        <i class="display-3 ${isHighRisk ? 'text-danger bi-exclamation-triangle' : 'text-primary bi-broadcast'}"></i>
                    </div>
                    <h6 class="card-title h5 mb-1 text-dark fw-bold">${customer}</h6>
                    <p class="card-text text-secondary small mb-2">${region} &bull; ${deal.opportunity_id}</p>
                    <p class="card-text small mb-4">
                        Yield Risk: <span class="badge ${isHighRisk ? 'bg-danger' : risk === 'Medium' ? 'bg-warning text-dark' : 'bg-success'}">${risk}</span>
                    </p>
                    <button class="mt-auto btn btn-${isSelected ? 'success' : 'primary'} w-100 fw-semibold" data-run-demo="${deal.opportunity_id}">
                        ${isSelected ? '<i class="bi bi-check2-circle me-1"></i> Analyzing' : 'Run Scenario'}
                    </button>
                </div>
            </div>`;

        elements.demoCards.appendChild(div);
    });
}

// Select a deal
async function selectDeal(id) {
    if (state.selectedId === id) return; // Prevent re-triggering for same deal
    state.selectedId = id;

    // Repaint exact active state on Demo Cards
    // Wait an animation frame if needed, but synchronous is fine
    const currentSearchTerm = elements.searchInput.value.toLowerCase();
    const filtered = state.data.filter(d =>
        d.opportunity_id.toLowerCase().includes(currentSearchTerm) ||
        d.account_summary.customer_name.toLowerCase().includes(currentSearchTerm) ||
        d.account_summary.region.toLowerCase().includes(currentSearchTerm)
    );
    renderDemoCards(filtered);

    // Find deal data
    const deal = state.data.find(d => d.opportunity_id === id);
    if (!deal) return;

    // Render headers right away
    elements.emptyState.style.display = 'none';
    renderDealDetails(deal);

    // Hide main dashboard during orchestration
    elements.mainDashboard.style.display = 'none';
    elements.mainDashboard.style.opacity = '0';

    // Show orchestrator view and ensure it is not collapsed
    elements.orchestratorView.style.display = 'flex';
    if (elements.orchToggleIcon) {
        elements.orchToggleIcon.style.transform = 'rotate(0deg)';
    }

    // Scroll to output
    document.getElementById('output').scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Show problem statement briefly before orchestrator/agents start
    if (elements.orchLog) elements.orchLog.textContent = `Problem statement loaded for ${deal.opportunity_id}. Dispatching orchestrator...`;
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Run Animation
    await runOrchestratorAnimation(deal);

    // Show and fade in main dashboard
    elements.mainDashboard.style.display = 'flex';
    setTimeout(() => {
        elements.mainDashboard.style.opacity = '1';
    }, 50);
}

// ═══════════════════════════════════════════════════════════════════
// ORCHESTRATOR PROMPTS — Tool-Aware Autonomous Planning Architecture
// ═══════════════════════════════════════════════════════════════════

const ORCHESTRATOR_PLANNER_PROMPT = `You are the Agent Zero Orchestrator - the central AI planning layer for WBD converged ad campaign structuring.

You have access to the following TOOLS and AGENTS. Each tool extracts or processes data from specific ad operations systems.

## Available Tools (Data Extractors):
1. "ad_campaigns_extractor" - Reads from ad_campaigns.csv. Fields: campaign_id, advertiser_name, agency, audience_segment, platform_mix, campaign_type, requested_impressions, quoted_cpm, total_budget, region, olli_match_rate, currency
2. "rate_cards_extractor" - Reads from rate_cards.csv. Fields: platform, daypart, audience_tier, list_cpm, standard_cost, inventory_type, status, currency
3. "inventory_capacity_extractor" - Reads from inventory_capacity.csv. Fields: platform, daypart, quarter, total_avails, booked_impressions, fill_rate_pct, scte35_configured, content_event
4. "advertiser_ios_extractor" - Reads from advertiser_ios.csv. Fields: io_id, campaign_id, io_start, io_end, committed_spend, frequency_cap, status, compliance_tier
5. "delivery_incidents_extractor" - Reads from delivery_incidents.csv. Fields: incident_type, platform, severity, region, resolution_days, revenue_impact_usd

## Available Agents (Analytical):
1. "YieldAgent" - Builds baseline campaign economics and creates three scenarios (Maximize Reach, Maximize Yield, Compliance-First)
2. "ComplianceAgent" - Evaluates SCTE-35 readiness, regional compliance, oversell risk, currency checks, and CPM floor enforcement
3. "RiskScoringAgent" - Scores delivery risk, yield risk, and compliance risk
4. "RecommendationAgent" - Selects optimal compliant scenario or escalates when no compliant path exists

## Your Task:
Given an ad campaign problem, create a STRUCTURED EXECUTION PLAN that:
1. Selects the tools and agents needed for this specific problem. ad_campaigns_extractor and rate_cards_extractor are usually required for baseline economics; add inventory_capacity_extractor when checking SCTE-35 readiness or oversell risk; add advertiser_ios_extractor when checking expired IOs or frequency caps; add delivery_incidents_extractor when delivery reliability matters.
2. Identifies WHICH TOOLS to use and WHAT DATA to extract (with specific filter conditions).
3. Identifies WHICH AGENTS to invoke and in what order.
4. For EVERY tool and agent you INCLUDE: provide a clear "rationale" (why selected for this campaign).
5. For EVERY tool and agent you EXCLUDE: add an entry to "exclusion_rationale" with a one-sentence reason why it was not needed. All 5 tools and all 4 agents must appear either in plan_steps or in exclusion_rationale.

Output STRICTLY as JSON:
{
  "intent": "One sentence describing the campaign problem",
  "plan_steps": [
    {
      "step": 1,
      "type": "tool",
      "tool_id": "ad_campaigns_extractor",
      "action": "Extract campaign request",
      "query": "SELECT * FROM ad_campaigns WHERE campaign_id = 'CAMP-XXXX'",
      "output_fields": ["advertiser_name", "audience_segment", "platform_mix", "quoted_cpm", "requested_impressions"],
      "rationale": "Need baseline campaign request parameters"
    },
    {
      "step": 2,
      "type": "tool",
      "tool_id": "rate_cards_extractor",
      "action": "Get official floor CPM and cost basis",
      "query": "SELECT list_cpm, standard_cost, status FROM rate_cards WHERE platform = 'TNT'",
      "output_fields": ["list_cpm", "standard_cost", "status", "currency"],
      "rationale": "Need pricing floor for yield and compliance checks"
    },
    {
      "step": 3,
      "type": "agent",
      "tool_id": "YieldAgent",
      "action": "Build economics and generate 3 scenarios",
      "query": "compute_campaign_scenarios(impressions, cpm, costs)",
      "output_fields": ["scenario_A", "scenario_B", "scenario_C", "yield_margin_pct"],
      "rationale": "Generate structured campaign options"
    }
  ],
  "exclusion_rationale": [
    { "id": "inventory_capacity_extractor", "reason": "One sentence why not needed for this campaign." },
    { "id": "advertiser_ios_extractor", "reason": "One sentence why not needed for this campaign." },
    { "id": "delivery_incidents_extractor", "reason": "One sentence why not needed for this campaign." },
    { "id": "ComplianceAgent", "reason": "One sentence why not needed for this campaign." },
    { "id": "RiskScoringAgent", "reason": "One sentence why not needed for this campaign." },
    { "id": "RecommendationAgent", "reason": "One sentence why not needed for this campaign." }
  ]
}`;

const AGENT_EXECUTION_PROMPT = `You are a specialized execution agent within the Agent Zero orchestrator.
Your role: {ROLE}
You must analyze the provided WBD ad campaign data and produce structured findings.

You have been given extracted data from ad operations systems. Analyze it thoroughly.
Show your work: reference specific field values, thresholds, and governance rules.

Output STRICTLY as JSON:
{
  "trace_value": "Short summary metric (e.g., '2 RED Flags', 'Yield: 41.2%', 'SCTE-35: Not Configured')",
  "data_used": "Brief description of which tables/fields you analyzed",
  "code_executed": "A representative pandas/SQL-like operation showing what you did",
  "findings": ["Finding 1 with specific numbers", "Finding 2", "Finding 3"],
  "output_data": {}
}`;

const SYNTHESIZER_PROMPT = `You are Agent Zero (Synthesizer + Guardrails Layer).
Multiple tools extracted data and multiple agents analyzed a converged ad campaign. Their combined findings are below.

Your job:
1. AGGREGATE all agent findings into a coherent campaign view
2. Apply GUARDRAILS: verify the recommendation does not violate any RED governance rules
3. SELECT the best scenario (A, B, or C) and provide the executive narrative
4. If guardrails fail, mark escalation_required = true

Output strictly as JSON:
{
  "recommended_scenario": "A, B, or C",
  "guardrails_passed": true,
  "escalation_required": false,
  "executive_narrative": "Detailed HTML formatted narrative..."
}`;
// ═══════════════════════════════════════════════════════════════════
// REGISTRIES — Tools and agents selectable dynamically by the planner
// ═══════════════════════════════════════════════════════════════════
const TOOL_REGISTRY = {
    ad_campaigns_extractor: {
        id: 'ad_campaigns_extractor', icon: '\uD83D\uDCFA', name: 'Campaign Data Extractor', table: 'ad_campaigns.csv',
        why: 'The ad campaigns table is the primary source of truth for what the advertiser is requesting. We need the audience segment, platform mix, requested impressions, quoted CPM, and budget to build the full campaign economics.',
        rationale: 'Extract full campaign request: advertiser, audience segment, platform mix, impressions, CPM, budget, and Olli match rate',
        fields: ['advertiser_name', 'agency', 'audience_segment', 'platform_mix', 'campaign_type', 'requested_impressions', 'quoted_cpm', 'total_budget', 'region', 'olli_match_rate', 'currency'],
    },
    rate_cards_extractor: {
        id: 'rate_cards_extractor', icon: '\uD83D\uDCB0', name: 'Rate Card Extractor', table: 'rate_cards.csv',
        why: 'Rate cards are the system-of-record for ad inventory pricing. We need the floor CPM by platform, daypart, and audience tier. The deprecated status tells us if inventory is still actively sold.',
        rationale: 'Get official rate card CPMs, cost basis, inventory deprecation status, and currency for yield calculation',
        fields: ['platform', 'daypart', 'audience_tier', 'list_cpm', 'standard_cost', 'inventory_type', 'status', 'currency'],
    },
    inventory_capacity_extractor: {
        id: 'inventory_capacity_extractor', icon: '\uD83D\uDCE1', name: 'Inventory Capacity Extractor', table: 'inventory_capacity.csv',
        why: 'Inventory capacity reveals available ad impressions by platform and quarter. Critical for detecting oversell situations and verifying SCTE-35 signal readiness for live events.',
        rationale: 'Assess available impressions, fill rates, SCTE-35 configuration status, and detect oversell risk',
        fields: ['platform', 'daypart', 'quarter', 'total_avails', 'booked_impressions', 'fill_rate_pct', 'scte35_configured', 'content_event'],
    },
    advertiser_ios_extractor: {
        id: 'advertiser_ios_extractor', icon: '\uD83D\uDCC3', name: 'Insertion Order Extractor', table: 'advertiser_ios.csv',
        why: 'IO data validates existing advertiser commitments. A critical check is for expired IOs - insertion orders marked Active but whose flight end date has already passed.',
        rationale: 'Verify IO validity, detect expired-but-active IOs, check frequency caps and compliance tier',
        fields: ['io_id', 'campaign_id', 'io_start', 'io_end', 'committed_spend', 'frequency_cap', 'status', 'compliance_tier'],
    },
    delivery_incidents_extractor: {
        id: 'delivery_incidents_extractor', icon: '\u26A0\uFE0F', name: 'Delivery Incidents Extractor', table: 'delivery_incidents.csv',
        why: 'Delivery history directly impacts campaign risk. SCTE-35 failures mean dead air and lost revenue. Frequency breaches indicate ad repetition issues. Compliance violations flag regulatory exposure.',
        rationale: 'Evaluate ad delivery reliability, SCTE-35 signal failures, frequency breaches, and compliance incident history',
        fields: ['incident_type', 'platform', 'severity', 'region', 'resolution_days', 'revenue_impact_usd'],
    },
};

const AGENT_REGISTRY = {
    YieldAgent: {
        id: 'YieldAgent', icon: '\uD83D\uDCCA', name: 'Yield & Scenarios Agent',
        query: `# Step 1: Compute baseline campaign economics\nimpressions_rev = requested_impressions * quoted_cpm / 1000\ndelivery_cost = impressions * cost_per_mille\nyield_margin = (revenue - cost) / revenue\n\n# Step 2: Generate 3 scenarios\nScenario_A ('Maximize Reach'):  spread across platforms, accept lower CPM\nScenario_B ('Maximize Yield'):  concentrate premium, raise CPM to floor+15%\nScenario_C ('Compliance-First'): remove flagged inventory, zero risk\n\n# Step 3: Revenue & yield analysis\ncampaign_revenue = impressions * effective_cpm / 1000\nyield_pct = (revenue - delivery_cost) / revenue`,
        fields: ['scenario_A', 'scenario_B', 'scenario_C', 'yield_margin_pct', 'campaign_revenue'],
        why: 'The Yield Agent takes extracted data and builds complete campaign economics. It computes three structured scenarios: Maximize Reach, Maximize Yield, and Compliance-First.',
        rationale: 'Build baseline campaign economics and generate 3 structured scenarios with yield analysis',
    },
    ComplianceAgent: {
        id: 'ComplianceAgent', icon: '\uD83D\uDEE1\uFE0F', name: 'Compliance & Signal Agent',
        query: `# Rule Engine - 8 governance checks\nR_SCTE35_NOT_CONFIGURED:  scte35 must be True for live events\nR_COMPLIANCE_VIOLATION:   restricted product on wrong content/region\nR_INVENTORY_OVERSELL:     impressions <= 110% of remaining capacity\nR_EXPIRED_IO_ACTIVE:      io.end_date > today()\nR_BELOW_FLOOR_CPM:        quoted_cpm >= list_cpm * 0.80\nR_LOW_OLLI_MATCH:         olli_match_rate >= 40%\nR_FREQUENCY_CAP_RISK:     no historical frequency breaches\nR_CURRENCY_MISMATCH:      campaign.currency == rate_card.currency`,
        fields: ['RED_flags', 'AMBER_flags', 'GREEN_flags', 'governance_issues', 'approval_routing'],
        why: 'The Compliance Agent is the governance gatekeeper. It evaluates every campaign against 8+ rule families covering SCTE-35 readiness, regional broadcast laws, inventory capacity, and pricing floors.',
        rationale: 'Apply all governance rules including SCTE-35, compliance, capacity, and pricing floor checks',
    },
    RiskScoringAgent: {
        id: 'RiskScoringAgent', icon: '\u26A0\uFE0F', name: 'Risk Scoring Agent',
        query: `# Delivery Risk (0-10 composite)\nif scte35_not_configured: score += 5\nif historical_incidents > 3: score += 3\ndelivery_risk = 'High' if score >= 6\n\n# Yield Risk\nyield_risk = 'High' if margin < 0.35\n\n# Compliance Risk\ncompliance_risk = 'High' if red_flags > 0`,
        fields: ['delivery_risk', 'yield_risk', 'compliance_risk', 'composite_score'],
        why: 'The Risk Scoring Agent computes a multi-dimensional risk profile: Delivery Risk (SCTE-35 + signal reliability), Yield Risk (CPM vs floor), and Compliance Risk (regional broadcast laws).',
        rationale: 'Score 3 risk dimensions (delivery reliability, yield integrity, compliance posture)',
    },
    RecommendationAgent: {
        id: 'RecommendationAgent', icon: '\u2705', name: 'Recommendation Agent',
        query: `# Select best compliant scenario\ncompliant = [s for s in scenarios if not has_red(s)]\nbest = max(compliant, key=lambda s: s.campaign_revenue) if compliant else max(scenarios, key=lambda s: s.yield_margin)\nescalation_required = len(compliant) == 0`,
        fields: ['recommended_scenario', 'rationale', 'escalation_required', 'expected_margin'],
        why: 'Selects the optimal compliant scenario maximizing campaign revenue while respecting all governance rules, or escalates when no compliant path exists.',
        rationale: 'Select optimal compliant scenario or escalate when no compliant path exists',
    },
};

// Build default (fixed) execution plan — used when LLM is unavailable or returns invalid plan
function getDefaultExecutionPlan(ctx) {
    const { oppId, custId, marginFloor, region } = ctx;
    return [
        { step: 1, type: 'tool', id: 'ad_campaigns_extractor', ...TOOL_REGISTRY.ad_campaigns_extractor, query: `SELECT campaign_id, advertiser_name, agency,
       audience_segment, platform_mix, campaign_type,
       requested_impressions, quoted_cpm,
       total_budget, region, olli_match_rate, currency
FROM ad_campaigns
WHERE campaign_id = '${oppId}'` },
        { step: 2, type: 'tool', id: 'rate_cards_extractor', ...TOOL_REGISTRY.rate_cards_extractor, query: `SELECT platform, daypart, audience_tier,
       list_cpm, standard_cost, inventory_type,
       status, currency
FROM rate_cards
WHERE platform IN (
  SELECT platforms FROM ad_campaigns
  WHERE campaign_id = '${oppId}'
)` },
        { step: 3, type: 'tool', id: 'inventory_capacity_extractor', ...TOOL_REGISTRY.inventory_capacity_extractor, query: `SELECT platform, daypart, quarter,
       total_avails, booked_impressions,
       fill_rate_pct, scte35_configured, content_event
FROM inventory_capacity
WHERE platform IN (
  SELECT platforms FROM ad_campaigns
  WHERE campaign_id = '${oppId}'
)` },
        { step: 4, type: 'tool', id: 'advertiser_ios_extractor', ...TOOL_REGISTRY.advertiser_ios_extractor, query: `SELECT io_id, campaign_id, io_start,
       io_end, committed_spend, frequency_cap,
       status, compliance_tier
FROM advertiser_ios
WHERE campaign_id = '${oppId}'` },
        { step: 5, type: 'tool', id: 'delivery_incidents_extractor', ...TOOL_REGISTRY.delivery_incidents_extractor, query: `SELECT incident_type, platform, severity,
       region, resolution_days,
       revenue_impact_usd
FROM delivery_incidents
WHERE campaign_id = '${oppId}'` },
        { step: 6, type: 'agent', id: 'YieldAgent', ...AGENT_REGISTRY.YieldAgent },
        { step: 7, type: 'agent', id: 'ComplianceAgent', ...AGENT_REGISTRY.ComplianceAgent },
        { step: 8, type: 'agent', id: 'RiskScoringAgent', ...AGENT_REGISTRY.RiskScoringAgent },
    ];
}

// Map LLM plan_steps to executionPlan (only selected tools/agents, in order)
function buildExecutionPlanFromLLM(planSteps, ctx) {
    const { oppId, custId, marginFloor } = ctx;
    const steps = [];
    let stepNum = 0;
    const queryTemplates = {
        ad_campaigns_extractor: `SELECT campaign_id, advertiser_name, agency,
       audience_segment, platform_mix, campaign_type,
       requested_impressions, quoted_cpm,
       total_budget, region, olli_match_rate, currency
FROM ad_campaigns
WHERE campaign_id = '${oppId}'`,
        rate_cards_extractor: `SELECT platform, daypart, audience_tier,
       list_cpm, standard_cost, inventory_type,
       status, currency
FROM rate_cards
WHERE platform IN (
  SELECT platforms FROM ad_campaigns
  WHERE campaign_id = '${oppId}'
)`,
        inventory_capacity_extractor: `SELECT platform, daypart, quarter,
       total_avails, booked_impressions,
       fill_rate_pct, scte35_configured, content_event
FROM inventory_capacity
WHERE platform IN (
  SELECT platforms FROM ad_campaigns
  WHERE campaign_id = '${oppId}'
)`,
        advertiser_ios_extractor: `SELECT io_id, campaign_id, io_start,
       io_end, committed_spend, frequency_cap,
       status, compliance_tier
FROM advertiser_ios
WHERE campaign_id = '${oppId}'`,
        delivery_incidents_extractor: `SELECT incident_type, platform, severity,
       region, resolution_days,
       revenue_impact_usd
FROM delivery_incidents
WHERE campaign_id = '${oppId}'`,
    };
    for (const s of planSteps || []) {
        const type = (s.type || '').toLowerCase();
        const toolId = s.tool_id || s.id;
        if (!toolId) continue;
        stepNum++;
        if (type === 'tool') {
            const reg = TOOL_REGISTRY[toolId];
            if (!reg) continue;
            steps.push({
                step: stepNum, type: 'tool', id: toolId,
                ...reg,
                query: s.query || queryTemplates[toolId] || `SELECT * FROM ${reg.table} WHERE campaign_id = '${oppId}' OR customer_id = '${custId}'`,
                rationale: s.rationale || reg.rationale,
            });
        } else if (type === 'agent') {
            const reg = AGENT_REGISTRY[toolId];
            if (!reg) continue;
            steps.push({
                step: stepNum, type: 'agent', id: toolId,
                ...reg,
                query: s.query || reg.query,
                rationale: s.rationale || reg.rationale,
            });
        }
    }
    return steps.length ? steps : null;
}

// ═══════════════════════════════════════════════════════════════════
// ORCHESTRATOR ANIMATION — Full Tool-Aware Execution Flow
// ═══════════════════════════════════════════════════════════════════

async function runOrchestratorAnimation(deal) {
    if (elements.orchProgress) elements.orchProgress.style.width = '0%';
    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    // ─── Cytoscape Setup ───
    const cy = cytoscape({
        container: document.getElementById('cy'),
        minZoom: 0.3, maxZoom: 2, wheelSensitivity: 0.3,
        elements: [],
        style: [
            {
                selector: 'node', style: {
                    'background-color': '#ffffff', 'border-color': '#cbd5e1', 'border-width': 2,
                    'label': 'data(label)', 'text-wrap': 'wrap', 'text-max-width': '170px',
                    'text-valign': 'center', 'text-halign': 'center', 'color': '#0f172a',
                    'font-size': '10px', 'font-weight': '600', 'width': '190px', 'height': '52px',
                    'shape': 'round-rectangle',
                    'transition-property': 'border-color, border-width, background-color', 'transition-duration': '0.4s'
                }
            },
            { selector: 'node.orchestrator', style: { 'border-color': '#4f46e5', 'border-width': 2, 'background-color': '#eef2ff', 'color': '#312e81', 'font-size': '11px' } },
            { selector: 'node.planner', style: { 'border-color': '#7c3aed', 'border-width': 2, 'background-color': '#f5f3ff', 'color': '#5b21b6' } },
            { selector: 'node.tool', style: { 'border-color': '#0891b2', 'border-width': 2, 'background-color': '#ecfeff', 'color': '#155e75', 'shape': 'round-rectangle' } },
            { selector: 'node.tool-active', style: { 'border-color': '#06b6d4', 'border-width': 3, 'background-color': '#cffafe' } },
            { selector: 'node.tool-done', style: { 'border-color': '#059669', 'border-width': 2, 'background-color': '#ecfdf5', 'color': '#065f46' } },
            { selector: 'node.agent', style: { 'border-color': '#2563eb', 'border-width': 2, 'background-color': '#eff6ff', 'color': '#1e40af' } },
            { selector: 'node.agent-active', style: { 'border-color': '#2563eb', 'border-width': 3, 'background-color': '#dbeafe' } },
            { selector: 'node.agent-done', style: { 'border-color': '#059669', 'border-width': 2, 'background-color': '#ecfdf5', 'color': '#065f46' } },
            { selector: 'node.guardrails', style: { 'border-color': '#dc2626', 'border-width': 2, 'background-color': '#fef2f2', 'color': '#991b1b' } },
            { selector: 'node.synth', style: { 'border-color': '#d97706', 'border-width': 2, 'background-color': '#fffbeb', 'color': '#92400e', 'font-size': '11px' } },
            {
                selector: 'edge', style: {
                    'width': 2, 'line-color': '#e2e8f0', 'target-arrow-color': '#e2e8f0',
                    'target-arrow-shape': 'triangle', 'arrow-scale': 0.7, 'curve-style': 'bezier',
                    'line-style': 'dashed', 'line-dash-pattern': [8, 5], 'line-dash-offset': 0,
                    'opacity': 0.5, 'transition-property': 'line-color, target-arrow-color, opacity, width', 'transition-duration': '0.5s'
                }
            },
            { selector: 'edge.flowing', style: { 'line-color': '#3b82f6', 'target-arrow-color': '#3b82f6', 'opacity': 0.9, 'width': 2.5 } },
            { selector: 'edge.active', style: { 'line-color': '#2563eb', 'target-arrow-color': '#2563eb', 'line-style': 'solid', 'width': 2, 'opacity': 1 } },
            { selector: 'edge.toolEdge', style: { 'line-color': '#06b6d4', 'target-arrow-color': '#06b6d4', 'opacity': 0.7 } },
            { selector: 'edge.toolEdge.flowing', style: { 'line-color': '#22d3ee', 'target-arrow-color': '#22d3ee', 'opacity': 1, 'width': 2.5 } },
            { selector: 'edge.synthEdge', style: { 'line-color': '#d97706', 'target-arrow-color': '#d97706', 'opacity': 0.7 } },
            { selector: 'edge.synthEdge.flowing', style: { 'line-color': '#f59e0b', 'target-arrow-color': '#f59e0b', 'opacity': 1, 'width': 2.5 } },
        ],
        layout: { name: 'preset' }
    });

    let dashAnim = null;
    const startEdgeAnimation = () => { let o = 0; dashAnim = setInterval(() => { o = (o + 1) % 26; cy.edges('.flowing').style('line-dash-offset', -o); }, 60); };
    const stopEdgeAnimation = () => { if (dashAnim) { clearInterval(dashAnim); dashAnim = null; } };
    const runLayout = () => { cy.resize(); cy.layout({ name: 'breadthfirst', directed: true, spacingFactor: 1.3, fit: true, padding: 40, avoidOverlap: true }).run(); cy.center(); cy.fit(undefined, 40); };

    // Current running block (right panel): restored when user clicks outside graph. Pipeline updates this; node tap only changes panel.
    let currentLiveTitle = 'Awaiting Execution';
    let currentLiveHtml = "<span class='text-muted'>Click a campaign card to run the orchestrator.</span>";

    const setLiveOutput = (title, html, updateCurrent = true) => {
        if (elements.liveOutputTarget) elements.liveOutputTarget.textContent = title;
        if (elements.liveOutputContent) elements.liveOutputContent.innerHTML = html;
        if (updateCurrent) {
            currentLiveTitle = title;
            currentLiveHtml = html;
        }
    };

    const setLiveOutputRunning = (title, message) => {
        const html = `<div class="orch-current-running" role="status">
            <span class="spinner-border text-primary" aria-hidden="true"></span>
            <span>${message || title}</span>
        </div>`;
        setLiveOutput(title, html, true);
    };

    cy.on('tap', 'node', function (evt) {
        const d = evt.target.data('outputHtml');
        setLiveOutput(evt.target.data('rawName'), d || "<span class='text-muted'>No output yet.</span>", false);
    });

    cy.on('tap', function (evt) {
        if (evt.target === cy || evt.target.isBackground?.()) {
            setLiveOutput(currentLiveTitle, currentLiveHtml, false);
        }
    });

    // ─── Build deal context for the planner ───
    const cust = deal.account_summary.customer_name;
    const region = deal.account_summary.region;
    const oppId = deal.opportunity_id;
    const custId = deal.account_summary.customer_id || 'ADV-XXXX';
    const issues = deal.issues_summary || [];
    const scenarios = deal.scenarios || [];
    const scenarioTable = deal.scenario_comparison_table || [];
    const reds = issues.filter(i => i.severity === 'RED').length;
    const ambers = issues.filter(i => i.severity === 'AMBER').length;
    const baseline = deal.baseline_economics || {};
    const isEU = ['Germany', 'France', 'Poland'].includes(region);
    const curr = isEU ? '\u20ac' : '$';
    const marginFloor = isEU ? '33%' : region === 'US' ? '36%' : '35%';
    const fmtPct = v => v != null ? (v * 100).toFixed(1) + '%' : '--';
    const fmtK = v => v != null ? `${curr}${(v / 1000).toFixed(1)}K` : '--';
    const scA = scenarios.find(s => s.scenario_name === 'A');
    const scB = scenarios.find(s => s.scenario_name === 'B');
    const scC = scenarios.find(s => s.scenario_name === 'C');
    const defaultScenarioMix = scB?.platform_mix || scA?.platform_mix || scC?.platform_mix || {};

    const getDeadAirExposureHtml = () => {
        if (!issues.some(i => i.rule_id === 'R_SCTE35_NOT_CONFIGURED') || !deal.dead_air_risk) return '';
        const dar = deal.dead_air_risk;
        return `
        <div style="margin-top:10px;padding:10px;background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;">
            <div style="font-weight:700;color:#dc2626;font-size:0.78rem;">⚡ Dead Air Revenue Exposure</div>
            <div style="font-size:0.72rem;color:#44403c;margin-top:4px;">
                Platform: <strong>${dar.affected_platform}</strong> — ${dar.event}<br/>
                ${dar.estimated_breaks_per_game} breaks/game × $${(dar.avg_revenue_per_break / 1000).toFixed(0)}K/break × ${dar.games_in_flight} games =
                <strong style="color:#dc2626;">$${(dar.total_exposure / 1000000).toFixed(1)}M at risk</strong>
            </div>
        </div>`;
    };

    const getComplianceMatrixHtml = () => {
        if (!deal.compliance_detail) return '';
        const cd = deal.compliance_detail;
        return `
        <div style="margin-top:10px;padding:10px;background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;">
            <div style="font-weight:700;color:#dc2626;font-size:0.78rem;">🌐 Regional Compliance Matrix — ${cd.product_category}</div>
            ${(cd.flagged_feeds || []).map(f => `
            <div style="font-size:0.72rem;padding:4px 0;color:#44403c;">
                <span style="display:inline-block;padding:1px 6px;border-radius:4px;font-size:0.65rem;font-weight:700;color:#fff;background:${f.action === 'BLOCK' ? '#dc2626' : '#d97706'};margin-right:4px;">${f.action}</span>
                <strong>${f.region}</strong> — ${f.platform}: ${f.regulation}
            </div>`).join('')}
            <div style="font-size:0.68rem;color:#059669;margin-top:4px;">✓ Clean in ${(cd.clean_feeds || []).join(', ')}</div>
        </div>`;
    };

    const getFrequencyBreachHtml = () => {
        if (!deal.frequency_violation) return '';
        const fv = deal.frequency_violation;
        return `
        <div style="margin-top:10px;padding:10px;background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;">
            <div style="font-weight:700;color:#d97706;font-size:0.78rem;">📡 Cross-Platform Frequency Breach Detected</div>
            <div style="font-size:0.72rem;color:#44403c;margin-top:4px;">
                Viewer <code>${fv.viewer_id}</code> saw "${fv.ad_creative}" <strong>${fv.exposures.length}x in 45 minutes</strong> across ${[...new Set(fv.exposures.map(e => e.platform))].join(' + ')}.<br/>
                Cap: ${fv.frequency_cap} — Breached by ${fv.breach_count} exposures.<br/>
                <em>Without Olli cross-platform identity stitching, each platform counted this viewer separately.</em>
            </div>
        </div>`;
    };

    // ════════════════════════════════════════════════════════
    // PHASE 0: INTENT ANALYZER
    // ════════════════════════════════════════════════════════
    const intentHtml = `
      <div style="font-size:0.82rem;">
        <div style="font-weight:700;margin-bottom:10px;color:#312e81;">?? Intent Analysis Complete</div>
        <div style="background:#eef2ff;padding:12px 14px;border-radius:8px;margin-bottom:12px;border-left:3px solid #4f46e5;">
          <div style="font-weight:600;margin-bottom:6px;">Problem Statement</div>
          <div style="color:#44403c;line-height:1.6;">An ad campaign structuring request has been received for <strong>${cust}</strong> (Advertiser ID: <code>${custId}</code>) operating in the <strong>${region}</strong> market. The orchestrator must evaluate this campaign across CPM yield, compliance, delivery reliability, and IO governance to produce an optimal, policy-compliant recommendation.</div>
        </div>
        <div style="font-weight:600;margin-bottom:6px;">What Needs To Be Solved:</div>
        <div style="padding-left:4px;">
          <div style="padding:4px 0;color:#44403c;">1. <strong>Data Reconciliation</strong> - Pull and cross-reference data from 5 WBD systems (Olli Audience Graph, NEO Rate Cards, StreamX Inventory, IO Management, Delivery Monitoring).</div>
          <div style="padding:4px 0;color:#44403c;">2. <strong>Baseline Campaign Economics</strong> - Calculate requested impressions, quoted CPM, and total campaign revenue (${baseline.total_revenue ? fmtK(baseline.total_revenue) : 'pending'}).</div>
          <div style="padding:4px 0;color:#44403c;">3. <strong>Scenario Generation</strong> - Create 3 structured scenarios (Maximize Reach, Maximize Yield, Compliance-First).</div>
          <div style="padding:4px 0;color:#44403c;">4. <strong>Governance Compliance</strong> - Evaluate SCTE-35 readiness, regional broadcast compliance (220 markets), CPM floor enforcement, frequency cap validation.</div>
          <div style="padding:4px 0;color:#44403c;">5. <strong>Risk Assessment</strong> - Score delivery risk, yield risk, and compliance risk.</div>
          <div style="padding:4px 0;color:#44403c;">6. <strong>Recommendation</strong> - Select optimal compliant scenario maximizing campaign revenue, or escalate.</div>
        </div>
        <div style="margin-top:12px;background:#f8fafc;padding:10px 12px;border-radius:8px;font-size:0.76rem;">
          <strong>Available Data Sources:</strong> ad_campaigns.csv, rate_cards.csv, inventory_capacity.csv, advertiser_ios.csv, delivery_incidents.csv<br/>
          <strong>Available Agents:</strong> Yield Agent, Compliance &amp; Signal Agent, Risk Scoring Agent<br/>
          <strong>Target Output:</strong> Executive-ready campaign packet with scenario recommendation, governance flags, risk scores, and audit trail
        </div>
      </div>`;
    setLiveOutput('\ud83e\udde0 Intent Analyzer', intentHtml);
    if (elements.orchLog) elements.orchLog.textContent = `\ud83e\udde0 Intent Analyzer: Problem identified - structuring ad campaign for ${cust} in ${region} across 5 WBD systems...`;

    cy.add({ data: { id: 'intent', label: `\ud83e\udde0 Intent Analyzer\n${cust}`, rawName: '\ud83e\udde0 Intent Analyzer', outputHtml: intentHtml }, classes: 'orchestrator' });
    runLayout();
    if (elements.orchProgress) elements.orchProgress.style.width = '5%';
    await wait(1200);

    // ════════════════════════════════════════════════════════
    // PHASE 1: STRUCTURED PLANNER — Show the Plan
    // ════════════════════════════════════════════════════════
    cy.add({ data: { id: 'planner', label: '📋 Structured Planner\nBuilding plan...', rawName: '📋 Structured Planner' }, classes: 'planner' });
    cy.add({ data: { source: 'intent', target: 'planner' }, classes: 'flowing' });
    runLayout();
    startEdgeAnimation();
    if (elements.orchLog) elements.orchLog.textContent = `📋 Structured Planner: Creating execution plan with tools and agents...`;
    if (elements.orchProgress) elements.orchProgress.style.width = '10%';

    const planCtx = { oppId, custId, region, marginFloor, cust, reds, ambers, baseline: deal.baseline_economics || {}, issues: deal.issues_summary || [] };
    let executionPlan = getDefaultExecutionPlan(planCtx);
    let plannerIntent = '';
    let exclusionRationale = []; // { id, reason } for tools/agents not selected — from LLM

    try {
        setOrchLoading(true, 'Planner building plan…');
        setLiveOutputRunning('📋 Structured Planner', 'Planner building plan…');
        const { baseUrl, apiKey } = await openaiConfig({ defaultBaseUrls: ["https://api.openai.com/v1", "https://aipipe.org/openai/v1", "https://llmfoundry.straivedemo.com/openai/v1", "https://llmfoundry.straive.com/openai/v1", "https://openrouter.ai/api/v1", "https://aipipe.org/openrouter/v1", "https://llmfoundry.straivedemo.com/openrouter/v1", "https://llmfoundry.straive.com/openrouter/v1"] });
        const model = document.getElementById("model")?.value || "gpt-4o-mini";
        const dealSummary = `Campaign: ${oppId}. Advertiser: ${cust} (${custId}). Region: ${region}. Margin floor: ${marginFloor}. RED flags: ${reds}, AMBER: ${ambers}. Baseline revenue: ${baseline.total_revenue != null ? fmtK(baseline.total_revenue) : 'unknown'}, cost: ${baseline.total_cost != null ? fmtK(baseline.total_cost) : 'unknown'}. Issues: ${(deal.issues_summary || []).map(i => i.rule_id).join(', ') || 'none'}.`;
        const plannerPayload = {
            model,
            messages: [
                { role: "system", content: ORCHESTRATOR_PLANNER_PROMPT },
                { role: "user", content: `Create an execution plan for this ad campaign. Select only the tools and agents necessary for this specific problem. For every step you include, set "rationale" (why chosen). For every tool and agent you do NOT include, add an entry to "exclusion_rationale" with "id" and "reason" explaining why it was not needed.\n\n${dealSummary}` }
            ],
            response_format: { type: "json_object" },
            temperature: 0.2
        };
        const res = await fetch(`${baseUrl}/chat/completions`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
            body: JSON.stringify(plannerPayload)
        });
        const json = await res.json();
        const content = json.choices?.[0]?.message?.content;
        if (content) {
            const parsed = JSON.parse(content);
            plannerIntent = parsed.intent || '';
            if (Array.isArray(parsed.exclusion_rationale)) exclusionRationale = parsed.exclusion_rationale;
            const planSteps = parsed.plan_steps;
            const dynamicPlan = buildExecutionPlanFromLLM(planSteps, planCtx);
            if (dynamicPlan && dynamicPlan.length > 0) {
                executionPlan = dynamicPlan;
                if (elements.orchLog) elements.orchLog.textContent = `📋 Planner: Dynamic plan — ${executionPlan.filter(s => s.type === 'tool').length} tools, ${executionPlan.filter(s => s.type === 'agent').length} agents selected for this campaign.`;
            }
        }
    } catch (e) {
        console.warn("Planner LLM failed, using default plan:", e);
        if (elements.orchLog) elements.orchLog.textContent = `📋 Planner: Using default plan (${executionPlan.filter(s => s.type === 'tool').length} tools, ${executionPlan.filter(s => s.type === 'agent').length} agents).`;
    } finally {
        setOrchLoading(false);
    }

    // Friendly names for exclusion list (tools + agents)
    const friendlyName = (id) => (TOOL_REGISTRY[id]?.name || AGENT_REGISTRY[id]?.name || id);
    const convergenceFrame = `
<div style="margin-bottom:14px;padding:10px 12px;background:#fff7ed;border-radius:8px;border-left:3px solid #ff6600;">
    <div style="font-weight:700;font-size:0.74rem;color:#9a3412;">🔄 Why Convergence Matters for This Campaign</div>
    <div style="font-size:0.7rem;color:#57534e;margin-top:4px;line-height:1.5;">
        <strong>Before (Siloed):</strong> This ${cust} campaign would require 3 separate teams — TV sales pricing TNT/CNN inventory, a digital team managing Max pre-rolls, and a third team handling Discovery+ programmatic. Each team uses different data, different rate cards, and has no visibility into what the others sold. Result: overselling, frequency violations, pricing inconsistencies.<br/>
        <strong>After (Converged):</strong> One orchestrator queries all inventory simultaneously, enforces unified frequency caps via Olli, optimizes yield across platforms, and delivers a single auditable recommendation in seconds.
    </div>
</div>`;

    // Show the plan in the live output panel
    await wait(800);
    const planHtml = `
      <div style="font-size:0.82rem;">
        <div style="margin-bottom:6px;font-weight:700;color:#5b21b6;">📋 Execution Plan for ${oppId}</div>
        ${plannerIntent ? `<div style="margin-bottom:10px;padding:10px 12px;background:#f0fdfa;border-radius:8px;border-left:3px solid #0d9488;font-size:0.76rem;color:#134e4a;"><strong>Intent:</strong> ${plannerIntent}</div>` : ''}
        ${convergenceFrame}
        <div style="margin-bottom:14px;font-size:0.76rem;color:#57534e;line-height:1.5;">The planner analyzed the campaign for <strong>${cust}</strong> (${region}) and determined <strong>${executionPlan.filter(s => s.type === 'tool').length} data extraction tools</strong> and <strong>${executionPlan.filter(s => s.type === 'agent').length} analytical agents</strong> are required. Tools execute first (sequential), then agents (parallel).</div>
        <div style="margin-bottom:10px;padding:8px 10px;background:#f5f3ff;border-radius:8px;border-left:3px solid #7c3aed;">
          <div style="font-weight:600;font-size:0.74rem;color:#5b21b6;">🔧 Phase 1: Data Extraction</div>
          <div style="font-size:0.7rem;color:#57534e;margin-top:2px;">Sequential extraction. Each tool runs a filtered query for customer <code>${custId}</code> / opportunity <code>${oppId}</code>.</div>
        </div>
        ${executionPlan.filter(s => s.type === 'tool').map(s => `
          <div style="margin-bottom:10px;padding:10px 12px;background:#ecfeff;border-radius:8px;border-left:3px solid #06b6d4;">
            <div style="font-weight:700;font-size:0.78rem;color:#155e75;">${s.icon} Step ${s.step}: ${s.name}</div>
            <div style="font-size:0.68rem;color:#78716c;margin-top:2px;">Source: <code>${s.table}</code> → Extracts ${s.fields.length} fields</div>
            <div class="orch-code-block" style="margin-top:6px;margin-bottom:6px;">${s.query}</div>
            <div style="font-size:0.68rem;color:#44403c;line-height:1.5;"><strong>Why chosen for this campaign:</strong> ${s.rationale || s.why}</div>
          </div>
        `).join('')}
        <div style="margin-bottom:10px;margin-top:14px;padding:8px 10px;background:#eff6ff;border-radius:8px;border-left:3px solid #2563eb;">
          <div style="font-weight:600;font-size:0.74rem;color:#1e40af;">🤖 Phase 2: Agent Analysis</div>
          <div style="font-size:0.7rem;color:#57534e;margin-top:2px;">Agents receive extracted data and run in parallel. Each produces structured findings for the Guardrails and Synthesizer.</div>
        </div>
        ${executionPlan.filter(s => s.type === 'agent').map(s => `
          <div style="margin-bottom:10px;padding:10px 12px;background:#eff6ff;border-radius:8px;border-left:3px solid #2563eb;">
            <div style="font-weight:700;font-size:0.78rem;color:#1e40af;">${s.icon} Step ${s.step}: ${s.name}</div>
            <div style="font-size:0.68rem;color:#78716c;margin-top:2px;">Produces: ${s.fields.join(', ')}</div>
            <div class="orch-code-block" style="margin-top:6px;margin-bottom:6px;">${s.query}</div>
            <div style="font-size:0.68rem;color:#44403c;line-height:1.5;"><strong>Why chosen for this campaign:</strong> ${s.rationale || s.why}</div>
          </div>
        `).join('')}
        ${exclusionRationale.length > 0 ? `
        <div style="margin-top:16px;margin-bottom:8px;padding:8px 10px;background:#fef3c7;border-radius:8px;border-left:3px solid #d97706;">
          <div style="font-weight:700;font-size:0.74rem;color:#92400e;">🚫 Why these were not used (planner explanation)</div>
          <div style="font-size:0.7rem;color:#57534e;margin-top:4px;">The planner did not select the following tools/agents for this campaign. Reason from the LLM:</div>
        </div>
        ${exclusionRationale.map(ex => `
          <div style="margin-bottom:8px;padding:8px 12px;background:#fffbeb;border-radius:6px;border:1px solid #fcd34d;font-size:0.72rem;">
            <span style="font-weight:600;color:#92400e;">${friendlyName(ex.id)}</span>
            <span style="color:#78716c;"> — ${ex.reason || 'Not required for this campaign.'}</span>
          </div>
        `).join('')}
        ` : ''}
      </div>`;
    setLiveOutput('📋 Structured Planner', planHtml);
    const plannerNode = cy.getElementById('planner');
    if (plannerNode) {
        plannerNode.data('label', `📋 Structured Planner\n${executionPlan.length} steps planned`);
        plannerNode.data('outputHtml', planHtml);
    }

    stopEdgeAnimation();
    cy.edges().removeClass('flowing').addClass('active');
    if (elements.orchProgress) elements.orchProgress.style.width = '15%';
    await wait(1200);

    // ════════════════════════════════════════════════════════
    // PHASE 2: TOOL EXECUTION — Data Extraction from CSVs
    // ════════════════════════════════════════════════════════
    if (elements.orchLog) elements.orchLog.textContent = `🔧 Executing data extraction tools across 5 WBD systems...`;

    const toolSteps = executionPlan.filter(s => s.type === 'tool');
    const agentSteps = executionPlan.filter(s => s.type === 'agent');

    // Add tool nodes
    toolSteps.forEach((tool, i) => {
        cy.add({ data: { id: `tool_${i}`, label: `${tool.icon} ${tool.name}\nExtracting...`, rawName: `${tool.icon} ${tool.name}` }, classes: 'tool tool-active' });
        cy.add({ data: { source: 'planner', target: `tool_${i}` }, classes: 'toolEdge flowing' });
    });
    runLayout();
    startEdgeAnimation();

    // Build tool output by tool id (supports dynamic tool set)
    const getToolOutput = (toolId) => {
        const floorIssue = issues.find(i => i.rule_id === 'R_BELOW_FLOOR_CPM');
        const lowOlliIssue = issues.find(i => i.rule_id === 'R_LOW_OLLI_MATCH');
        const deprecatedIssue = issues.find(i => i.rule_id === 'R_DEPRECATED_INVENTORY');
        const freqIssue = issues.find(i => i.rule_id === 'R_FREQUENCY_CAP_RISK');
        const currencyIssue = issues.find(i => i.rule_id === 'R_CURRENCY_MISMATCH');
        const scteIssue = issues.find(i => i.rule_id === 'R_SCTE35_NOT_CONFIGURED');
        const oversellIssue = issues.find(i => i.rule_id === 'R_INVENTORY_OVERSELL');
        const expiredIoIssue = issues.find(i => i.rule_id === 'R_EXPIRED_IO_ACTIVE');
        const complianceIssue = issues.find(i => i.rule_id === 'R_COMPLIANCE_VIOLATION');

        const quotedCpm = floorIssue?.current_value || '$36.00';
        const floorCpm = floorIssue?.expected_value?.replace('>=', '') || '$39.00';
        const olliRate = lowOlliIssue?.current_value || '64%';
        const platformMixSummary = Object.entries(defaultScenarioMix).map(([p, pct]) => `${p} ${pct}%`).join(', ');
        const listCurrency = currencyIssue ? currencyIssue.expected_value : 'USD';
        const campaignCurrency = currencyIssue ? currencyIssue.current_value : listCurrency;
        const scte35Ready = scteIssue ? 'False' : 'True';

        const incidentTypeCount = (scteIssue ? 1 : 0) + (complianceIssue ? 1 : 0) + (freqIssue ? 1 : 0);
        const highSeverityCount = (scteIssue ? 1 : 0) + (complianceIssue ? 1 : 0);
        const estimatedRevenueImpact = ((scteIssue ? 120000 : 0) + (complianceIssue ? 95000 : 0) + (freqIssue ? 40000 : 0));

        const out = {
            ad_campaigns_extractor: {
                resultRows: `<table style="width:100%;border-collapse:collapse;font-size:0.7rem;margin:8px 0;"><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">campaign_id</td><td style="padding:4px 8px;">${oppId}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">advertiser_name</td><td style="padding:4px 8px;">${cust}</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">audience_segment</td><td style="padding:4px 8px;">Auto/Performance Audience</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">platform_mix</td><td style="padding:4px 8px;">${platformMixSummary || 'TNT 35%, Max 40%, Discovery+ 25%'}</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">quoted_cpm</td><td style="padding:4px 8px;">${quotedCpm}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">olli_match_rate</td><td style="padding:4px 8px;">${olliRate}</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">total_budget</td><td style="padding:4px 8px;">${baseline.total_revenue ? fmtK(baseline.total_revenue) : '--'}</td></tr></table>`,
                insight: `Campaign request loaded for ${cust}. Quoted CPM ${quotedCpm}, Olli match ${olliRate}, and platform mix across StreamX endpoints are ready for yield analysis.`
            },
            rate_cards_extractor: {
                resultRows: `<table style="width:100%;border-collapse:collapse;font-size:0.7rem;margin:8px 0;"><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">list_cpm (floor)</td><td style="padding:4px 8px;">${floorCpm}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">standard_cost</td><td style="padding:4px 8px;">${baseline.total_cost ? fmtK(baseline.total_cost * 0.42) : '--'}</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">deprecated_status</td><td style="padding:4px 8px;font-weight:700;color:${deprecatedIssue ? '#d97706' : '#059669'};">${deprecatedIssue ? 'Deprecated Inventory Referenced' : 'Active Inventory'}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">currency</td><td style="padding:4px 8px;">${campaignCurrency} vs ${listCurrency}</td></tr></table>`,
                insight: `${floorIssue ? `Quoted CPM ${quotedCpm} is below floor ${floorCpm}.` : 'Quoted CPM is aligned to floor pricing.'} ${deprecatedIssue ? 'Deprecated inventory reference detected.' : 'No deprecated inventory detected.'}`
            },
            inventory_capacity_extractor: {
                resultRows: `<table style="width:100%;border-collapse:collapse;font-size:0.7rem;margin:8px 0;"><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">total_avails</td><td style="padding:4px 8px;">52.4M</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">fill_rate_pct</td><td style="padding:4px 8px;">${oversellIssue ? '98%' : '84%'}</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">scte35_configured</td><td style="padding:4px 8px;font-weight:700;color:${scteIssue ? '#dc2626' : '#059669'};">${scte35Ready}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">content_event</td><td style="padding:4px 8px;">${scteIssue ? 'TNT NBA Playoffs Live Feed' : 'Cross-platform Primetime Slate'}</td></tr></table>`,
                insight: `${scteIssue ? 'SCTE-35 markers are not configured for live inventory and require remediation.' : 'SCTE-35 readiness validated for the selected inventory.'} ${oversellIssue ? 'Requested impressions exceed available capacity.' : 'No oversell signal detected.'}`
            },
            advertiser_ios_extractor: {
                resultRows: `<table style="width:100%;border-collapse:collapse;font-size:0.7rem;margin:8px 0;"><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">io_status</td><td style="padding:4px 8px;font-weight:700;color:${expiredIoIssue ? '#dc2626' : '#059669'};">${expiredIoIssue ? 'Active (Expired Flight)' : 'Active'}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">flight_dates</td><td style="padding:4px 8px;">2026-04-01 to 2026-06-30</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">frequency_cap</td><td style="padding:4px 8px;">${freqIssue ? '8/day (breach risk)' : '5/day'}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">compliance_tier</td><td style="padding:4px 8px;">${complianceIssue ? 'Restricted Review' : 'Standard'}</td></tr></table>`,
                insight: `${expiredIoIssue ? 'Detected an expired-but-active IO that needs cleanup before activation.' : 'IO status and flight dates are valid.'} ${freqIssue ? 'Frequency cap breach pattern detected from historical delivery.' : 'Frequency cap posture is stable.'}`
            },
            delivery_incidents_extractor: {
                resultRows: `<table style="width:100%;border-collapse:collapse;font-size:0.7rem;margin:8px 0;"><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">incident_types</td><td style="padding:4px 8px;">${incidentTypeCount}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">high_severity</td><td style="padding:4px 8px;">${highSeverityCount}</td></tr><tr style="background:#f0fdfa;"><td style="padding:4px 8px;font-weight:600;color:#155e75;">frequency_breach_events</td><td style="padding:4px 8px;">${freqIssue ? 2 : 0}</td></tr><tr><td style="padding:4px 8px;font-weight:600;color:#155e75;">revenue_impact_usd</td><td style="padding:4px 8px;">$${estimatedRevenueImpact.toLocaleString()}</td></tr></table>`,
                insight: `Delivery reliability profile prepared with incident counts, severity posture, and estimated revenue impact for risk scoring.`
            },
        };
        return out[toolId] || { resultRows: `<table style="width:100%;border-collapse:collapse;font-size:0.7rem;"><tr><td style="padding:4px 8px;">Data extracted for ${toolId}</td></tr></table>`, insight: 'Extraction complete.' };
    };

    // Simulate tool execution with enriched data visuals
    for (let i = 0; i < toolSteps.length; i++) {
        const tool = toolSteps[i];
        setLiveOutputRunning(`${tool.icon} ${tool.name}`, `Extracting from ${tool.table}…`);
        const output = getToolOutput(tool.id);
        await wait(800);

        const extractHtml = `
          <div style="font-size:0.82rem;">
            <div style="font-weight:700;margin-bottom:4px;color:#155e75;">${tool.icon} ${tool.name}</div>
            <div style="font-size:0.68rem;color:#78716c;margin-bottom:2px;">Source: <code>${tool.table}</code> \u2022 Customer: <code>${custId}</code></div>
            <div style="font-size:0.7rem;color:#57534e;margin-bottom:6px;line-height:1.5;"><strong>Why:</strong> ${tool.why}</div>
            <div class="orch-code-block" style="margin-bottom:8px;"><span class="code-comment">-- Querying ${tool.table}</span>\n${tool.query}</div>
            <div style="font-size:0.72rem;color:#059669;font-weight:600;">\u2713 Query returned 1 row, ${tool.fields.length} fields extracted</div>
            <div style="font-weight:600;font-size:0.72rem;margin-top:8px;margin-bottom:2px;color:#155e75;">Extracted Data:</div>
            ${output.resultRows}
            <div style="background:#fffbeb;padding:8px 10px;border-radius:6px;font-size:0.72rem;color:#92400e;margin-top:6px;line-height:1.5;">
              <strong>\ud83d\udca1 Early Insight:</strong> ${output.insight}
            </div>
          </div>`;

        const node = cy.getElementById(`tool_${i}`);
        if (node) {
            node.data('label', `${tool.icon} ${tool.name}\n\u2713 ${tool.fields.length} fields`);
            node.removeClass('tool-active').addClass('tool-done');
            node.data('outputHtml', extractHtml);
        }
        const edge = cy.edges(`[target = "tool_${i}"]`);
        if (edge) edge.removeClass('flowing').addClass('active');

        setLiveOutput(`${tool.icon} ${tool.name}`, extractHtml);
        if (elements.orchLog) elements.orchLog.textContent = `\u2713 Step ${i + 1}: ${tool.name} extracted ${tool.fields.length} fields from ${tool.table}`;
        if (elements.orchProgress) elements.orchProgress.style.width = `${15 + (i + 1) * 8}%`;
    }

    stopEdgeAnimation();
    await wait(600);

    // ════════════════════════════════════════════════════════
    // PHASE 3: AGENT EXECUTION — Analysis & Processing
    // ════════════════════════════════════════════════════════
    if (elements.orchLog) elements.orchLog.textContent = `🤖 Dispatching ${agentSteps.length} analytical agents in parallel...`;
    setOrchLoading(true, 'Agents analyzing…');
    setLiveOutputRunning('🤖 Agents', 'Agents analyzing…');

    agentSteps.forEach((agent, i) => {
        cy.add({ data: { id: `agent_${i}`, label: `${agent.icon} ${agent.name}\nProcessing...`, rawName: `${agent.icon} ${agent.name}` }, classes: 'agent agent-active' });
        // Connect tools to agents
        toolSteps.forEach((_, ti) => {
            cy.add({ data: { source: `tool_${ti}`, target: `agent_${i}` }, classes: 'flowing' });
        });
    });
    runLayout();
    startEdgeAnimation();
    if (elements.orchProgress) elements.orchProgress.style.width = '60%';

    // Try LLM for agents, fallback to deterministic
    try {
        const { baseUrl, apiKey } = await openaiConfig({
            defaultBaseUrls: [
                "https://api.openai.com/v1",
                "https://aipipe.org/openai/v1",
                "https://llmfoundry.straivedemo.com/openai/v1",
                "https://llmfoundry.straive.com/openai/v1",
                "https://openrouter.ai/api/v1",
                "https://aipipe.org/openrouter/v1",
                "https://llmfoundry.straivedemo.com/openrouter/v1",
                "https://llmfoundry.straive.com/openrouter/v1",
            ]
        });
        const model = document.getElementById("model")?.value || "gpt-4o-mini";

        const executeAgent = async (agent, index) => {
            const prompt = AGENT_EXECUTION_PROMPT.replace('{ROLE}', `${agent.name}: ${agent.rationale}`) + `\n\nCampaign Data:\n${JSON.stringify({ opportunity: oppId, customer: cust, region, economics: deal.baseline_economics, issues: deal.issues_summary, scenarios: deal.scenario_comparison_table || deal.scenarios, risk: deal.risk_summary })}`;
            try {
                const res = await fetch(`${baseUrl}/chat/completions`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
                    body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], response_format: { type: "json_object" }, temperature: 0.3 })
                });
                const json = await res.json();
                return JSON.parse(json.choices[0].message.content);
            } catch (e) {
                console.error(`Agent ${agent.id} failed:`, e);
                return null;
            }
        };

        const agentResults = await Promise.all(agentSteps.map((a, i) => executeAgent(a, i)));

        // Update agent nodes
        agentSteps.forEach((agent, i) => {
            const result = agentResults[i];
            const node = cy.getElementById(`agent_${i}`);
            if (node && result) {
                node.data('label', `${agent.icon} ${agent.name}\n\u2713 ${result.trace_value || 'Done'}`);
                node.removeClass('agent-active').addClass('agent-done');
                let contextualBlocks = '';
                if (agent.id === 'ComplianceAgent') {
                    contextualBlocks += getDeadAirExposureHtml();
                    contextualBlocks += getComplianceMatrixHtml();
                } else if (agent.id === 'RiskScoringAgent') {
                    contextualBlocks += getFrequencyBreachHtml();
                }

                const agentHtml = `
                  <div style="font-size:0.82rem;">
                    <div style="font-weight:700;margin-bottom:4px;color:#1e40af;">${agent.icon} ${agent.name}</div>
                    <div style="font-size:0.7rem;color:#57534e;margin-bottom:6px;line-height:1.5;"><strong>Purpose:</strong> ${agent.why}</div>
                    ${result.trace_value ? `<div style="display:inline-block;padding:4px 12px;border-radius:12px;font-size:0.74rem;font-weight:700;color:#1e40af;background:#eff6ff;margin-bottom:8px;">${result.trace_value}</div>` : ''}
                    ${result.code_executed ? `<div style="font-weight:600;font-size:0.7rem;color:#475569;margin-bottom:4px;">Code Executed:</div><div class="orch-code-block" style="margin-bottom:10px;">${result.code_executed}</div>` : `<div style="font-weight:600;font-size:0.7rem;color:#475569;margin-bottom:4px;">Operations:</div><div class="orch-code-block" style="margin-bottom:10px;">${agent.query}</div>`}
                    ${result.data_used ? `<div style="font-size:0.7rem;color:#64748b;margin-bottom:8px;">\ud83d\udcc1 <strong>Data analyzed:</strong> ${result.data_used}</div>` : ''}
                    <div style="font-weight:600;font-size:0.72rem;color:#1e40af;margin-bottom:4px;">Findings:</div>
                    ${(result.findings || []).map(f => `<div style="padding:6px 8px;margin-bottom:4px;background:#f8fafc;border-radius:6px;border-left:3px solid #2563eb;font-size:0.78rem;line-height:1.5;">${f}</div>`).join('')}
                    ${contextualBlocks}
                  </div>`;
                node.data('outputHtml', agentHtml);
                setLiveOutput(node.data('rawName'), agentHtml);
            } else if (node) {
                node.data('label', `${agent.icon} ${agent.name}\n✓ Done`);
                node.removeClass('agent-active').addClass('agent-done');
            }
        });

        setOrchLoading(false);
        stopEdgeAnimation();
        cy.edges('.flowing').removeClass('flowing').addClass('active');
        if (elements.orchProgress) elements.orchProgress.style.width = '75%';
        await wait(600);

        // ════════════════════════════════════════════════════════
        // PHASE 4: AGGREGATOR + GUARDRAILS + SYNTHESIS
        // ════════════════════════════════════════════════════════
        if (elements.orchLog) elements.orchLog.textContent = `⚡ Aggregating findings → Guardrails check → Final recommendation...`;
        setOrchLoading(true, 'Synthesizing recommendation…');

        cy.add({ data: { id: 'guardrails', label: '🛡️ Guardrails\nValidating...', rawName: '🛡️ Guardrails' }, classes: 'guardrails' });
        cy.add({ data: { id: 'synth', label: '⚡ Synthesizer\nAggregating...', rawName: '⚡ Synthesizer', outputHtml: '<span class="typing-cursor"></span> Aggregating...' }, classes: 'synth' });
        agentSteps.forEach((_, i) => {
            cy.add({ data: { source: `agent_${i}`, target: 'guardrails' }, classes: 'synthEdge flowing' });
        });
        cy.add({ data: { source: 'guardrails', target: 'synth' }, classes: 'synthEdge flowing' });
        runLayout();
        startEdgeAnimation();

        if (elements.orchProgress) elements.orchProgress.style.width = '85%';
        await wait(800);

        // Guardrails visual
        const guardrailsHtml = `
          <div style="font-size:0.82rem;">
            <div style="font-weight:700;margin-bottom:8px;color:#991b1b;">Guardrails - Converged Compliance Check</div>
            <div style="font-size:0.72rem;color:#44403c;margin-bottom:8px;">
                Evaluated campaign across <strong>220 broadcast markets</strong>,
                <strong>${Object.keys(defaultScenarioMix).length || 3} platforms</strong>,
                and <strong>8 governance rules</strong>.
            </div>
            <div style="padding:6px 0;">
                <span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:0.7rem;font-weight:700;color:${reds > 0 ? '#dc2626' : '#059669'};background:${reds > 0 ? '#fef2f2' : '#ecfdf5'}">
                    ${reds > 0 ? `${reds} RED FLAGS - BLOCK` : 'NO RED FLAGS'}
                </span>
            </div>
            <div style="padding:6px 0;">
                <span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:0.7rem;font-weight:700;color:#d97706;background:#fffbeb">
                    ${ambers} AMBER - VP REVIEW
                </span>
            </div>
            <div class="orch-code-block" style="margin-top:8px;margin-bottom:8px;"># WBD Converged Governance Rules
if live_event AND NOT scte35_configured:
    flag = RED -> guaranteed dead air
if product_category IN ['Alcohol','Gambling'] AND region IN blocked_regions:
    flag = RED -> broadcast law violation
if quoted_cpm < floor_cpm * 0.80:
    flag = AMBER -> yield leakage
if olli_match_rate < 0.40:
    flag = AMBER -> audience underdelivery
if frequency_breaches_last_90d > 3:
    flag = AMBER -> repetition risk</div>
            <div style="font-size:0.72rem;color:${reds > 0 ? '#dc2626' : '#059669'};font-weight:600;">
                -> ${reds > 0 ? 'Escalation required - campaign cannot proceed without resolution' : 'All guardrails passed - campaign cleared for booking via NEO'}
            </div>
          </div>`;
        const grNode = cy.getElementById('guardrails');
        if (grNode) {
            grNode.data('label', `Guardrails\n${reds > 0 ? `${reds} RED` : 'Passed'}`);
            grNode.data('outputHtml', guardrailsHtml);
        }
        setLiveOutput('Guardrails', guardrailsHtml);
        await wait(600);

        // ─── SYNTHESIS with LLM Streaming ───
        if (elements.orchProgress) elements.orchProgress.style.width = '90%';
        if (elements.recScenario) elements.recScenario.textContent = "Analyzing...";
        if (elements.execNarrative) elements.execNarrative.innerHTML = "<span class='text-muted'><em>Agent Zero synthesizing final recommendation...</em></span>";

        const synthBody = {
            model,
            messages: [
                { role: "system", content: SYNTHESIZER_PROMPT },
                { role: "user", content: `Campaign: ${oppId} - ${cust} (${region})\nAgent Findings:\n${JSON.stringify(agentResults, null, 2)}\nGovernance: ${reds} RED, ${ambers} AMBER flags\nScenarios: ${JSON.stringify(deal.scenario_comparison_table || deal.scenarios)}` }
            ],
            response_format: { type: "json_object" },
            stream: true,
            temperature: 0.4
        };

        setLiveOutputRunning('⚡ Synthesizer', 'Synthesizing recommendation…');

        for await (const { content, error } of asyncLLM(`${baseUrl}/chat/completions`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
            body: JSON.stringify(synthBody),
        })) {
            if (error) throw error;
            if (!content) continue;
            const parsed = parse(content);
            if (!parsed) continue;

            const synthNode = cy.getElementById('synth');
            if (parsed.recommended_scenario) {
                if (elements.recScenario) elements.recScenario.textContent = `Scenario ${parsed.recommended_scenario}`;
                if (synthNode) synthNode.data('label', `⚡ Synthesizer\nSelected: ${parsed.recommended_scenario}`);
            }
            if (parsed.executive_narrative) {
                const html = `<strong>Agent Zero Resolution:</strong><br/>${parsed.executive_narrative}<span class="typing-cursor">|</span>`;
                if (elements.execNarrative) elements.execNarrative.innerHTML = html;
                if (synthNode) synthNode.data('outputHtml', html);
                setLiveOutput('⚡ Synthesizer', html);
            }
        }

        // ─── Finalize ───
        setOrchLoading(false);
        stopEdgeAnimation();
        cy.edges('.flowing').removeClass('flowing').addClass('active');
        if (elements.orchProgress) elements.orchProgress.style.width = '100%';
        if (elements.orchLog) elements.orchLog.textContent = `✓ Agent Zero: Plan executed → ${toolSteps.length} tools + ${agentSteps.length} agents → Guardrails passed → Recommendation delivered.`;

        const cursor = elements.execNarrative?.querySelector('.typing-cursor');
        if (cursor) cursor.remove();
        const synthNodeFinal = cy.getElementById('synth');
        if (synthNodeFinal) {
            synthNodeFinal.data('outputHtml', synthNodeFinal.data('outputHtml')?.replace('<span class="typing-cursor">|</span>', ''));
            setLiveOutput('⚡ Synthesizer', synthNodeFinal.data('outputHtml'));
        }

    } catch (e) {
        // ─── FALLBACK: Deterministic execution ───
        setOrchLoading(false);
        stopEdgeAnimation();
        console.error("LLM Error:", e);

        // Still show agent results deterministically (works for any agent in registry)
        agentSteps.forEach((agent, i) => {
            const node = cy.getElementById(`agent_${i}`);
            if (node) {
                node.removeClass('agent-active').addClass('agent-done');
                let fallbackHtml = '';
                if (agent.id === 'YieldAgent') {
                    const sc = deal.scenarios || [];
                    fallbackHtml = `<div style="font-size:0.82rem;"><strong>${agent.icon} ${agent.name}</strong><br/>` +
                        (sc.length
                            ? sc.map(s => `<div style="padding:4px 0;">Scenario ${s.scenario_name}: Yield ${(s.gross_margin_pct * 100).toFixed(1)}%, Revenue ${formatCurrency(s.total_revenue, region)}, eCPM ${s.effective_cpm != null ? '$' + s.effective_cpm.toFixed(2) : '--'}</div>`).join('')
                            : 'Scenarios computed.') + '</div>';
                } else if (agent.id === 'ComplianceAgent') {
                    fallbackHtml = `<div style="font-size:0.82rem;"><strong>${agent.icon} ${agent.name}</strong><br/>${reds} RED flags, ${ambers} AMBER flags<br/>${issues.filter(iss => iss.severity !== 'GREEN').map(iss => `<div style="padding:2px 0;">- [${iss.severity}] ${iss.description}</div>`).join('')}${getDeadAirExposureHtml()}${getComplianceMatrixHtml()}</div>`;
                } else if (agent.id === 'RiskScoringAgent') {
                    fallbackHtml = `<div style="font-size:0.82rem;"><strong>${agent.icon} ${agent.name}</strong><br/>Delivery/Yield/Compliance risk scored. ${deal.risk_summary ? Object.entries(deal.risk_summary).map(([k, v]) => `${k}: ${v}`).join('; ') : 'Analysis complete (cached).'}${getFrequencyBreachHtml()}</div>`;
                } else if (agent.id === 'RecommendationAgent') {
                    const rec = deal.recommendation;
                    fallbackHtml = `<div style="font-size:0.82rem;"><strong>${agent.icon} ${agent.name}</strong><br/>${rec ? `Scenario ${rec.recommended_scenario || 'B'}; ${rec.rationale || 'Optimal compliant path.'}` : 'Recommendation computed (cached).'}</div>`;
                } else {
                    fallbackHtml = `<div style="font-size:0.82rem;"><strong>${agent.icon} ${agent.name}</strong><br/>${agent.rationale || 'Analysis complete (cached).'}</div>`;
                }
                node.data('label', `${agent.icon} ${agent.name}\n✓ Done`);
                node.data('outputHtml', fallbackHtml);
            }
        });

        cy.edges('.flowing').removeClass('flowing').addClass('active');
        if (elements.orchLog) elements.orchLog.textContent = `LLM unavailable. Using cached campaign analysis for ${oppId}.`;
        if (elements.recScenario) elements.recScenario.textContent = `Scenario ${deal.recommendation?.recommended_scenario || "B"}`;
        if (elements.execNarrative) elements.execNarrative.innerHTML = `<strong>Cached Assessment:</strong><br/>${deal.executive_narrative || deal.recommendation?.rationale || "No cached narrative."}`;
    }
}

// Format Currency Utility
function formatCurrency(amount, region) {
    if (amount == null || Number.isNaN(Number(amount))) return '--';
    const symbol = ['Germany', 'France', 'Poland'].includes(region) ? '\u20ac' : '$';
    return `${symbol}${(Number(amount) / 1000).toFixed(1)}K`;
}

// Render the exact detail payloads
function renderDealDetails(deal) {
    // Ensure content body is visible
    elements.dealDetails.style.display = 'block';

    // 1. Header
    const region = deal.account_summary.region || 'Unknown';
    elements.dealHeadline.textContent = `${deal.account_summary.customer_name} — ${region}`;
    elements.dealIdBadge.textContent = deal.opportunity_id;

    elements.complexityValue.textContent = deal.approval_routing_summary || 'Standard';

    const approvals = deal.required_approvals && deal.required_approvals.length > 0
        ? deal.required_approvals.join(', ')
        : 'None';
    elements.approvalsValue.textContent = approvals;

    const score = deal.confidence_score ? Math.round(deal.confidence_score * 100) : '--';
    elements.confidenceValue.textContent = `${score}%`;

    const issueCounts = deal.issue_summary_counts || { RED: 0, AMBER: 0, GREEN: 0 };
    const baseline = deal.baseline_economics || {};
    const baselineYield = baseline.gross_margin_pct != null ? `${(baseline.gross_margin_pct * 100).toFixed(1)}%` : '--';
    const baselineRevenue = baseline.total_revenue != null ? formatCurrency(baseline.total_revenue, region) : '--';
    if (elements.problemStatementText) {
        elements.problemStatementText.textContent = `Campaign ${deal.opportunity_id} for ${deal.account_summary.customer_name} in ${region}: maximize cross-platform yield while maintaining compliance and delivery reliability. Baseline campaign revenue is ${baselineRevenue} at ${baselineYield} yield. Current governance profile: ${issueCounts.RED} RED and ${issueCounts.AMBER} AMBER findings.`;
    }

    // 2. Recommend (Will be populated by LLM during the Orchestrator Animation, or overwritten here if static fallback is needed quickly)
    // To ensure the animation visually builds it, we purposely leave it empty or show a loading state on initial renderDealDetails
    elements.recScenario.textContent = `--`;
    elements.execNarrative.innerHTML = `<span class="text-muted">Awaiting LLM response...</span>`;

    // 3. Scenario Table
    elements.scenarioTableBody.innerHTML = '';
    const scenariosByName = Object.fromEntries((deal.scenarios || []).map(s => [s.scenario_name, s]));
    if (deal.scenario_comparison_table) {
        deal.scenario_comparison_table.forEach(sc => {
            const tr = document.createElement('tr');
            const isRec = sc.scenario === deal.recommendation.recommended_scenario;
            const scenarioPayload = scenariosByName[sc.scenario] || {};
            let platformMixCell = '<span class="text-muted" style="font-size:0.75rem;">N/A</span>';

            if (scenarioPayload.platform_mix) {
                const barHtml = Object.entries(scenarioPayload.platform_mix)
                    .map(([platform, pct]) => `<div style="width:${pct}%;background:${PLATFORM_MIX_COLORS[platform] || '#64748b'};height:100%;display:inline-block;" title="${platform}: ${pct}%"></div>`)
                    .join('');
                const legend = Object.entries(scenarioPayload.platform_mix)
                    .map(([platform, pct]) => `${platform}:${pct}%`)
                    .join(' ');
                platformMixCell = `<div style="width:140px;height:12px;border-radius:6px;overflow:hidden;display:flex;">${barHtml}</div><div style="font-size:0.6rem;color:#64748b;margin-top:2px;line-height:1.3;">${legend}</div>`;
            }

            tr.innerHTML = `
                <td><strong>${sc.scenario}</strong> ${isRec ? '<span style="color:var(--accent-blue);font-size:0.75em;margin-left:6px;font-weight:bold;">(REC)</span>' : ''}</td>
                <td>${(sc.margin * 100).toFixed(1)}%</td>
                <td>${formatCurrency(scenarioPayload.total_revenue || sc.lifetime_profit, region)}</td>
                <td>${platformMixCell}</td>
                <td>${sc.requires_cfo ? '<span class="badge bg-warning text-dark px-2">Yes</span>' : 'No'}</td>
                <td>${sc.tender_flag ? '<span class="badge bg-danger px-2">Yes</span>' : 'No'}</td>
            `;
            elements.scenarioTableBody.appendChild(tr);
        });
    }

    // 4. Governance & Issues
    const counts = issueCounts;
    elements.countRed.textContent = counts.RED;
    elements.countAmber.textContent = counts.AMBER;
    elements.countGreen.textContent = counts.GREEN;

    elements.issuesList.innerHTML = '';
    if (deal.issues_summary && deal.issues_summary.length > 0) {
        deal.issues_summary.forEach(iss => {
            if (iss.severity === 'GREEN') return; // Hide standard pass logic
            const li = document.createElement('li');
            li.className = `p-3 rounded-3 mb-2 ${iss.severity === 'RED' ? 'bg-danger bg-opacity-10 border-start border-danger border-4' : 'bg-warning bg-opacity-10 border-start border-warning border-4'}`;
            li.innerHTML = `<strong>${iss.description}</strong><br/><span class="text-muted small">Action: ${iss.recommended_action}</span>`;
            elements.issuesList.appendChild(li);
        });
    }

    // 5. Audits
    elements.auditList.innerHTML = '';
    if (deal.audit_refs && deal.audit_refs.length > 0) {
        deal.audit_refs.forEach(ref => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="bi bi-shield-check text-primary me-2"></i> ${ref}`;
            elements.auditList.appendChild(li);
        });
    } else {
        elements.auditList.innerHTML = '<li><i class="bi bi-check-circle text-success me-2"></i> No significant structural edits required (Clean Profile).</li>';
    }
}

// Search Functionality & Event Listeners
function setupEventListeners() {
    elements.searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = state.data.filter(d =>
            d.opportunity_id.toLowerCase().includes(term) ||
            d.account_summary.customer_name.toLowerCase().includes(term) ||
            d.account_summary.region.toLowerCase().includes(term)
        );
        renderDemoCards(filtered);
    });

    if (elements.orchToggleBtn) {
        elements.orchToggleBtn.addEventListener('click', () => {
            const view = elements.orchestratorView;
            if (view.style.display === 'none') {
                view.style.display = 'flex';
                elements.orchToggleIcon.style.transform = 'rotate(0deg)';
            } else {
                view.style.display = 'none';
                elements.orchToggleIcon.style.transform = 'rotate(-90deg)';
            }
        });
    }

    // Use event delegation for the deal cards
    elements.demoCards.addEventListener('click', (e) => {
        const button = e.target.closest('button[data-run-demo]');
        if (button) {
            const id = button.getAttribute('data-run-demo');
            selectDeal(id);
        }
    });

    // Configure LLM Hook
    // Form event hooks (hidden from UI but used by script for configuration)
    const configureBtn = document.getElementById('configure-llm');
    if (configureBtn) {
        configureBtn.addEventListener('click', async () => await openaiConfig({ show: true }));
    }

    // Data Modal — fetch and display actual CSVs from data/ folder
    const csvFiles = ['ad_campaigns', 'advertiser_ios', 'inventory_capacity', 'rate_cards', 'delivery_incidents'];
    const csvCache = {};

    const dataModal = document.getElementById('dataModal');
    if (dataModal) {
        dataModal.addEventListener('show.bs.modal', async () => {
            const badge = document.getElementById('dataRowCount');
            if (badge) badge.textContent = 'Loading…';

            for (const name of csvFiles) {
                if (!csvCache[name]) {
                    try {
                        const resp = await fetch(`data/${name}.csv`);
                        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                        const text = await resp.text();
                        csvCache[name] = parseCSV(text);
                    } catch (e) {
                        console.error(`Failed to load data/${name}.csv:`, e);
                        csvCache[name] = [];
                    }
                }
                renderCSVTable(`csv-${name}`, csvCache[name]);
            }

            if (badge) {
                const total = csvFiles.reduce((s, n) => s + (csvCache[n]?.length || 0), 0);
                badge.textContent = `${total} total rows across 5 tables`;
            }
        });
    }

    // Simple CSV parser (handles quoted fields with commas)
    function parseCSV(text) {
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length < 2) return [];
        const headers = splitCSVLine(lines[0]);
        const rows = [];
        for (let i = 1; i < lines.length; i++) {
            const values = splitCSVLine(lines[i]);
            const obj = {};
            headers.forEach((h, idx) => { obj[h] = values[idx] || ''; });
            rows.push(obj);
        }
        return rows;
    }

    function splitCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') { inQuotes = !inQuotes; }
            else if (ch === ',' && !inQuotes) { result.push(current.trim()); current = ''; }
            else { current += ch; }
        }
        result.push(current.trim());
        return result;
    }

    function renderCSVTable(tableId, allRows) {
        const MAX = 10;
        const table = document.getElementById(tableId);
        if (!table) return;
        const thead = table.querySelector('thead tr');
        const tbody = table.querySelector('tbody');

        if (!allRows || allRows.length === 0) {
            thead.innerHTML = '';
            tbody.innerHTML = '<tr><td class="text-center text-muted py-4" colspan="99">No data available</td></tr>';
            return;
        }

        const rows = allRows.slice(0, MAX);
        const cols = Object.keys(rows[0]);

        thead.innerHTML = cols.map(c =>
            `<th style="padding: 10px 14px; font-size: 0.72rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700; white-space: nowrap; border-bottom: 2px solid #e2e8f0;">${c.replace(/_/g, ' ')}</th>`
        ).join('');

        tbody.innerHTML = rows.map(row =>
            `<tr style="border-bottom: 1px solid #f1f5f9;">` +
            cols.map(c => {
                let val = row[c] ?? '';
                // Boolean badges
                if (val === 'True') val = '<span style="color:#059669;font-weight:600">✔ True</span>';
                else if (val === 'False') val = '<span style="color:#94a3b8">False</span>';
                // Status badge
                if (c === 'status' && val === 'Active') val = '<span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:0.7rem;font-weight:700;color:#059669;background:#ecfdf5">Active</span>';
                if (c === 'status' && val === 'Expired') val = '<span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:0.7rem;font-weight:700;color:#dc2626;background:#fef2f2">Expired</span>';
                return `<td style="padding: 10px 14px; font-size: 0.82rem; color: #334155; white-space: nowrap;">${val}</td>`;
            }).join('') +
            `</tr>`
        ).join('');
    }
}

// Boot
init();
