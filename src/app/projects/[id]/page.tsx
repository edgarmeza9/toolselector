"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface Project {
  id: string;
  name: string;
  description: string;
  draft_interview: Record<string, unknown> | null;
}

interface Version {
  id: string;
  created_at: string;
  canvas: Record<string, unknown>;
  recommendations: Record<string, unknown>;
  recipe_markdown: string;
}

interface Question {
  id: string;
  stage: string;
  prompt: string;
  help?: string;
  type: "text" | "textarea" | "select" | "multi" | "number";
  options?: string[];
  dependsOn?: (answers: Record<string, unknown>) => boolean;
}

const QUESTIONS: Question[] = [
  {
    id: "problem_statement",
    stage: "Problem definition & context",
    prompt: "What business problem are you trying to solve?",
    help: "Describe the outcome you want to improve and why it matters.",
    type: "textarea"
  },
  {
    id: "business_goal",
    stage: "Problem definition & context",
    prompt: "What business goal or KPI is affected?",
    help: "Example: reduce churn, cut processing time, increase compliance.",
    type: "text"
  },
  {
    id: "stakeholders",
    stage: "Users and stakeholders",
    prompt: "Who are the primary users and stakeholders?",
    help: "List roles, teams, or external parties impacted.",
    type: "textarea"
  },
  {
    id: "workflow_today",
    stage: "Current workflow (as-is)",
    prompt: "How is the work done today?",
    help: "Describe the current process, tools, and pain points.",
    type: "textarea"
  },
  {
    id: "inputs_outputs",
    stage: "Inputs, outputs, and variability",
    prompt: "What inputs are used and what outputs are produced?",
    help: "Include formats (docs, tickets, images) and variability.",
    type: "textarea"
  },
  {
    id: "volume",
    stage: "Volume, frequency, and error cost",
    prompt: "What is the volume and frequency of the work?",
    help: "Daily/weekly volume and how much errors cost.",
    type: "textarea"
  },
  {
    id: "constraints",
    stage: "Constraints (time, budget, regulation, risk)",
    prompt: "What constraints or risks apply?",
    help: "Budget, time-to-value, regulatory constraints, reputational risk.",
    type: "textarea"
  },
  {
    id: "data_availability",
    stage: "Data availability & quality",
    prompt: "What data is available, and how reliable is it?",
    help: "Mention access, labeling, gaps, and data quality issues.",
    type: "textarea"
  },
  {
    id: "quality_tolerance",
    stage: "Quality expectations & tolerance for error",
    prompt: "How accurate does the output need to be?",
    help: "Explain acceptable error rates and when errors are unacceptable.",
    type: "textarea"
  },
  {
    id: "human_in_loop",
    stage: "Human-in-the-loop requirements",
    prompt: "Where should humans stay involved in the process?",
    help: "Describe approval steps, escalation, or final review needs.",
    type: "textarea"
  },
  {
    id: "deployment_change",
    stage: "Deployment & change management considerations",
    prompt: "What deployment or change management challenges do you expect?",
    help: "IT approvals, training, adoption, integrations, or rollout risks.",
    type: "textarea"
  },
  {
    id: "ai_not_right",
    stage: "AI appropriateness check",
    prompt: "Are there reasons AI should NOT be used here?",
    help: "Examples: strict explainability requirements, small volumes, or legal risks.",
    type: "textarea"
  },
  {
    id: "impact_if_wrong",
    stage: "AI appropriateness check",
    prompt: "What happens if the system is wrong?",
    help: "Describe severity of consequences to customers or operations.",
    type: "select",
    options: ["Low impact", "Moderate impact", "High impact", "Critical impact"]
  },
  {
    id: "automation_preference",
    stage: "AI appropriateness check",
    prompt: "Preferred automation level?",
    help: "Choose the level of autonomy you are comfortable with.",
    type: "select",
    options: [
      "Decision support only",
      "Human approves AI output",
      "Human samples for QA",
      "Fully automated with monitoring"
    ]
  },
  {
    id: "has_structured_data",
    stage: "Data availability & quality",
    prompt: "Do you have structured historical data for this problem?",
    type: "select",
    options: ["Yes", "Partially", "No"]
  },
  {
    id: "documents_available",
    stage: "Data availability & quality",
    prompt: "Are unstructured documents or text part of the workflow?",
    type: "select",
    options: ["Yes", "No"]
  },
  {
    id: "real_time_requirement",
    stage: "Constraints (time, budget, regulation, risk)",
    prompt: "Does the solution need to respond in real time?",
    type: "select",
    options: ["Yes", "No"]
  },
  {
    id: "regulation_level",
    stage: "Constraints (time, budget, regulation, risk)",
    prompt: "How regulated is this workflow?",
    type: "select",
    options: ["Not regulated", "Lightly regulated", "Highly regulated"]
  },
  {
    id: "existing_rules",
    stage: "Current workflow (as-is)",
    prompt: "Are there existing rules or heuristics that already solve part of this?",
    type: "select",
    options: ["Yes", "Partially", "No"]
  },
  {
    id: "budget_range",
    stage: "Constraints (time, budget, regulation, risk)",
    prompt: "What is the budget range for the first 6 months?",
    type: "select",
    options: ["<$25k", "$25k-$100k", "$100k-$250k", ">$250k"]
  },
  {
    id: "data_freshness",
    stage: "Inputs, outputs, and variability",
    prompt: "How frequently does the underlying data change?",
    type: "select",
    options: ["Real time", "Daily", "Weekly", "Monthly", "Rarely"]
  },
  {
    id: "output_format",
    stage: "Inputs, outputs, and variability",
    prompt: "What output format is required?",
    type: "select",
    options: ["Text summary", "Classification", "Recommendation", "Forecast", "Action plan"]
  },
  {
    id: "automation_blockers",
    stage: "Deployment & change management considerations",
    prompt: "What would block automation today?",
    type: "textarea"
  }
];

