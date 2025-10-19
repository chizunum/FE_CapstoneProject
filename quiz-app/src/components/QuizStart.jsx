export default function QuizStart({ onStart, loading }) {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-indigo-700 mb-4">Welcome to the Quiz App!</h1>
      <p className="text-gray-600 mb-6">
        Test your knowledge with random questions from the Open Trivia Database.
      </p>
      <button
        onClick={onStart}
        disabled={loading}
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Start Quiz"}
      </button>
    </div>
  );
}
