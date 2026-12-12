import Card from "./Card";
import type {Flashcard} from "../flashcard";

type CardListProps = {
  cards: Flashcard[];
};

function CardList({cards}: CardListProps) {
  const cardItems = cards.map((card) => (
    <li key={card.id}>
      <Card question={card.question} answer={card.answer}></Card>
    </li>
  ));

  return (
    <div className="card-list">
      <ul>{cardItems}</ul>
    </div>
  );
}

export default CardList;
