import "./App.css";
import type {Flashcard} from "./flashcard";
import CardList from "./components/CardList";
import {useState} from "react";

const sampleCards: Flashcard[] = [
  {
    id: 1,
    question: "What's my name?",
    answer: "Jackson",
  },
  {
    id: 2,
    question: "What's your name?",
    answer: "User",
  },
  {id: 3, question: "Will this work?", answer: "Hopefully"},
];

function App() {
  const [cards, setCards] = useState<Flashcard[]>(sampleCards);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e: React.ChangeEvent) => {
    e.preventDefault();
    const questionTrimmed = question.trim();
    const answerTrimmed = answer.trim();
    if (questionTrimmed === "" || answerTrimmed === "") {
      alert("Question or answer field(s) missing. Try again.");
      return;
    }
    setCards([
      ...cards,
      {
        id: Date.now(),
        question: questionTrimmed,
        answer: answerTrimmed,
      },
    ]);
    setQuestion("");
    setAnswer("");
  };

  return (
    <>
      <CardList cards={cards} />
      <h1>Add a new card:</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Question:"
          name="question"
          aria-label="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <input
          placeholder="Answer:"
          name="answer"
          aria-label="answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <button type="submit">Add Card</button>
      </form>
    </>
  );
}

export default App;
