import type { Question } from "../services/triviaService";

interface QuestionListProps {
  questions: Question[];
  maxItems?: number;
}

export function QuestionList({ questions, maxItems = 5 }: QuestionListProps) {
  const displayCount = Math.min(maxItems, questions.length);

  return (
    <div style={{ marginTop: 20 }}>
      <h3 style={{ marginBottom: 8 }}>Sample questions ({displayCount})</h3>
      <ol>
        {questions.slice(0, maxItems).map((q, idx) => (
          <li key={idx} style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: 600 }}>{q.question}</div>
            <div style={{ fontSize: 13, color: "#555" }}>
              <span>Difficulty: {q.difficulty}</span> • <span>Type: {q.type}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
