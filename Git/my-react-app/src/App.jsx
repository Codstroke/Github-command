import { useState } from "react";

const roadmaps = {
  beginner: {
    label: "Beginner",
    emoji: "🌱",
    color: "#00d26a",
    glow: "0 0 30px #00d26a55",
    description: "Start here — zero to GitHub hero",
    steps: [
      {
        id: 1,
        title: "What is Git?",
        icon: "🧠",
        desc: "Understand version control, why it exists, and how Git tracks changes in your code over time.",
        commands: [],
        tags: ["concept"],
      },
      {
        id: 2,
        title: "Install Git",
        icon: "⚙️",
        desc: "Install Git on your machine and configure your identity so Git knows who is making commits.",
        commands: ["git config --global user.name 'Your Name'", "git config --global user.email 'you@email.com'"],
        tags: ["setup"],
      },
      {
        id: 3,
        title: "Create a Repository",
        icon: "📁",
        desc: "Initialize a new Git repo locally, or create one on GitHub and clone it to your machine.",
        commands: ["git init", "git clone <url>"],
        tags: ["basics"],
      },
      {
        id: 4,
        title: "Stage & Commit",
        icon: "✅",
        desc: "Learn the staging area — add files to track and save snapshots of your project with commits.",
        commands: ["git add .", "git commit -m 'your message'"],
        tags: ["basics"],
      },
      {
        id: 5,
        title: "Push to GitHub",
        icon: "🚀",
        desc: "Upload your local commits to a remote GitHub repository so your work is saved in the cloud.",
        commands: ["git push origin main"],
        tags: ["remote"],
      },
      {
        id: 6,
        title: "Pull Changes",
        icon: "⬇️",
        desc: "Sync your local repo with remote changes made by others or from another device.",
        commands: ["git pull origin main"],
        tags: ["remote"],
      },
    ],
  },
  intermediate: {
    label: "Intermediate",
    emoji: "⚡",
    color: "#f5a623",
    glow: "0 0 30px #f5a62355",
    description: "Level up with branching & collaboration",
    steps: [
      {
        id: 1,
        title: "Branching",
        icon: "🌿",
        desc: "Create isolated branches to work on features without affecting the main codebase.",
        commands: ["git branch feature-login", "git checkout feature-login", "git checkout -b new-branch"],
        tags: ["branching"],
      },
      {
        id: 2,
        title: "Merging",
        icon: "🔀",
        desc: "Combine branches together. Understand fast-forward vs. merge commits.",
        commands: ["git merge feature-login"],
        tags: ["branching"],
      },
      {
        id: 3,
        title: "Pull Requests",
        icon: "🔁",
        desc: "Open a Pull Request on GitHub to propose changes, get reviews, and merge code collaboratively.",
        commands: [],
        tags: ["collaboration", "github"],
      },
      {
        id: 4,
        title: "Resolving Conflicts",
        icon: "⚔️",
        desc: "When two people edit the same line, Git creates a conflict. Learn to identify and resolve them manually.",
        commands: ["git status", "git add .", "git commit"],
        tags: ["conflicts"],
      },
      {
        id: 5,
        title: "Git Log & History",
        icon: "🕐",
        desc: "Explore your project history to see who changed what, when, and why.",
        commands: ["git log --oneline", "git log --graph --all"],
        tags: ["history"],
      },
      {
        id: 6,
        title: "Stashing",
        icon: "🗄️",
        desc: "Temporarily save uncommitted work to switch branches without losing progress.",
        commands: ["git stash", "git stash pop"],
        tags: ["workflow"],
      },
    ],
  },
  advanced: {
    label: "Advanced",
    emoji: "🔥",
    color: "#e8445a",
    glow: "0 0 30px #e8445a55",
    description: "Master-level Git fu & open source",
    steps: [
      {
        id: 1,
        title: "Rebasing",
        icon: "🏗️",
        desc: "Rewrite commit history for a cleaner project log. Rebase instead of merge for linear history.",
        commands: ["git rebase main", "git rebase -i HEAD~3"],
        tags: ["history"],
      },
      {
        id: 2,
        title: "Cherry Picking",
        icon: "🍒",
        desc: "Apply a specific commit from one branch onto another without merging the whole branch.",
        commands: ["git cherry-pick <commit-hash>"],
        tags: ["advanced"],
      },
      {
        id: 3,
        title: "Git Bisect",
        icon: "🔍",
        desc: "Binary search through your commit history to find exactly which commit introduced a bug.",
        commands: ["git bisect start", "git bisect bad", "git bisect good <hash>"],
        tags: ["debugging"],
      },
      {
        id: 4,
        title: "Forking & Open Source",
        icon: "🌐",
        desc: "Fork a public repo, make changes, and contribute back via Pull Requests — the open source workflow.",
        commands: [],
        tags: ["open-source", "github"],
      },
      {
        id: 5,
        title: "GitHub Actions (CI/CD)",
        icon: "🤖",
        desc: "Automate tests, builds, and deployments with GitHub's built-in CI/CD pipeline using YAML workflows.",
        commands: [],
        tags: ["automation", "github"],
      },
      {
        id: 6,
        title: "Git Hooks",
        icon: "🪝",
        desc: "Run scripts automatically on events like commit or push to enforce code quality standards.",
        commands: ["# .git/hooks/pre-commit"],
        tags: ["automation"],
      },
    ],
  },
};

