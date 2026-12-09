import Card from "./Card";

const cards = [
    <Card question="Test" answer="Correct"/>,
    <Card question="Test2" answer="Incorrect"/>
]

function CardList () {
    const cardItems = cards.map(card => <li>{card}</li>);

        return <div className="card-list"><ul>{cardItems}</ul></div>
    }



export default CardList;