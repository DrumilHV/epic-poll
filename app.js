//https://stackblitz.com/edit/react-pywxksmt?file=src%2FApp.js

import React, { useState, useEffect } from 'react';

const polls = [
  // Polls for "Bullshit Jobs in Design"
  {
    question: "What makes design work meaningful?",
    options: ["Solving real user problems", "Visual polish only", "Meeting arbitrary deadlines"]
  },
  {
    question: "A designer feels fulfilled when…",
    options: ["They make true impact", "They finish as many tasks as possible", "Their work looks very trendy"]
  },
  {
    question: "What most frustrates designers?",
    options: ["Repetitive busywork", "Vague project goals", "Constant tight deadlines"]
  },
  // Polls for "Mind-wandering: A Creative Superpower"
  {
    question: "Where do your best ideas come from?",
    options: ["Focused work sessions", "Downtime/mind-wandering", "Team brainstorming"]
  },
  {
    question: "How often do you schedule thinking time?",
    options: ["Every day", "Rarely or never", "Only when stuck on a problem"]
  },
  {
    question: "To spark creativity, I prefer:",
    options: ["Quiet solo time", "Freeform sketching", "Structured group meetings"]
  },
  // Polls for "Beyond Empathy: Rational Compassion"
  {
    question: "What makes design truly empathetic?",
    options: ["Emotional resonance", "Data-backed insight", "Artistic flair alone"]
  },
  {
    question: "Effective empathy in design pairs:",
    options: ["Feeling + data", "Feeling only", "Data only"]
  },
  {
    question: "For better outcomes, designers should:",
    options: ["Test ideas with data", "Follow instinct only", "Focus on looks"]
  },
  // Polls for "Designing High-Stakes Interfaces"
  {
    question: "Designing for high-stakes means focusing on:",
    options: ["User safety", "Flashy visuals", "Many features"]
  },
  {
    question: "Learning fast in a project involves:",
    options: ["Prototyping with users", "Long isolated research", "Guessing user needs"]
  },
  {
    question: "In a critical system, the top priority is:",
    options: ["Error recovery", "Trendy UI", "Cutting-edge tech"]
  },
  // Polls for "Start Where You Are, Design What Can Be"
  {
    question: "Joining a new team, you first…",
    options: ["Observe existing processes", "Launch big changes", "Advocate ideal tools"]
  },
  {
    question: "In design change, the best starting point is:",
    options: ["Current constraints", "A blank slate", "A competitor’s solution"]
  },
  {
    question: "To improve a system, you should:",
    options: ["Work within limits", "Overturn everything", "Ignore real constraints"]
  },
  // Polls for "Experience Design Earns Its Stripes"
  {
    question: "When an app breaks, what builds trust?",
    options: ["Clear recovery options", "Never having errors", "Fancy animations"]
  },
  {
    question: "Good failure design means:",
    options: ["Helping users recover gracefully", "Blaming users", "Skipping error states"]
  },
  {
    question: "I plan for errors by:",
    options: ["Building clear fallbacks", "Assuming nothing will fail", "Ignoring unlikely issues"]
  },
  // Polls for "Good Enough: A Strategy, Not Mediocrity"
  {
    question: "“Good enough” design means:",
    options: ["Focusing on core problems", "Settling for sloppy work", "Chasing perfection"]
  },
  {
    question: "The smartest approach is to:",
    options: ["Deliver working solution now", "Keep improving forever", "Change design late"]
  },
  {
    question: "Perfection vs. viability: which wins?",
    options: ["Viability (solves the problem)", "Perfection", "Depends on context"]
  }
];

function DailyPollWidget() {
  const [order, setOrder] = useState([]);
  const [index, setIndex] = useState(0);
  const [voted, setVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [results, setResults] = useState([0, 0, 0]);

  const shuffleArray = (array) => {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('epicDailyPoll')) || {};
    const today = new Date().toISOString().slice(0, 10);

    if (!stored.lastDate || stored.lastDate < today) {
      let newOrder = shuffleArray(polls);
      let newIndex = 0;

      setOrder(newOrder);
      setIndex(newIndex);

      localStorage.setItem(
        'epicDailyPoll',
        JSON.stringify({
          order: newOrder,
          index: newIndex,
          lastDate: today
        })
      );
    } else {
      setOrder(stored.order || shuffleArray(polls));
      setIndex(stored.index || 0);
    }
  }, []);

  if (order.length === 0) return null;

  const currentPoll = order[index];

  const handleVote = (optIndex) => {
    if (voted) return;

    const newResults = [...results];
    newResults[optIndex]++;
    setResults(newResults);
    setSelectedOption(optIndex);
    setVoted(true);
  };

  return (
    <>
      <div className="poll-container">
        <h2 className="poll-question">{currentPoll.question}</h2>

        <ul className="poll-list">
          {currentPoll.options.map((opt, i) => (
            <li key={i}>
              <button
                onClick={() => handleVote(i)}
                disabled={voted}
                className={`poll-option ${
                  voted
                    ? selectedOption === i
                      ? 'selected'
                      : 'disabled'
                    : ''
                }`}
              >
                {opt}

                {voted && (
                  <span className="vote-count">
                    {results[i]} vote{results[i] !== 1 ? 's' : ''}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {voted && (
          <p className="poll-footer">
            Poll results shown above. A new poll will appear tomorrow.
          </p>
        )}
      </div>

      {/* Native CSS */}
      <style>{`
        .poll-container {
          max-width: 420px;
          margin: 20px auto;
          padding: 20px;
          background-color: #ffffff;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .poll-question {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 16px;
          color: #222;
        }

        .poll-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .poll-list li {
          margin-bottom: 10px;
        }

        .poll-option {
          width: 100%;
          text-align: left;
          padding: 10px 14px;
          border: 1px solid #ddd;
          background-color: #fff;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.15s ease, border 0.15s ease;
          font-size: 14px;
          position: relative;
        }

        .poll-option:hover:not(:disabled) {
          background-color: #f7f7f7;
        }

        .poll-option.selected {
          background-color: #f0f0f0;
          border-color: #999;
        }

        .poll-option.disabled {
          color: #888;
          cursor: not-allowed;
        }

        .vote-count {
          float: right;
          font-size: 12px;
          color: #555;
        }

        .poll-footer {
          margin-top: 14px;
          font-size: 13px;
          color: #666;
          font-style: italic;
        }
      `}</style>
    </>
  );
}

export default DailyPollWidget;
