"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import exampleUseCases from "@/data/example-use-cases.json";

interface Project {
  id: string;
  name: string;
  description: string;
  updated_at: string;
}

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProjects = async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(data.projects);
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const createProject = async () => {
    if (!name.trim()) {
      return;
    }
    setLoading(true);
    await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description })
    });
    setName("");
    setDescription("");
    await loadProjects();
    setLoading(false);
  };

  return (
    <div className="grid two">
      <section className="card">
        <h2>Create a project</h2>
        <p>
          Track a business problem, run the guided interview, and save multiple
          solution versions.
        </p>
        <div className="list">
          <div>
            <label htmlFor="name">Project name</label>
            <input
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Customer support triage"
            />
          </div>
          <div>
            <label htmlFor="description">Short description</label>
            <textarea
              id="description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Improve response times for inbound tickets."
            />
          </div>
          <button onClick={createProject} disabled={loading}>
            {loading ? "Creating..." : "Create project"}
          </button>
        </div>
      </section>

      <div className="list">
        <section className="card">
          <h2>Recent projects</h2>
          <div className="list">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="version-card">
                  <strong>{project.name}</strong>
                  <p>{project.description || "No description yet."}</p>
                  <p className="helper">
                    Last updated {new Date(project.updated_at).toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
            {!projects.length && (
              <p className="helper">No projects yet. Create one to get started.</p>
            )}
          </div>
        </section>

        <section className="card">
          <h2>Example use cases</h2>
          <div className="list">
            {exampleUseCases.map((example) => (
              <div key={example.title} className="version-card">
                <strong>{example.title}</strong>
                <p>{example.summary}</p>
                <p className="helper">
                  Suggested approach: {example.recommendedApproach}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
