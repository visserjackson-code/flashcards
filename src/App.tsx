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

  return (
    <>
      {" "}
      <CardList cards={cards} />
      <h1>Add a new card:</h1>
      <input
        placeholder="Question:"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <input
        placeholder="Answer:"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <button
        onClick={() =>
          setCards([...cards, {
            id: Date.now(),
            question: question,
            answer: answer,
          }])
        }
      >
        Add Card
      </button>
    </>
  );
}

export default App;
