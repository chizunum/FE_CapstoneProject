export default function QuestionCard({ question, current, total, onAnswer }) {
  return (
    <div className="text-center">
      <h2 className="text-lg font-semibold mb-2 text-gray-700">
        Question {current} of {total}
      </h2>
      <p
        className="text-xl font-medium mb-6 text-gray-800"
        dangerouslySetInnerHTML={{ __html: question.question }}
      />
      <div className="grid grid-cols-1 gap-3">
        {question.answers.map((answer, i) => (
          <button
            key={i}
            onClick={() => onAnswer(answer)}
            className="bg-purple-100 hover:bg-purple-200 text-purple-700 py-2 px-4 rounded-xl"
            dangerouslySetInnerHTML={{ __html: answer }}
          />
        ))}
      </div>
    </div>
  );
}
