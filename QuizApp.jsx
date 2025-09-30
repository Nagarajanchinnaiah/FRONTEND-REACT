import React, { useState } from "react";
import { Container, Button, Card, ProgressBar } from "react-bootstrap";

export default function QuizApp() {
  const questions = [
    { id: 1, question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Transfer Markup Language", "Home Tool Markup Language", "Hyperlink Text Management Language"], answer: "Hyper Text Markup Language" },

    { id: 2, question: "Which tag is used to create a hyperlink in HTML?", options: ["<link>", "<a>", "<href>", "<h1>"], answer: "<a>" },

    { id: 3, question: "Which CSS property changes the text color?", options: ["text-style", "color", "font-color", "background-color"], answer: "color" },

    { id: 4, question: "Which CSS property controls the size of text?", options: ["font-style", "text-size", "font-size", "text-style"], answer: "font-size" },

    { id: 5, question: "Which HTML element is used for inserting an image?", options: ["<picture>", "<img>", "<src>", "<image>"], answer: "<img>" },

    { id: 6, question: "In CSS, how do you make a text bold?", options: ["font-weight: bold;", "text-decoration: bold;", "font-style: bold;", "style: bold;"], answer: "font-weight: bold;" },

    { id: 7, question: "Which HTML tag is used to define a table row?", options: ["<tr>", "<td>", "<row>", "<th>"], answer: "<tr>" },

    { id: 8, question: "Which CSS property sets the background color?", options: ["color", "background-color", "bgcolor", "background-style"], answer: "background-color" },

    { id: 9, question: "Which attribute specifies the alternative text for an image?", options: ["title", "alt", "src", "longdesc"], answer: "alt" },

    { id: 10, question: "In JavaScript, which symbol is used for comments?", options: ["//", "/* */", "#", "<!-- -->"], answer: "//" },

    { id: 11, question: "Which method is used to select an element by ID in JavaScript?", options: ["document.querySelector()", "document.getElementById()", "document.getElementsByClassName()", "window.getId()"], answer: "document.getElementById()" },

    { id: 12, question: "Which JavaScript keyword declares a variable that can change?", options: ["const", "let", "static", "define"], answer: "let" },

    { id: 13, question: "Which hook in React is used for state management?", options: ["useEffect", "useState", "useContext", "useReducer"], answer: "useState" },

    { id: 14, question: "What does JSX stand for in React?", options: ["Java Syntax Extension", "JavaScript XML", "JSON X", "Java Style XHTML"], answer: "JavaScript XML" },

    { id: 15, question: "Which Bootstrap class is used for a responsive grid?", options: [".grid", ".row", ".container", ".col"], answer: ".row" },

    { id: 16, question: "Which Bootstrap class makes a button green?", options: [".btn-warning", ".btn-primary", ".btn-success", ".btn-info"], answer: ".btn-success" },

    { id: 17, question: "Which CSS unit is relative to the root element font size?", options: ["px", "em", "rem", "%"], answer: "rem" },

    { id: 18, question: "Which HTML tag is used for the largest heading?", options: ["<h1>", "<h6>", "<head>", "<heading>"], answer: "<h1>" },

    { id: 19, question: "Which event occurs when a user clicks an HTML element?", options: ["onmouseover", "onchange", "onclick", "onhover"], answer: "onclick" },

    { id: 20, question: "Which method is used to render UI in React?", options: ["render()", "display()", "show()", "view()"], answer: "render()" },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }
    setSelected("");
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">React Quiz App</h2>

      {!showResult ? (
        <Card className="p-4 shadow-sm">
          <h5>
            Question {current + 1} of {questions.length}
          </h5>
          <p className="mt-2">{questions[current].question}</p>

          {questions[current].options.map((option, index) => (
            <Button
              key={index}
              variant={selected === option ? "primary" : "outline-primary"}
              className="d-block w-100 mb-2"
              onClick={() => setSelected(option)}
            >
              {option}
            </Button>
          ))}

          <ProgressBar
            now={progress}
            className="my-3"
          />

          <div className="text-end">
            <Button
              variant="success"
              onClick={handleNext}
              disabled={!selected}
            >
              {current + 1 === questions.length ? "Finish" : "Next"}
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-4 shadow-sm text-center">
          <h3> Quiz Completed!</h3>
          <p>
            Your Score: <strong>{score}</strong> / {questions.length}
          </p>
          <ProgressBar
            now={(score / questions.length) * 100}
            variant="success"
            className="my-3"
          />
          <Button
            variant="primary"
            onClick={() => {
              setCurrent(0);
              setScore(0);
              setShowResult(false);
              setSelected("");
            }}
          >
            Restart Quiz
          </Button>
        </Card>
      )}
    </Container>
  );
}