const STAGES = Array.from(new Set(QUESTIONS.map((question) => question.stage)));

export default function ProjectPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null>(null);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [versions, setVersions] = useState<Version[]>([]);
  const [activeStage, setActiveStage] = useState(0);
  const [generating, setGenerating] = useState(false);

  const loadProject = async () => {
    const res = await fetch(`/api/projects/${params.id}`);
    const data = await res.json();
    setProject(data.project);
    setAnswers(data.project.draft_interview || {});
  };

  const loadVersions = async () => {
    const res = await fetch(`/api/projects/${params.id}/versions`);
    const data = await res.json();
    setVersions(data.versions);
  };

  useEffect(() => {
    void loadProject();
    void loadVersions();
  }, [params.id]);

  const stageQuestions = useMemo(() => {
    const stage = STAGES[activeStage];
    return QUESTIONS.filter((question) => question.stage === stage).filter(
      (question) => (question.dependsOn ? question.dependsOn(answers) : true)
    );
  }, [activeStage, answers]);

  const updateAnswer = (id: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const saveDraft = async () => {
    setSaving(true);
    await fetch(`/api/projects/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ draft_interview: answers })
    });
    setSaving(false);
  };

  const generateRecipe = async () => {
    setGenerating(true);
    await fetch(`/api/projects/${params.id}/versions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interview: answers })
    });
    await loadVersions();
    setGenerating(false);
  };

  if (!project) {
    return <p>Loading...</p>;
  }

  return (
    <div className="grid two">
      <section className="card">
        <Link href="/">← Back to projects</Link>
        <h2>{project.name}</h2>
        <p>{project.description}</p>

        <div className="list">
          <div className="badge">Stage {activeStage + 1} of {STAGES.length}</div>
          <h3>{STAGES[activeStage]}</h3>
          {stageQuestions.map((question) => (
            <div key={question.id} className="question">
              <label htmlFor={question.id}>{question.prompt}</label>
              {question.help && <p className="helper">{question.help}</p>}
              {question.type === "textarea" && (
                <textarea
                  id={question.id}
                  rows={4}
                  value={(answers[question.id] as string) || ""}
                  onChange={(event) => updateAnswer(question.id, event.target.value)}
                />
              )}
              {question.type === "text" && (
                <input
                  id={question.id}
                  value={(answers[question.id] as string) || ""}
                  onChange={(event) => updateAnswer(question.id, event.target.value)}
                />
              )}
              {question.type === "number" && (
                <input
                  id={question.id}
                  type="number"
                  value={(answers[question.id] as number) || 0}
                  onChange={(event) => updateAnswer(question.id, Number(event.target.value))}
                />
              )}
              {question.type === "select" && (
                <select
                  id={question.id}
                  value={(answers[question.id] as string) || ""}
                  onChange={(event) => updateAnswer(question.id, event.target.value)}
                >
                  <option value="">Select an option</option>
                  {question.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              )}
              {question.type === "multi" && (
                <div className="list">
                  {question.options?.map((option) => {
                    const current = (answers[question.id] as string[]) || [];
                    const checked = current.includes(option);
                    return (
                      <label key={option}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(event) => {
                            if (event.target.checked) {
                              updateAnswer(question.id, [...current, option]);
                            } else {
                              updateAnswer(
                                question.id,
                                current.filter((item) => item !== option)
                              );
                            }
                          }}
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="list">
          <div className="grid two">
            <button
              className="secondary"
              onClick={() => setActiveStage((prev) => Math.max(prev - 1, 0))}
              disabled={activeStage === 0}
            >
              Previous
            </button>
            <button
              className="secondary"
              onClick={() => setActiveStage((prev) => Math.min(prev + 1, STAGES.length - 1))}
              disabled={activeStage === STAGES.length - 1}
            >
              Next
            </button>
          </div>
          <button onClick={saveDraft} className="ghost">
            {saving ? "Saving..." : "Save draft"}
          </button>
          <button onClick={generateRecipe}>
            {generating ? "Generating..." : "Generate AI recipe"}
          </button>
        </div>
      </section>

      <section className="card">
        <h2>Saved versions</h2>
        <p className="helper">
          Each version captures a snapshot of your interview answers, the AI use
          case canvas, and the recommendation report.
        </p>
        <div className="list">
          {versions.map((version) => (
            <div key={version.id} className="version-card">
              <strong>Version {version.id}</strong>
              <p className="helper">Created {new Date(version.created_at).toLocaleString()}</p>
              <div className="list">
                <details>
                  <summary>AI Use Case Canvas</summary>
                  <pre className="markdown">{JSON.stringify(version.canvas, null, 2)}</pre>
                </details>
                <details>
                  <summary>Recommendations</summary>
                  <pre className="markdown">
                    {JSON.stringify(version.recommendations, null, 2)}
                  </pre>
                </details>
                <details>
                  <summary>AI Recipe Report</summary>
                  <pre className="markdown">{version.recipe_markdown}</pre>
                  <div className="grid two">
                    <a
                      href={`/api/projects/${params.id}/recipe?version=${version.id}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="secondary">Download Markdown</button>
                    </a>
                    <a
                      href={`/api/projects/${params.id}/recipe/pdf?version=${version.id}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="secondary">Download PDF</button>
                    </a>
                  </div>
                </details>
              </div>
            </div>
          ))}
          {!versions.length && (
            <p className="helper">
              No versions yet. Complete the interview and generate a recipe to
              create one.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
