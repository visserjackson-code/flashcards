import Card from "./Card";
import type {Flashcard} from "../flashcard";

const cards: Flashcard[] = [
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

function CardList() {
  const cardItems = cards.map((card) => <li key={card.id}><Card question={card.question} answer={card.answer}></Card></li>);

  return (
    <div className="card-list">
      <ul>{cardItems}</ul>
    </div>
  );
}

export default CardList;
