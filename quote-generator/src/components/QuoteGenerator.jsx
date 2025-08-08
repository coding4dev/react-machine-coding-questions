import React, { useState } from "react";

const QuoteGenerator = () => {
  const quotes = [
    {
      text: "Be yourself; everyone else is already taken.",
      author: "Oscar Wilde",
    },
    {
      text: "Two things are infinite: the universe and human stupidity.",
      author: "Albert Einstein",
    },
    { text: "So many books, so little time.", author: "Frank Zappa" },
    {
      text: "A room without books is like a body without a soul.",
      author: "Marcus Tullius Cicero",
    },
    {
      text: "Be the change that you wish to see in the world.",
      author: "Mahatma Gandhi",
    },
  ];
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  };
  return (
    <div>
      <h2>{currentQuote.text}</h2>
      <p>{currentQuote.author}</p>
      <button onClick={getRandomQuote}>Get Random Quote</button>
    </div>
  );
};

export default QuoteGenerator;
