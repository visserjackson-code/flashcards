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
  return <CardList cards={sampleCards} />;
}

export default App;
