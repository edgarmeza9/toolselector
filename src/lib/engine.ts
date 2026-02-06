import { Canvas, Recommendation } from "./schema";

const classificationMap: Record<string, string> = {
  "Text summary": "Summarization",
  Classification: "Classification",
  Recommendation: "Recommendation",
  Forecast: "Forecasting",
  "Action plan": "Agentic workflow"
};

export function buildCanvas(interview: Record<string, unknown>): Canvas {
  const outputFormat = String(interview.output_format || "");
  const classification = classificationMap[outputFormat] || "Operational decision support";
  const problemSummary = String(interview.problem_statement || "").trim();
  const automationRecommendation = String(interview.automation_preference || "Decision support only");
  const humanInLoop = String(interview.human_in_loop || "Human review required");
  const dataReadiness = String(interview.data_availability || "Unknown");
  const riskLevel = String(interview.impact_if_wrong || "Unknown");
  const constraints = String(interview.constraints || "");
  const successMetrics = String(interview.business_goal || "");
  const acceptanceCriteria = String(interview.quality_tolerance || "");

  return {
    problemSummary: problemSummary || "Business problem not yet described.",
    useCaseClassification: classification,
    automationRecommendation,
    humanInLoop,
    dataReadiness,
    riskLevel,
    constraints: constraints || "No explicit constraints provided.",
    successMetrics: successMetrics || "Define target KPIs and operational impact.",
    acceptanceCriteria: acceptanceCriteria || "Define acceptable quality thresholds."
  };
}

export function buildRecommendations(
  interview: Record<string, unknown>,
  canvas: Canvas
): Recommendation {
  const aiNotRight = String(interview.ai_not_right || "");
  const impact = String(interview.impact_if_wrong || "");
  const hasStructured = String(interview.has_structured_data || "");
  const documents = String(interview.documents_available || "");
  const regulation = String(interview.regulation_level || "");
  const existingRules = String(interview.existing_rules || "");

  let primaryApproach = "Rules-based automation";
  let llmStrategy = "Not applicable";
  let modelCharacteristics = "Explainability and deterministic logic";
  let supportingTools = ["Workflow automation", "Rule engine", "Monitoring"];
  let justification = "The workflow appears rules-driven with existing heuristics.";
  let tradeOffs = "Lower flexibility but higher predictability and compliance.";
  let alternatives = ["ML classification", "LLM-assisted decision support"];

  if (aiNotRight.trim().length > 15 || impact.includes("Critical")) {
    primaryApproach = "No AI (process improvement only)";
    llmStrategy = "Not applicable";
    modelCharacteristics = "Human oversight and auditability";
    supportingTools = ["Process redesign", "Training", "SOP documentation"];
    justification =
      "The stated risks and constraints indicate AI could introduce unacceptable harm or compliance risk.";
    tradeOffs = "Forego automation speed in exchange for safety and compliance.";
    alternatives = ["Rules-based decision trees", "Workflow re-engineering"];
  } else if (documents === "Yes" || canvas.useCaseClassification === "Summarization") {
    primaryApproach = "LLM";
    llmStrategy = "RAG (retrieval augmented generation)";
    modelCharacteristics = "High factuality, controllable tone, medium latency";
    supportingTools = ["Vector database", "Document ingestion", "Prompt orchestration", "Monitoring"];
    justification =
      "Unstructured inputs and summarization benefit from LLM comprehension with grounding in internal data.";
    tradeOffs = "Higher cost and governance needs compared to rules-based automation.";
    alternatives = ["Template-based summarization", "Traditional NLP extraction"];
  } else if (hasStructured === "Yes" || canvas.useCaseClassification === "Forecasting") {
    primaryApproach = "Traditional ML";
    llmStrategy = "Not applicable";
    modelCharacteristics = "Low latency, interpretable features, retrainable";
    supportingTools = ["Feature store", "Model registry", "Monitoring"];
    justification =
      "Structured historical data suggests ML forecasting or classification is feasible and cost-efficient.";
    tradeOffs = "Requires data pipelines and ongoing model maintenance.";
    alternatives = ["Rules-based heuristics", "LLM decision support"];
  }

  if (existingRules === "Yes" && primaryApproach === "LLM") {
    alternatives.unshift("Rules-first triage with LLM assist");
    tradeOffs += " A hybrid system can preserve existing logic while augmenting edge cases.";
  }

  if (regulation === "Highly regulated") {
    modelCharacteristics += "; full audit logging and explainability";
    supportingTools.push("Audit logging", "Policy guardrails");
  }

  return {
    primaryApproach,
    llmStrategy,
    modelCharacteristics,
    supportingTools,
    justification,
    tradeOffs,
    alternatives
  };
}