const tagColors = {
  concept: "#7c6aff",
  setup: "#2196f3",
  basics: "#00bcd4",
  remote: "#009688",
  branching: "#4caf50",
  collaboration: "#ff9800",
  github: "#24292f",
  conflicts: "#f44336",
  history: "#9c27b0",
  workflow: "#607d8b",
  advanced: "#e91e63",
  debugging: "#ff5722",
  "open-source": "#8bc34a",
  automation: "#ffc107",
};

export default function App() {
  const [active, setActive] = useState("beginner");
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(null);

  const roadmap = roadmaps[active];

  const copyCmd = (cmd, id) => {
    navigator.clipboard.writeText(cmd);
    setCopied(id + cmd);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0c10",
      fontFamily: "'Courier New', monospace",
      color: "#e6edf3",
      padding: "0",
    }}>
      {/* Animated grid background */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(rgba(36,41,47,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(36,41,47,0.4) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            background: "#161b22", border: "1px solid #30363d",
            borderRadius: 12, padding: "10px 20px", marginBottom: 24,
            fontSize: 13, color: "#8b949e",
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#238636", display: "inline-block", boxShadow: "0 0 8px #238636" }} />
            github.com / roadmap
          </div>

          <h1 style={{
            fontSize: "clamp(32px, 6vw, 56px)",
            fontWeight: 900,
            fontFamily: "'Georgia', serif",
            letterSpacing: "-2px",
            margin: "0 0 16px",
            lineHeight: 1.1,
          }}>
            <span style={{ color: "#e6edf3" }}>GitHub</span>{" "}
            <span style={{
              background: "linear-gradient(135deg, #238636, #2ea043)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Roadmap</span>
          </h1>

          <p style={{ color: "#8b949e", fontSize: 16, margin: 0, maxWidth: 480, marginInline: "auto" }}>
            From zero commits to open source contributor — pick your path.
          </p>
        </div>

        {/* Track Selector */}
        <div style={{
          display: "flex", gap: 12, marginBottom: 40,
          justifyContent: "center", flexWrap: "wrap",
        }}>
          {Object.entries(roadmaps).map(([key, rm]) => (
            <button
              key={key}
              onClick={() => { setActive(key); setExpanded(null); }}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "12px 24px",
                background: active === key ? "#161b22" : "transparent",
                border: `2px solid ${active === key ? rm.color : "#30363d"}`,
                borderRadius: 10,
                color: active === key ? rm.color : "#8b949e",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "'Georgia', serif",
                transition: "all 0.2s",
                boxShadow: active === key ? rm.glow : "none",
                letterSpacing: "0.3px",
              }}
            >
              <span style={{ fontSize: 20 }}>{rm.emoji}</span>
              {rm.label}
            </button>
          ))}
        </div>

        {/* Track Header */}
        <div style={{
          background: "#161b22",
          border: `1px solid ${roadmap.color}44`,
          borderRadius: 14,
          padding: "20px 28px",
          marginBottom: 28,
          display: "flex",
          alignItems: "center",
          gap: 16,
          boxShadow: roadmap.glow,
        }}>
          <span style={{ fontSize: 36 }}>{roadmap.emoji}</span>
          <div>
            <div style={{ fontSize: 11, color: roadmap.color, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginBottom: 4 }}>
              {roadmap.label} Track
            </div>
            <div style={{ fontSize: 18, fontFamily: "'Georgia', serif", fontWeight: 700 }}>{roadmap.description}</div>
          </div>
          <div style={{
            marginLeft: "auto", background: roadmap.color + "22",
            border: `1px solid ${roadmap.color}44`,
            borderRadius: 8, padding: "6px 14px",
            fontSize: 13, color: roadmap.color, fontWeight: 700,
          }}>
            {roadmap.steps.length} steps
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {roadmap.steps.map((step, i) => {
            const isOpen = expanded === step.id;
            return (
              <div
                key={step.id}
                style={{
                  background: "#161b22",
                  border: `1px solid ${isOpen ? roadmap.color + "88" : "#30363d"}`,
                  borderRadius: 12,
                  overflow: "hidden",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  boxShadow: isOpen ? roadmap.glow : "none",
                }}
              >
                {/* Step Header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : step.id)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center",
                    gap: 16, padding: "18px 24px",
                    background: "none", border: "none", cursor: "pointer",
                    color: "#e6edf3", textAlign: "left",
                  }}
                >
                  {/* Step number */}
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: isOpen ? roadmap.color : "#21262d",
                    border: `1px solid ${isOpen ? roadmap.color : "#30363d"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 900, color: isOpen ? "#0a0c10" : "#8b949e",
                    flexShrink: 0, transition: "all 0.2s",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <span style={{ fontSize: 22, flexShrink: 0 }}>{step.icon}</span>

                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 17 }}>{step.title}</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                      {step.tags.map(tag => (
                        <span key={tag} style={{
                          fontSize: 10, padding: "2px 8px", borderRadius: 4,
                          background: (tagColors[tag] || "#444") + "33",
                          color: tagColors[tag] || "#aaa",
                          border: `1px solid ${(tagColors[tag] || "#444")}55`,
                          fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5,
                        }}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <span style={{
                    fontSize: 18, color: "#8b949e", flexShrink: 0,
                    transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}>▶</span>
                </button>

                {/* Expanded Content */}
                {isOpen && (
                  <div style={{ padding: "0 24px 24px", borderTop: `1px solid #30363d` }}>
                    <p style={{ color: "#8b949e", fontSize: 15, lineHeight: 1.7, margin: "16px 0" }}>
                      {step.desc}
                    </p>

                    {step.commands.length > 0 && (
                      <div>
                        <div style={{ fontSize: 11, color: "#8b949e", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10, fontWeight: 700 }}>
                          Commands
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          {step.commands.map((cmd, ci) => (
                            <div
                              key={ci}
                              style={{
                                display: "flex", alignItems: "center", justifyContent: "space-between",
                                background: "#0d1117",
                                border: "1px solid #30363d",
                                borderRadius: 8, padding: "10px 16px",
                                gap: 12,
                              }}
                            >
                              <code style={{ fontSize: 13, color: "#79c0ff", flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
                                <span style={{ color: "#f78166", marginRight: 8 }}>$</span>
                                {cmd}
                              </code>
                              <button
                                onClick={() => copyCmd(cmd, step.id)}
                                style={{
                                  background: "none", border: "1px solid #30363d",
                                  borderRadius: 6, padding: "4px 10px",
                                  color: copied === step.id + cmd ? roadmap.color : "#8b949e",
                                  cursor: "pointer", fontSize: 11, flexShrink: 0,
                                  transition: "color 0.2s",
                                }}
                              >
                                {copied === step.id + cmd ? "✓ copied" : "copy"}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {step.commands.length === 0 && (
                      <div style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        background: "#21262d", borderRadius: 8, padding: "8px 14px",
                        fontSize: 13, color: "#8b949e",
                      }}>
                        🌐 Done on GitHub.com — no terminal needed
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer progress bar */}
        <div style={{ marginTop: 40, padding: "24px", background: "#161b22", border: "1px solid #30363d", borderRadius: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: "#8b949e" }}>Your journey</span>
            <span style={{ fontSize: 13, color: roadmap.color, fontWeight: 700 }}>
              {active === "beginner" ? "33%" : active === "intermediate" ? "66%" : "100%"} complete
            </span>
          </div>
          <div style={{ height: 6, background: "#21262d", borderRadius: 4, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 4,
              background: `linear-gradient(90deg, ${roadmaps.beginner.color}, ${roadmap.color})`,
              width: active === "beginner" ? "33%" : active === "intermediate" ? "66%" : "100%",
              transition: "width 0.5s ease",
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            {Object.values(roadmaps).map(rm => (
              <span key={rm.label} style={{ fontSize: 11, color: "#8b949e" }}>{rm.emoji} {rm.label}</span>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#484f58", fontSize: 12, marginTop: 32 }}>
          Built with ❤️ to help you master GitHub
        </p>
      </div>
    </div>
  );
}