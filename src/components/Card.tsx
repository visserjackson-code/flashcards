import {useState} from "react";

type CardProps = {
  question: string;
  answer: string;
};

function Card({question, answer}: CardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const faceStyle = {
    position: "absolute" as const,
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0, 0, 0.15)",
    backfaceVisibility: "hidden" as const,
    boxSizing: "border-box" as const,
  };

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((flipped) => !flipped)}
      aria-pressed={isFlipped}
      aria-label="Flip flashcard"
      style={{
        width: "280px",
        height: "180px",
        padding: 0,
        border: 0,
        background: "transparent",
        font: "inherit",
        textAlign: "center",
        cursor: "pointer",
        perspective: "1000px",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transformStyle: "preserve-3d",
          transition: "transform 0.6s",
        }}
      >
        <div
          aria-hidden={isFlipped}
          style={{
            ...faceStyle,
            background: "white",
          }}
        >
          {question}
        </div>

        <div
          aria-hidden={!isFlipped}
          style={{
            ...faceStyle,
            background: "#f1f5f9",
            transform: "rotateY(180deg)",
          }}
        >
          {answer}
        </div>
      </div>
    </button>
  );
}

export default Card;
