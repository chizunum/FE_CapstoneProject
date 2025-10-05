import { useState } from "react";
import axios from "axios";
import QuizStart from "./components/QuizStart";
import QuestionCard from "./components/QuestionCard";
import ScoreSummary from "./components/ScoreSummary";

function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [stage, setStage] = useState("start");

  const startQuiz = async ({ category, difficulty, amount }) => {
    const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple${category ? `&category=${category}` : ""}`;
    const res = await axios.get(url);
    setQuestions(res.data.results);
    setStage("quiz");
    setCurrent(0);
    setScore(0);
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(score + 1);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setStage("finished");
    }
  };

  const restart = () => setStage("start");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {stage === "start" && <QuizStart onStart={startQuiz} />}
      {stage === "quiz" && (
        <QuestionCard
          question={questions[current]}
          onAnswer={handleAnswer}
        />
      )}
      {stage === "finished" && (
        <ScoreSummary score={score} total={questions.length} onRestart={restart} />
      )}
    </div>
  );
}

export default App;
