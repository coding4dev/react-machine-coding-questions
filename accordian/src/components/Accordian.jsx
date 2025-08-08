import React, { useState } from "react";

const Accordian = () => {
  const [openId, setOpenId] = useState(null);
  const faqData = [
    {
      id: 1,
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces.",
    },
    {
      id: 2,
      question: "What is a component?",
      answer: "A component is a reusable piece of UI in React.",
    },
    {
      id: 3,
      question: "What is state in React?",
      answer: "State is an object that represents dynamic data in a component.",
    },
  ];
  const toggleAccordian = (id) => {
    setOpenId((prev) => (prev == id ? null : id));
  };
  return (
    <div>
      {faqData.map((item) => (
        <div key={item.id}>
          <button onClick={() => toggleAccordian(item.id)}>
            {item.question}
          </button>
          {openId === item.id && <div>{item.answer}</div>}
        </div>
      ))}
    </div>
  );
};

export default Accordian;
