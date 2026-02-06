import { z } from "zod";

export const InterviewSchema = z.record(z.string(), z.any());

export const CanvasSchema = z.object({
  problemSummary: z.string(),
  useCaseClassification: z.string(),
  automationRecommendation: z.string(),
  humanInLoop: z.string(),
  dataReadiness: z.string(),
  riskLevel: z.string(),
  constraints: z.string(),
  successMetrics: z.string(),
  acceptanceCriteria: z.string()
});

export type Canvas = z.infer<typeof CanvasSchema>;

export const RecommendationSchema = z.object({
  primaryApproach: z.string(),
  llmStrategy: z.string(),
  modelCharacteristics: z.string(),
  supportingTools: z.array(z.string()),
  justification: z.string(),
  tradeOffs: z.string(),
  alternatives: z.array(z.string())
});

export type Recommendation = z.infer<typeof RecommendationSchema>;
