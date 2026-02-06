import { Canvas, Recommendation } from "./schema";
import { promptTemplates } from "./prompts";

export function buildRecipeReport(
  canvas: Canvas,
  recommendation: Recommendation,
  interview: Record<string, unknown>
) {
  return `# AI Recipe: ${canvas.problemSummary}

## 1. Business problem recap
${canvas.problemSummary}

**Stakeholders:** ${String(interview.stakeholders || "Not specified")}

## 2. Why AI is or isn’t appropriate
${recommendation.justification}

**Constraints:** ${canvas.constraints}

## 3. Recommended solution approach
**Primary approach:** ${recommendation.primaryApproach}

**If LLM:** ${recommendation.llmStrategy}

**Automation level:** ${canvas.automationRecommendation}

**Human-in-the-loop:** ${canvas.humanInLoop}

## 4. Required data and preparation steps
- Data availability: ${canvas.dataReadiness}
- Inputs: ${String(interview.inputs_outputs || "Not specified")}
- Data freshness: ${String(interview.data_freshness || "Not specified")}
- Preparation: inventory sources, assess quality, define labeling needs.

## 5. High-level system architecture

graph TD
  A[Business Inputs] --> B[Data Prep & Validation]
  B --> C[${recommendation.primaryApproach} Engine]
  C --> D[Human Review]
  D --> E[Operational Systems]
  C --> F[Monitoring & Feedback]

## 6. Prompting strategy
**System prompt:**
${promptTemplates.system}

**Developer prompt:**
${promptTemplates.developer}

**Example prompt:**
${promptTemplates.example}

## 7. Evaluation plan
- Offline tests: historical replay with target KPIs (${canvas.successMetrics}).
- Online tests: A/B or phased rollout.
- Human review: check error patterns against ${canvas.acceptanceCriteria}.

## 8. Risks, limitations, and mitigations
- Risk level: ${canvas.riskLevel}
- Trade-offs: ${recommendation.tradeOffs}
- Mitigations: human review, monitoring, fallback processes.

## 9. Implementation roadmap
1. **MVP (4-6 weeks):** build data pipeline, baseline model, manual review.
2. **Pilot (6-12 weeks):** integrate workflows, expand data, refine prompts.
3. **Scale (ongoing):** automation thresholds, monitoring, continuous improvement.

## Alternatives considered
${recommendation.alternatives.map((item) => `- ${item}`).join("\n")}
`;
}
