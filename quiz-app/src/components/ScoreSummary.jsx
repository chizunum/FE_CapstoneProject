export default function ScoreSummary({ score, total, onRestart }) {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold">Quiz Finished!</h1>
      <p className="text-lg mt-2">Score: {score} / {total}</p>
      <button onClick={onRestart}
              className="mt-4 px-4 py-2 bg-green-500 text-white rounded">
        Try Again
      </button>
    </div>
  );
}
