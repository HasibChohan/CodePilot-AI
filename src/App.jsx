import { useState } from "react";
import {
  Code2,
  Sparkles,
  Trash2,
  Copy,
  Check,
  Clock,
  Terminal,
  LoaderCircle,
  Bug,
  ShieldAlert,
  Gauge
} from "lucide-react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import "./App.css";

export default function App() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [review, setReview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [responseTime, setResponseTime] = useState(null);
  const [copied, setCopied] = useState("");

  const languageMap = {
    JavaScript: "javascript",
    React: "jsx",
    Java: "java",
    Python: "python",
    "HTML/CSS": "markup",
    "C++": "cpp"
  };

  const handleReview = async (e) => {
    e.preventDefault();

    if (!code.trim()) return;

    setIsLoading(true);
    setReview(null);
    setError("");
    setResponseTime(null);

    const startTime = performance.now();

    try {
      const response = await fetch(
        "https://code-pilot-ai-delta.vercel.app/api/review",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ code, language })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      if (!data.review || !Array.isArray(data.review.bugs)) {
        throw new Error("Invalid AI response format.");
      }

      setReview(data.review);

      setResponseTime(
        ((performance.now() - startTime) / 1000).toFixed(2)
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setReview(null);
    setError("");
    setResponseTime(null);
    setCopied("");
  };

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setError("Unable to copy text.");
    }
  };

  const severityColors = {
    High: "#ef4444",
    Medium: "#f59e0b",
    Low: "#38bdf8",
    None: "#22c55e"
  };

  return (
    <div className="dashboard">

      <nav className="navbar">
        <div className="brand">
          <Code2 size={30} />
          <span>CodePilot AI</span>
        </div>

        <div className="badge">
          <Sparkles size={16} />
          Powered by Gemini
        </div>
      </nav>

      <header className="hero">
        <div className="hero-tag">
          AI-POWERED DEVELOPER TOOL
        </div>

        <h1>
          Write Better Code.
          <br />
          <span>Debug Smarter.</span>
        </h1>

        <p>
          Detect bugs, fix errors and improve your code
          with artificial intelligence.
        </p>
      </header>

      <main className="workspace">

        <section className="panel">

          <div className="panel-header">
            <h2><Terminal size={20} /> Code Editor</h2>

            <select
              value={language}
              disabled={isLoading}
              onChange={(e) => {
                setLanguage(e.target.value);
                setReview(null);
                setResponseTime(null);
              }}
            >
              <option>JavaScript</option>
              <option>React</option>
              <option>Java</option>
              <option>Python</option>
              <option>HTML/CSS</option>
              <option>C++</option>
            </select>
          </div>

          <form onSubmit={handleReview}>

            <textarea
              placeholder="Paste your code here..."
              value={code}
              disabled={isLoading}
              onChange={(e) => {
                setCode(e.target.value);
                setReview(null);
                setResponseTime(null);
              }}
            />

            <div className="editor-info">
              <span>
                {code ? code.split("\n").length : 0} Lines
              </span>
              <span>{code.length} Characters</span>
            </div>

            <div className="actions">

              <button
                className="primary-btn"
                disabled={isLoading || !code.trim()}
                type="submit"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle className="spinner" size={18} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Review Code
                  </>
                )}
              </button>

              <button
                className="secondary-btn"
                type="button"
                disabled={isLoading}
                onClick={handleClear}
              >
                <Trash2 size={18} />
                Clear
              </button>

            </div>
          </form>
        </section>

        <section className="panel">

          <div className="panel-header">
            <h2><Sparkles size={20} /> AI Review</h2>

            {responseTime !== null && (
              <span className="response-time">
                <Clock size={15} />
                {responseTime}s
              </span>
            )}
          </div>

          {error && (
            <div className="error">{error}</div>
          )}

          {isLoading && (
            <div className="empty-state">
              <LoaderCircle className="spinner" size={40} />
              <h3>Analyzing your code...</h3>
              <p>AI is checking for bugs and improvements.</p>
            </div>
          )}

          {!review && !isLoading && !error && (
            <div className="empty-state">
              <Code2 size={50} />
              <h3>Ready to review</h3>
              <p>Your AI-generated results will appear here.</p>
            </div>
          )}

          {review && (
            <div className="review-content">

              <div className="stats-grid">

                <div className="stat-card">
                  <Gauge size={24} color="#22c55e" />
                  <p>Quality Score (AI Estimate)</p>
                  <h2 style={{ color: "#22c55e" }}>
                    {review.qualityScore}/100
                  </h2>
                </div>

                <div className="stat-card">
                  <Bug size={24} color="#818cf8" />
                  <p>Total Bugs</p>
                  <h2>{review.bugs.length}</h2>
                </div>

                <div className="stat-card">
                  <ShieldAlert
                    size={24}
                    color={severityColors[review.severity]}
                  />
                  <p>Severity</p>
                  <h2 style={{
                    color: severityColors[review.severity]
                  }}>
                    {review.severity}
                  </h2>
                </div>

              </div>

              <button
                className="secondary-btn copy-btn"
                onClick={() =>
                  handleCopy(
                    JSON.stringify(review, null, 2),
                    "review"
                  )
                }
              >
                {copied === "review"
                  ? <Check size={16} />
                  : <Copy size={16} />
                }

                {copied === "review"
                  ? "Copied!"
                  : "Copy Review"
                }
              </button>

              <h3 className="section-title">
                <Bug size={20} /> Bugs Found
              </h3>

              {review.bugs.length > 0 ? (
                review.bugs.map((bug, index) => (
                  <div className="bug-card" key={index}>
                    <h4>
                      {index + 1}. {bug.type}
                    </h4>
                    <p>{bug.description}</p>
                  </div>
                ))
              ) : (
                <div className="success-card">
                  No bugs detected by AI.
                </div>
              )}

              <h3 className="section-title">
                <Code2 size={20} /> Fixed Code
              </h3>

              <div className="code-block">

                <div className="code-toolbar">
                  <span>{language}</span>

                  <button
                    onClick={() =>
                      handleCopy(review.fixedCode, "code")
                    }
                  >
                    {copied === "code"
                      ? <Check size={15} />
                      : <Copy size={15} />
                    }

                    {copied === "code"
                      ? "Copied!"
                      : "Copy Code"
                    }
                  </button>
                </div>

                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={languageMap[language]}
                  showLineNumbers
                  wrapLongLines
                >
                  {review.fixedCode || ""}
                </SyntaxHighlighter>

              </div>

              <h3 className="section-title">
                <Sparkles size={20} /> Explanation
              </h3>

              <div className="explanation-card">
                {review.explanation}
              </div>

            </div>
          )}

        </section>

      </main>

      <footer>
        CodePilot AI — Built with React, Express & Gemini AI
      </footer>

    </div>
  );
}