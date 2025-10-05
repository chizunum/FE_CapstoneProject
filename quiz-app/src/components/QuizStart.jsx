import { useEffect, useState } from "react";
import axios from "axios";

export default function QuizStart({ onStart }) {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [amount, setAmount] = useState(5);

  useEffect(() => {
    axios.get("https://opentdb.com/api_category.php")
      .then(res => setCategories(res.data.trivia_categories));
  }, []);

  const startQuiz = () => {
    onStart({ category, difficulty, amount });
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Start Quiz</h1>
      
      <select className="w-full p-2 mb-2 border rounded"
              onChange={e => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>

      <select className="w-full p-2 mb-2 border rounded"
              onChange={e => setDifficulty(e.target.value)}>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <input type="number" min="1" max="20" value={amount}
             onChange={e => setAmount(e.target.value)}
             className="w-full p-2 mb-2 border rounded" />

      <button onClick={startQuiz}
              className="w-full bg-blue-500 text-white py-2 rounded">
        Start Quiz
      </button>
    </div>
  );
}
