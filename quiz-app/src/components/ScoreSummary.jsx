export default function ScoreSummary({ score, total, onRestart }) {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold text-green-600 mb-4">Quiz Completed!</h1>
      <p className="text-lg text-gray-700 mb-4">
        You scored <span className="font-bold">{score}</span> out of {total}
      </p>
      <button
        onClick={onRestart}
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700"
      >
        Restart Quiz
      </button>
    </div>
  );
}
