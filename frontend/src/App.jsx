import { useState } from "react";

const mockStudyData = {
  topic: "Machine Learning",
  level: "Beginner",
  duration: "60 minutes",

  plan: [
    {
      title: "Machine Learning Fundamentals",
      duration: "10 min",
      description: "Understand what machine learning is and how it differs from traditional programming.",
    },
    {
      title: "Supervised Learning",
      duration: "15 min",
      description: "Learn about labelled datasets, classification, and regression.",
    },
    {
      title: "Classification",
      duration: "15 min",
      description: "Understand how classification algorithms assign categories to data.",
    },
    {
      title: "Practice",
      duration: "10 min",
      description: "Test your understanding with a short quiz.",
    },
    {
      title: "Quick Revision",
      duration: "10 min",
      description: "Review the most important concepts and key terms.",
    },
  ],

  notes: [
    "Machine learning is a subset of artificial intelligence that enables systems to learn from data.",
    "Supervised learning uses labelled training data.",
    "Classification predicts discrete categories.",
    "Regression predicts continuous numerical values.",
  ],

  quiz: [
    {
      question: "Which type of learning uses labelled data?",
      options: [
        "Unsupervised Learning",
        "Supervised Learning",
        "Reinforcement Learning",
        "Clustering",
      ],
      answer: 1,
    },
    {
      question: "Which task predicts a continuous numerical value?",
      options: [
        "Classification",
        "Clustering",
        "Regression",
        "Association",
      ],
      answer: 2,
    },
    {
      question: "Machine learning is a subset of which field?",
      options: [
        "Artificial Intelligence",
        "Web Development",
        "Networking",
        "Operating Systems",
      ],
      answer: 0,
    },
    {
      question: "Which of these is commonly used for classification?",
      options: [
        "Linear Regression",
        "Decision Tree",
        "Sorting",
        "Hash Table",
      ],
      answer: 1,
    },
    {
      question: "What does a training dataset contain?",
      options: [
        "Only software code",
        "Only images",
        "Examples used to train a model",
        "Only predictions",
      ],
      answer: 2,
    },
  ],
};

function App() {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [duration, setDuration] = useState("60 minutes");

  const [studyData, setStudyData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  
  const generatePlan = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic.");
      return;
    }

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          level,
          duration,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate study plan.");
      }

      setStudyData(data);
      setAnswers({});
      setScore(null);
    } catch (error) {
      console.error("Generation error:", error);

      alert(
        "Unable to connect to StudySprint backend. Please try again."
    );
  }
};



  const submitQuiz = () => {
    if (!studyData) return;

    let correct = 0;

    studyData.quiz.forEach((question, index) => {
      if (answers[index] === question.answer) {
        correct++;
      }
    });

    setScore(correct);
  };

  const resetQuiz = () => {
    setAnswers({});
    setScore(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🚀</span>
          StudySprint <span>AI</span>
        </div>

        <div className="badge">AI Study Coach</div>
      </header>

      <main className="container">
        {!studyData ? (
          <section className="hero">
            <div className="hero-content">
              <div className="hero-badge">✨ Learn smarter, not longer</div>

              <h1>
                Your personal
                <br />
                <span>AI study coach.</span>
              </h1>

              <p>
                Turn any topic into a personalized study plan, quick notes,
                and a focused quiz.
              </p>

              <div className="form-card">
                <label>What do you want to learn?</label>

                <input
                  type="text"
                  placeholder="e.g. Machine Learning"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />

                <div className="form-row">
                  <div>
                    <label>Level</label>

                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label>Study time</label>

                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                    >
                      <option>30 minutes</option>
                      <option>60 minutes</option>
                      <option>90 minutes</option>
                      <option>120 minutes</option>
                    </select>
                  </div>
                </div>

                <button onClick={generatePlan}>
                  Generate My Study Plan →
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="dashboard">
            <button
              className="back-button"
              onClick={() => setStudyData(null)}
            >
              ← Create another plan
            </button>

            <div className="dashboard-header">
              <div>
                <div className="hero-badge">Your personalized plan</div>

                <h1>{studyData.topic}</h1>

                <p>
                  {studyData.level} · {studyData.duration}
                </p>
              </div>
            </div>

            <div className="grid">
              <div className="card plan-card">
                <div className="card-title">
                  <span>📚</span>
                  <div>
                    <h2>Study Plan</h2>
                    <p>Follow this roadmap step by step.</p>
                  </div>
                </div>

                <div className="timeline">
                  {studyData.plan.map((item, index) => (
                    <div className="timeline-item" key={index}>
                      <div className="timeline-number">{index + 1}</div>

                      <div className="timeline-content">
                        <div className="timeline-top">
                          <h3>{item.title}</h3>
                          <span>{item.duration}</span>
                        </div>

                        <p>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card notes-card">
                <div className="card-title">
                  <span>📝</span>
                  <div>
                    <h2>Quick Notes</h2>
                    <p>Key concepts to remember.</p>
                  </div>
                </div>

                <ul className="notes">
                  {studyData.notes.map((note, index) => (
                    <li key={index}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card quiz-card">
              <div className="card-title">
                <span>🎯</span>
                <div>
                  <h2>Knowledge Check</h2>
                  <p>Test what you've learned.</p>
                </div>
              </div>

              {studyData.quiz.map((question, questionIndex) => (
                <div className="question" key={questionIndex}>
                  <h3>
                    {questionIndex + 1}. {question.question}
                  </h3>

                  <div className="options">
                    {question.options.map((option, optionIndex) => (
                      <label
                        className={`option ${
                          answers[questionIndex] === optionIndex
                            ? "selected"
                            : ""
                        }`}
                        key={optionIndex}
                      >
                        <input
                          type="radio"
                          name={`question-${questionIndex}`}
                          checked={
                            answers[questionIndex] === optionIndex
                          }
                          onChange={() =>
                            setAnswers({
                              ...answers,
                              [questionIndex]: optionIndex,
                            })
                          }
                        />

                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {score === null ? (
                <button className="quiz-button" onClick={submitQuiz}>
                  Submit Quiz →
                </button>
              ) : (
                <div className="result">
                  <div className="score-circle">
                    {score}/{studyData.quiz.length}
                  </div>

                  <div>
                    <h2>
                      {score >= 4
                        ? "Excellent work! 🎉"
                        : score >= 3
                        ? "Good job! Keep going. 💪"
                        : "Let's strengthen the basics. 📖"}
                    </h2>

                    <p>
                      You scored{" "}
                      <strong>
                        {Math.round(
                          (score / studyData.quiz.length) * 100
                        )}
                        %
                      </strong>
                      .
                    </p>

                    <p>
                      🎯 Recommended next step:{" "}
                      {score >= 4
                        ? "Move to the next topic."
                        : "Review the concepts you missed and try again."}
                    </p>
                  </div>

                  <button className="retry-button" onClick={resetQuiz}>
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>StudySprint AI · Built with AWS serverless technology</p>
      </footer>
    </div>
  );
}

export default App;