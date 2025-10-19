import { useEffect, useState } from "react";
import QuizStart from "./components/QuizStart";
import QuestionCard from "./components/QuestionCard";
import ScoreSummary from "./components/ScoreSummary";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizEnded, setQuizEnded] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchQuiz = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
      const data = await res.json();
      const formatted = data.results.map(q => ({
        ...q,
        answers: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5)
      }));
      setQuestions(formatted);
    } catch (error) {
      console.error("Error fetching quiz:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    setQuizStarted(true);
    fetchQuiz();
  };

  const handleAnswer = (answer) => {
    const current = questions[currentIndex];
    if (answer === current.correct_answer) setScore(prev => prev + 1);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setQuizEnded(true);
    }
  };

  const handleRestart = () => {
    setScore(0);
    setCurrentIndex(0);
    setQuizEnded(false);
    setQuizStarted(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-500 p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-xl">
        {!quizStarted && <QuizStart onStart={handleStart} loading={loading} />}
        {quizStarted && !quizEnded && questions.length > 0 && (
          <QuestionCard
            question={questions[currentIndex]}
            current={currentIndex + 1}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {quizEnded && (
          <ScoreSummary score={score} total={questions.length} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}
