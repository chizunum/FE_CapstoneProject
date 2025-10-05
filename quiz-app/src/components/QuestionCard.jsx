import { useState } from "react";

export default function QuestionCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);

  const answers = [...question.incorrect_answers, question.correct_answer]
    .sort(() => Math.random() - 0.5);

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-lg font-semibold mb-4"
          dangerouslySetInnerHTML={{__html: question.question}} />

      {answers.map((answer, idx) => (
        <button key={idx}
          onClick={() => {
            setSelected(answer);
            onAnswer(answer === question.correct_answer);
          }}
          className={`block w-full p-2 mb-2 border rounded
            ${selected === answer ? "bg-blue-200" : "bg-gray-100"}`}>
          <span dangerouslySetInnerHTML={{__html: answer}} />
        </button>
      ))}
    </div>
  );
}
