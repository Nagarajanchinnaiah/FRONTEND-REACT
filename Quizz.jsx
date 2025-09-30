import React, { useState } from "react";
import "./Quizz.css";

function Quizz() {
  // Questions Data
  const questions = [
    {
      question: "1. What is React primarily used for?",
      options: [
        "Building databases",
        "Designing operating systems",
        "Building user interfaces",
        "Developing mobile hardware"
      ],
      answer: "Building user interfaces"
    },
    {
      question: "2. Which hook is used to manage state in a functional component?",
      options: ["useRef", "useEffect", "useState", "useReducer"],
      answer: "useState"
    },
    {
      question: "3. What does JSX stand for?",
      options: [
        "JavaScript XML",
        "Java Syntax Extension",
        "JSON XML",
        "JavaScript Extension"
      ],
      answer: "JavaScript XML"
    },
    {
      question: "4. Which method is used to update state in class components?",
      options: ["setState()", "updateState()", "changeState()", "modifyState()"],
      answer: "setState()"
    },
    {
      question: "5. Which hook is used for side effects in React?",
      options: ["useMemo", "useEffect", "useContext", "useReducer"],
      answer: "useEffect"
    },
    {
      question: "6. In React, props are ___?",
      options: ["Mutable", "Immutable", "Functions", "Only numbers"],
      answer: "Immutable"
    },
    {
      question: "7. What is the default port number for running a React app?",
      options: ["3000", "8080", "5000", "4000"],
      answer: "3000"
    },
    {
      question: "8. Which hook is used to create a reference to a DOM element?",
      options: ["useRef", "useMemo", "useEffect", "useState"],
      answer: "useRef"
    },
    {
      question: "9. Which company developed React?",
      options: ["Google", "Microsoft", "Facebook (Meta)", "Apple"],
      answer: "Facebook (Meta)"
    },
    {
      question: "10. What is the correct way to pass data from parent to child component?",
      options: ["Using state", "Using props", "Using useEffect", "Using setState"],
      answer: "Using props"
    }
  ];

  
  const [current, setCurrent] = useState(0); //question first 
  const [score, setScore] = useState(0); //Score start from 0
  const [finished, setFinished] = useState(false); // complete the questions fully 

  //  Handle Answer
  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
                            
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  // Restart Quiz
  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <>
   
    <div className="quiz-container">
      <h1>React Quiz App</h1>

      {finished ? (
        <div className="result">
          <h2>
            You scored {score} out of {questions.length}
          </h2>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="question-card">
          <h2>
            Question {current + 1} of {questions.length}
          </h2>
          <p>{questions[current].question}</p>

          <div className="options">
            {questions[current].options.map((option, index) => (
              <button key={index} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
    </>
  );
}

export default Quizz;
